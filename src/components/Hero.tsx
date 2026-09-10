import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, ChevronDown, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { hero as heroCopy, contact } from '../data/site';

/* ── Staggered reveal (spec: eyebrow → headline → desc → CTA → image) ── */

const heroContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.05 },
  },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const heroImage: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

/* ── AI Node Network Background ─────────────────────────────────────── */

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

const AiNetwork = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.width = canvas.offsetWidth;
    const h = canvas.height = canvas.offsetHeight;
    const count = Math.min(Math.floor((w * h) / 25000), 40);
    nodesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 1.5 + 1,
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

    init();

    const onResize = () => init();
    const onMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMouseLeave = () => { mouseRef.current = { x: -1000, y: -1000 }; };

    window.addEventListener('resize', onResize);
    if (!prefersReduced) {
      canvas.addEventListener('mousemove', onMouse);
      canvas.addEventListener('mouseleave', onMouseLeave);
    }

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const nodes = nodesRef.current;
      const mouse = mouseRef.current;

      ctx.clearRect(0, 0, w, h);

      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > w) node.vx *= -1;
        if (node.y < 0 || node.y > h) node.vy *= -1;
        node.x = Math.max(0, Math.min(w, node.x));
        node.y = Math.max(0, Math.min(h, node.y));
      }

      const connectionDist = 150;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.15;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      for (const node of nodes) {
        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          const alpha = (1 - dist / 200) * 0.25;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(59, 130, 246, 0.3)';
        ctx.fill();
      }

      if (!prefersReduced) {
        rafRef.current = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('mousemove', onMouse);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [init]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
};

/* ── Floating tech labels around the cover photo (desktop) ─────────── */

const labelPositions: { label: string; className: string; delay: number }[] = [
  { label: 'AI', className: 'top-[10%] -left-5', delay: 0.7 },
  { label: 'RAG', className: 'top-[30%] -right-6', delay: 0.85 },
  { label: 'PYTHON', className: 'top-[50%] -left-7', delay: 1.0 },
  { label: 'FULL STACK', className: 'bottom-[26%] -right-5', delay: 1.15 },
  { label: 'AUTOMATION', className: 'bottom-[8%] -left-4', delay: 1.3 },
];

const FloatingLabels = () => {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    let reduced = false;
    if (typeof window !== 'undefined' && window.matchMedia) {
      reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    setPrefersReduced(reduced);
  }, []);

  return (
    <>
      {labelPositions.map((item) => (
        <motion.span
          key={item.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: prefersReduced ? 0 : [0, -8, 0],
          }}
          transition={
            prefersReduced
              ? { opacity: { delay: item.delay, duration: 0.5 }, scale: { delay: item.delay, duration: 0.5 } }
              : {
                  opacity: { delay: item.delay, duration: 0.5 },
                  scale: { delay: item.delay, duration: 0.5 },
                  y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: item.delay },
                }
          }
          className={`pointer-events-none absolute z-20 hidden rounded-lg border border-blue-500/20 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-300 shadow-lg shadow-blue-900/20 backdrop-blur lg:block ${item.className}`}
          aria-hidden="true"
        >
          {item.label}
        </motion.span>
      ))}
    </>
  );
};

