import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const WelcomeIntro = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-slate-950">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-[120px] animate-welcome-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/20 blur-[100px] animate-welcome-blob animation-delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-500/10 blur-[140px] animate-welcome-blob animation-delay-500" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(15,23,42,0.8)_100%)]" />
      </div>

      {/* Content: image + text side by side on large screens */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16 px-6 py-12 max-w-6xl mx-auto">
        {/* In-depth portrait image */}
        <div
          className={`relative flex-shrink-0 transition-all duration-1000 ${
            mounted ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-8'
          }`}
          style={{ transitionDelay: '100ms' }}
        >
          <div className="relative">
            {/* Glow ring */}
            <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-blue-500/30 via-indigo-500/20 to-violet-500/30 blur-2xl scale-95" />
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-blue-500/40 to-indigo-500/40 rounded-[2rem] opacity-80" />
            {/* Image container */}
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-[2rem] overflow-hidden ring-2 ring-white/10 ring-offset-4 ring-offset-slate-950 shadow-2xl">
              <img
                src="/hero.jpg"
                alt="Surag M S - AI Engineer & Full Stack Architect"
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Text + CTA */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <p
            className={`text-sm font-bold uppercase tracking-[0.4em] text-blue-400 mb-4 transition-all duration-700 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            Welcome
          </p>

          <h1
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight mb-3 transition-all duration-700 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '450ms' }}
          >
            I'm Surag M S
          </h1>

          <p
            className={`text-lg sm:text-xl text-slate-400 font-medium max-w-md mb-10 transition-all duration-700 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            AI Engineer & Full Stack Architect
          </p>

          <Link
            to="/home"
            className={`group inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-900 rounded-2xl font-black text-lg transition-all duration-500 hover:bg-blue-500 hover:text-white hover:shadow-xl hover:shadow-blue-500/30 hover:scale-105 active:scale-100 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <Sparkles size={22} className="text-blue-600 group-hover:text-white transition-colors" />
            Explore portfolio
            <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
          </Link>

          <p
            className={`mt-8 text-xs text-slate-500 font-medium uppercase tracking-widest transition-all duration-700 ${
              mounted ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transitionDelay: '1000ms' }}
          >
            Building production-grade intelligent systems
          </p>
        </div>
      </div>

      {/* Subtle bottom accent */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-1">
        <span className="w-1 h-1 rounded-full bg-slate-500 animate-pulse" style={{ animationDelay: '0ms' }} />
        <span className="w-1 h-1 rounded-full bg-slate-500 animate-pulse" style={{ animationDelay: '200ms' }} />
        <span className="w-1 h-1 rounded-full bg-slate-500 animate-pulse" style={{ animationDelay: '400ms' }} />
      </div>
    </div>
  );
};

export default WelcomeIntro;
