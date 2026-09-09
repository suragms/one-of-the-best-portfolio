import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Sparkles, ChevronDown } from 'lucide-react';
import { hero as heroCopy } from '../data/site';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.95]);
  const y = useTransform(scrollY, [0, 400], [0, 100]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen overflow-hidden bg-slate-950"
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary gradient orb */}
        <motion.div
          className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)',
            x: mousePosition.x * 50,
            y: mousePosition.y * 50,
          }}
          transition={{ type: 'spring', stiffness: 50, damping: 30 }}
        />

        {/* Secondary gradient orb */}
        <motion.div
          className="absolute top-1/2 -right-40 h-[500px] w-[500px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)',
            x: -mousePosition.x * 30,
            y: -mousePosition.y * 30,
          }}
          transition={{ type: 'spring', stiffness: 50, damping: 30 }}
        />

        {/* Cyan accent orb */}
        <div
          className="absolute bottom-20 left-1/4 h-[300px] w-[300px] rounded-full animate-pulse-glow"
          style={{
            background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 70%)',
          }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-32 lg:px-8"
        style={{ opacity, scale, y }}
      >
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left content */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300 backdrop-blur-sm">
                <Sparkles className="h-4 w-4" />
                Available for new projects
              </span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="font-display text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl"
              >
                Building{' '}
                <span className="text-gradient">intelligent</span>
                <br />
                digital experiences
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="max-w-lg text-lg leading-relaxed text-slate-400"
              >
                {heroCopy.subhead}
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-1"
              >
                View Projects
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={heroCopy.ctaSecondary.href}
                download
                className="group inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/50 px-8 py-4 text-base font-semibold text-slate-300 transition-all duration-300 hover:border-slate-500 hover:bg-slate-800 hover:text-white hover:-translate-y-1"
              >
                <Download className="h-5 w-5" />
                Resume
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap gap-8 pt-4"
            >
              {heroCopy.stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="group"
                >
                  <p className="font-display text-3xl font-bold text-white transition-colors group-hover:text-blue-400">
                    {stat.value}
                  </p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right visual - Code/editor mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Glow effect behind */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-2xl" />

              {/* Code window */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-900/80 shadow-2xl backdrop-blur-sm">
                {/* Window header */}
                <div className="flex items-center gap-2 border-b border-slate-700/50 bg-slate-800/50 px-4 py-3">
                  <div className="flex gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-400/80" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400/80" />
                    <div className="h-3 w-3 rounded-full bg-green-400/80" />
                  </div>
                  <div className="ml-4 flex-1 text-center">
                    <span className="text-xs text-slate-500">portfolio.tsx</span>
                  </div>
                </div>

                {/* Code content */}
                <div className="p-6 font-mono text-sm">
                  <div className="space-y-1">
                    <div className="flex">
                      <span className="w-8 text-slate-600">1</span>
                      <span>
                        <span className="text-purple-400">import</span>
                        <span className="text-slate-300"> {'{'} </span>
                        <span className="text-yellow-300">AI</span>
                        <span className="text-slate-300">, </span>
                        <span className="text-yellow-300">SaaS</span>
                        <span className="text-slate-300">, </span>
                        <span className="text-yellow-300">FullStack</span>
                        <span className="text-slate-300"> {'}'} </span>
                        <span className="text-purple-400">from</span>
                        <span className="text-green-400"> &quot;surag-skills&quot;</span>
                        <span className="text-slate-300">;</span>
                      </span>
                    </div>
                    <div className="flex">
                      <span className="w-8 text-slate-600">2</span>
                      <span />
                    </div>
                    <div className="flex">
                      <span className="w-8 text-slate-600">3</span>
                      <span>
                        <span className="text-purple-400">export const</span>
                        <span className="text-blue-400"> Developer</span>
                        <span className="text-slate-300"> = {'{'} </span>
                      </span>
                    </div>
                    <div className="flex">
                      <span className="w-8 text-slate-600">4</span>
                      <span className="pl-4">
                        <span className="text-slate-300">name:</span>
                        <span className="text-green-400"> &quot;Surag M S&quot;</span>
                        <span className="text-slate-300">,</span>
                      </span>
                    </div>
                    <div className="flex">
                      <span className="w-8 text-slate-600">5</span>
                      <span className="pl-4">
                        <span className="text-slate-300">role:</span>
                        <span className="text-green-400"> &quot;AI Engineer&quot;</span>
                        <span className="text-slate-300">,</span>
                      </span>
                    </div>
                    <div className="flex">
                      <span className="w-8 text-slate-600">6</span>
                      <span className="pl-4">
                        <span className="text-slate-300">expertise:</span>
                        <span className="text-slate-300"> [</span>
                      </span>
                    </div>
                    <div className="flex">
                      <span className="w-8 text-slate-600">7</span>
                      <span className="pl-8">
                        <span className="text-yellow-300">AI/ML</span>
                        <span className="text-slate-300">,</span>
                      </span>
                    </div>
                    <div className="flex">
                      <span className="w-8 text-slate-600">8</span>
                      <span className="pl-8">
                        <span className="text-yellow-300">React</span>
                        <span className="text-slate-300">,</span>
                      </span>
                    </div>
                    <div className="flex">
                      <span className="w-8 text-slate-600">9</span>
                      <span className="pl-8">
                        <span className="text-yellow-300">SaaS</span>
                        <span className="text-slate-300">,</span>
                      </span>
                    </div>
                    <div className="flex">
                      <span className="w-8 text-slate-600">10</span>
                      <span className="pl-4">
                        <span className="text-slate-300">],</span>
                      </span>
                    </div>
                    <div className="flex">
                      <span className="w-8 text-slate-600">11</span>
                      <span>
                        <span className="text-slate-300">{'}'}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-4 top-10 rounded-xl border border-slate-700/50 bg-slate-800/90 p-3 shadow-xl backdrop-blur-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/20">
                    <span className="text-lg">⚡</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-300">Fast Delivery</p>
                    <p className="text-[10px] text-slate-500">Production Ready</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -left-4 bottom-20 rounded-xl border border-slate-700/50 bg-slate-800/90 p-3 shadow-xl backdrop-blur-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/20">
                    <span className="text-lg">🎯</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-300">Client Focused</p>
                    <p className="text-[10px] text-slate-500">B2B Solutions</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-slate-500"
        >
          <span className="text-xs font-medium uppercase tracking-wider">Scroll</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
