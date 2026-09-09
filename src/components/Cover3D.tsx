import React, { useEffect, useMemo, useRef } from 'react';

type Cover3DProps = {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  /** Max tilt in degrees */
  maxTilt?: number;
  /** Extra scale applied while interacting */
  hoverScale?: number;
  /** Adds a subtle moving highlight */
  glare?: boolean;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

const Cover3D: React.FC<Cover3DProps> = ({
  children,
  className = '',
  innerClassName = '',
  maxTilt = 10,
  hoverScale = 1.02,
  glare = true,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);

  const canAnimate = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    const coarse = window.matchMedia?.('(pointer: coarse)')?.matches ?? false;
    return !reduced && !coarse;
  }, []);

  useEffect(() => {
    if (!canAnimate) return;
    const root = rootRef.current;
    const inner = innerRef.current;
    if (!root || !inner) return;

    let raf = 0;
    let active = false;

    const set = (rx: number, ry: number, glowX: number, glowY: number, scale: number) => {
      inner.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0) scale(${scale})`;
      if (glareRef.current) {
        glareRef.current.style.transform = `translate(${glowX}px, ${glowY}px)`;
        glareRef.current.style.opacity = active ? '1' : '0';
      }
    };

    const reset = () => {
      active = false;
      set(0, 0, 0, 0, 1);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = root.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const dx = clamp(px * 2 - 1, -1, 1);
      const dy = clamp(py * 2 - 1, -1, 1);

      const rx = -dy * maxTilt;
      const ry = dx * maxTilt;
      const glowX = dx * 14;
      const glowY = dy * 14;

      active = true;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => set(rx, ry, glowX, glowY, hoverScale));
    };

    const onEnter = () => {
      active = true;
      root.setPointerCapture?.(0 as any);
    };

    const onLeave = () => {
      reset();
    };

    reset();
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointerleave', onLeave);
    };
  }, [canAnimate, hoverScale, maxTilt]);

  return (
    <div
      ref={rootRef}
      className={`[perspective:1200px] ${className}`}
    >
      <div
        ref={innerRef}
        className={`will-change-transform transition-transform duration-300 ease-out [transform-style:preserve-3d] ${innerClassName}`}
      >
        {children}
        {glare ? (
          <div
            ref={glareRef}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
            aria-hidden
          >
            <div className="absolute -inset-24 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.16),transparent_55%)]" />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Cover3D;