/* ── Hero Component ─────────────────────────────────────────────────── */

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const y = useTransform(scrollY, [0, 400], [0, 80]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen overflow-hidden bg-slate-950"
      aria-label="Hero section"
    >
      {/* Sophisticated background: AI nodes + technical grid + radial glow */}
      <div className="absolute inset-0 opacity-60" aria-hidden="true">
        <AiNetwork />
      </div>
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="bg-radial-fade absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-24 h-[520px] w-[520px] rounded-full bg-blue-500/10 blur-[130px]" />
        <div className="absolute -right-20 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-[130px]" />
        <div className="absolute left-1/2 top-1/3 h-[200px] w-[200px] rounded-full bg-cyan-400/5 blur-[80px]" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" aria-hidden="true" />

      {/* Content */}
      <motion.div
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 lg:px-8 lg:py-32"
        style={{ opacity, y }}
      >
        <motion.div
          className="grid w-full items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16"
          variants={heroContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Left: copy */}
          <div className="flex flex-col">
            <motion.div variants={heroItem}>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-blue-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {heroCopy.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]"
            >
              I build{' '}
              <span className="text-gradient">intelligent software</span>
              <br className="hidden sm:block" /> for real-world problems.
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {heroCopy.subhead}
            </motion.p>

            <motion.div
              variants={heroItem}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to={heroCopy.ctaPrimary.href}
                className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/25"
              >
                {heroCopy.ctaPrimary.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a
                href={heroCopy.ctaSecondary.href}
                download
                className="group inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/50 px-7 py-3.5 text-sm font-semibold text-slate-300 transition-all duration-300 hover:border-slate-500 hover:bg-slate-800 hover:text-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {heroCopy.ctaSecondary.label}
              </a>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                Open to Work
              </span>

              <span className="hidden h-4 w-px bg-slate-700 sm:block" aria-hidden="true" />

              <div className="flex items-center gap-3">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/50 text-slate-400 transition-all hover:border-slate-500 hover:bg-slate-800 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/50 text-slate-400 transition-all hover:border-slate-500 hover:bg-slate-800 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  aria-label="Send email"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/50 text-slate-400 transition-all hover:border-slate-500 hover:bg-slate-800 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              <span className="hidden font-mono text-xs text-slate-600 sm:inline">
                // focus: applied-ai
              </span>
            </motion.div>

            {/* Mobile: content-first floating labels as a wrap row */}
            <motion.div
              variants={heroItem}
              className="mt-8 flex flex-wrap gap-2 lg:hidden"
              aria-label="Core technologies"
            >
              {heroCopy.floatingLabels.map((label) => (
                <span
                  key={label}
                  className="rounded-md border border-blue-500/20 bg-slate-900/60 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-300"
                >
                  {label}
                </span>
              ))}
            </motion.div>

            {/* Mobile: cover photo (content-first, image last) */}
            <motion.div variants={heroItem} className="mt-8 lg:hidden">
              <div className="relative mx-auto max-w-[280px]">
                <div className="absolute inset-0 translate-y-1 scale-[1.04] rounded-[2rem] bg-gradient-to-br from-blue-500/25 via-cyan-400/15 to-indigo-500/25 blur-xl" />
                <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/60 shadow-xl shadow-blue-950/40">
                  <img
                    src={heroCopy.cover}
                    alt={heroCopy.coverAlt}
                    width={800}
                    height={1000}
                    fetchpriority="high"
                    decoding="async"
                    className="h-auto w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/70 to-transparent" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: cover photo + AI visual layer (desktop) */}
          <motion.div variants={heroImage} className="relative hidden lg:block">
            <div className="relative mx-auto max-w-[440px]">
              <div className="absolute inset-0 -translate-y-2 scale-[1.03] rounded-[2rem] bg-gradient-to-br from-blue-500/30 via-cyan-400/20 to-indigo-500/30 blur-2xl" />

              <div className="data-line absolute -right-10 top-1/4 h-px w-24 opacity-60" />
              <div className="data-line absolute -left-12 bottom-1/4 h-px w-28 opacity-60" />
              <div className="absolute -right-6 top-2 h-24 w-px bg-gradient-to-b from-transparent via-cyan-400/40 to-transparent" />

              <div className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full border border-blue-400/30 bg-slate-900/80 text-blue-300 shadow-lg backdrop-blur">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="absolute -bottom-3 -left-3 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_20px_4px_rgba(34,211,238,0.5)]" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/60 shadow-2xl shadow-blue-950/50">
                <img
                  src={heroCopy.cover}
                  alt={heroCopy.coverAlt}
                  width={800}
                  height={1000}
                  fetchpriority="high"
                  decoding="async"
                  className="h-auto w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-cyan-400/10 mix-blend-overlay" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/70 to-transparent" />
              </div>

              <FloatingLabels />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-slate-500"
        >
          <span className="text-[10px] font-medium uppercase tracking-widest">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;