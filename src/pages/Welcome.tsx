import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Briefcase,
  Heart,
  Target,
  Globe,
  Star,
  Zap,
  Quote,
  Camera,
  Code2,
  BrainCircuit,
  Trophy,
  Rocket,
  Users,
  ChevronDown,
  Mail,
  Linkedin,
  Instagram
} from 'lucide-react';
import Seo from '../components/Seo';

const Scene = ({ children, className = "", id }: { children: React.ReactNode, className?: string, id?: string }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    }, { threshold: 0.3 });

    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id={id}
      ref={domRef}
      className={`min-h-screen relative flex flex-col justify-center items-center transition-all duration-1000 p-6 overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        } ${className}`}
    >
      {children}
    </div>
  );
};

const Welcome = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToNext = (index: number) => {
    const nextScene = document.getElementById(`scene-${index + 1}`);
    if (nextScene) {
      nextScene.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900 font-sans">
      <Seo
        path="/welcome"
        title="Welcome Story"
        description="Story-led introduction page for Surag M S."
        noIndex
      />
      {/* Progress Indicator */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="group relative">
            <div className={`w-1 h-8 rounded-full transition-all duration-500 bg-slate-200 group-hover:bg-blue-400`} />
            <span className="absolute left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-black uppercase text-slate-400 whitespace-nowrap tracking-[0.2em]">Scene {i + 1}</span>
          </div>
        ))}
      </div>

      <main ref={scrollRef} className="snap-y snap-mandatory h-screen overflow-y-auto overflow-x-hidden scroll-smooth">

        {/* SCENE 1 — OPENING HOOK (0:00 – 0:08) */}
        <section id="scene-1" className="snap-start min-h-screen relative flex items-center justify-center bg-slate-950 text-white overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=1600&q=80"
              className="w-full h-full object-cover opacity-40"
              alt="Sunrise"
              fetchPriority="high"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950"></div>
          </div>
          <div className="relative z-10 text-center space-y-8">
            <div className="w-px h-12 bg-blue-500 mx-auto mb-8 animate-bounce"></div>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] italic px-4">
              "I was not born to be <span className="text-blue-500">limited.</span> <br />
              I was born to <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">rise.</span>"
            </h1>
            <button
              onClick={() => scrollToNext(1)}
              className="mt-12 group flex items-center gap-4 mx-auto px-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all"
            >
              <span className="text-xs font-black uppercase tracking-[0.4em]">Begin Story</span>
              <ChevronDown className="group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </section>

        {/* SCENE 2 — CHILDHOOD & EARLY STRUGGLE (0:08 – 0:20) */}
        <section id="scene-2" className="snap-start min-h-screen relative flex items-center justify-center bg-white p-6 md:p-12">
          <div className="max-w-4xl text-center space-y-10">
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-slate-50 border border-slate-100 rounded-full text-slate-600 font-black text-xs uppercase tracking-[0.4em]">
              The Narrative Identity
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-none italic px-4">
              Childhood & Struggle
            </h2>
            <div className="space-y-6 text-lg sm:text-xl md:text-3xl font-medium text-slate-500 leading-relaxed italic border-l-4 border-blue-600 pl-4 sm:pl-8 text-left mx-4 sm:mx-0">
              <p>
                "My name is <span className="text-slate-950 font-black not-italic">Surag.</span> I was born with a physical disability, but I chose determination over limitation."
              </p>
              <p className="text-blue-600 font-black not-italic text-sm uppercase tracking-[0.3em]">
                Mindset defines destiny
              </p>
            </div>
            <button
              onClick={() => scrollToNext(2)}
              className="group flex flex-col items-center gap-4 mx-auto pt-12 text-slate-300 hover:text-blue-600 transition-colors"
            >
              <span className="text-xs font-black uppercase tracking-[0.4em]">Next Chapter</span>
              <ChevronDown className="animate-bounce" />
            </button>
          </div>
        </section>

        {/* SCENE 3 — EDUCATION JOURNEY (0:20 – 0:40) */}
        <section id="scene-3" className="snap-start min-h-screen relative flex items-center justify-center bg-slate-50 py-20">
          <div className="max-w-6xl w-full px-4 md:px-8">
            <h2 className="text-xs font-black text-blue-600 uppercase tracking-[0.5em] mb-12 text-center">Animated Timeline</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { school: 'East LP School', loc: 'Ganeshamangalam' },
                { school: 'South Mappila UP', loc: 'Kerala' },
                { school: 'KNMVHSS', loc: 'Thirthalloor' },
                { school: 'GFHSS', loc: 'Nattika' }
              ].map((item, i) => (
                <div key={i} className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xl hover:-translate-y-4 transition-transform group">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <BookOpen size={24} />
                  </div>
                  <h3 className="text-lg font-black leading-tight mb-2">{item.school}</h3>
                  <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">{item.loc}</p>
                </div>
              ))}
            </div>
            <p className="mt-16 text-center text-xl text-slate-500 italic max-w-2xl mx-auto mb-12">
              "Teachers guided me. Friends supported me. Every step shaped who I am today."
            </p>
            <button
              onClick={() => scrollToNext(3)}
              className="group flex flex-col items-center gap-4 mx-auto text-slate-300 hover:text-blue-600 transition-colors"
            >
              <span className="text-xs font-black uppercase tracking-[0.4em]">Next Chapter</span>
              <ChevronDown className="animate-bounce" />
            </button>
          </div>
        </section>

        <section id="scene-4" className="snap-start min-h-screen relative flex items-center justify-center bg-white overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50 skew-x-[-12deg] translate-x-1/2"></div>
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
            <div className="space-y-10 relative z-10">
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-slate-950 tracking-tighter leading-none italic">
                BCA <br /> <span className="text-blue-600">Graduation.</span>
              </h2>
              <p className="text-2xl text-slate-500 font-medium leading-relaxed italic border-l-4 border-slate-900 pl-8">
                "During my degree at SNGC Nattika, I discovered my passion for programming and Python development."
              </p>
              <div className="flex gap-4">
                <div className="px-6 py-3 bg-slate-950 text-white rounded-2xl font-black text-xs uppercase tracking-widest">Python</div>
                <div className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest">Development</div>
              </div>
              <button
                onClick={() => scrollToNext(4)}
                className="group flex items-center gap-4 text-slate-300 hover:text-blue-600 transition-colors pt-8"
              >
                <span className="text-xs font-black uppercase tracking-[0.4em]">Next Chapter</span>
                <ChevronDown className="animate-bounce" />
              </button>
            </div>
            <div className="p-4 bg-slate-100 rounded-[4rem] group hover:rotate-2 transition-transform shadow-2xl overflow-hidden aspect-video">
              <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80" className="w-full h-full object-cover rounded-[3rem] grayscale group-hover:grayscale-0 transition-all duration-700" alt="Coding" />
            </div>
          </div>
        </section>

        {/* SCENE 5 — PG MCA & ACHIEVEMENT (0:55 – 1:15) */}
        <section id="scene-5" className="snap-start min-h-screen relative flex items-center justify-center bg-slate-950 text-white overflow-hidden group/mca">
          <div className="absolute inset-0 z-0 opacity-40">
            <img
              src="/mca.jpg"
              className="w-full h-full object-cover group-hover/mca:scale-105 transition-transform duration-1000"
              alt="MCA Achievement"
              onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-152305085306e-8c3d3e74c878?w=1600&q=80" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950"></div>
          </div>

          <div className="relative z-10 text-center space-y-10">
            <div className="w-20 h-20 bg-blue-600 rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-blue-600/40 animate-pulse">
              <Trophy size={40} />
            </div>
            <h2 className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter leading-none">
              MCA <br />
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent italic">Distinction.</span>
            </h2>
            <div className="max-w-2xl mx-auto space-y-6">
              <p className="text-2xl text-slate-300 font-medium tracking-tight italic">"I didn’t study to pass. I studied to build my future."</p>
              <p className="text-xs font-black uppercase tracking-[0.5em] text-blue-400">CCSIT Thalikullam</p>
            </div>
            <button
              onClick={() => scrollToNext(5)}
              className="mt-12 group flex items-center gap-4 mx-auto px-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all"
            >
              <span className="text-xs font-black uppercase tracking-[0.4em]">Next Chapter</span>
              <ChevronDown className="group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </section>

        {/* SCENE 6 — PROFESSIONAL LIFE (1:15 – 1:35) */}
        <section id="scene-6" className="snap-start min-h-screen relative flex items-center justify-center bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center">
            <div className="order-2 lg:order-1 relative h-96 rounded-[4rem] overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80" className="w-full h-full object-cover" alt="AI Workspace" />
              <div className="absolute inset-0 bg-blue-600/20 mix-blend-multiply"></div>
            </div>
            <div className="order-1 lg:order-2 space-y-10">
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-slate-950 tracking-tighter leading-none italic">
                Professional <br /> <span className="text-indigo-600">Velocity.</span>
              </h2>
              <p className="text-2xl text-slate-500 font-medium leading-relaxed italic">
                "As an <span className="text-indigo-600 font-black not-italic">AI Engineer at HexaStack Solutions</span>, I build intelligent systems and real-world solutions that turn knowledge into power. Our teammate and I run this startup—proven systems, measurable results—and I also work with small startups and team-based environments."
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 font-black text-xs uppercase tracking-widest text-slate-600">AI Applications</div>
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 font-black text-xs uppercase tracking-widest text-slate-600">ML Deployment</div>
              </div>
              <button
                onClick={() => scrollToNext(6)}
                className="group flex items-center gap-4 text-slate-300 hover:text-blue-600 transition-colors pt-8"
              >
                <span className="text-xs font-black uppercase tracking-[0.4em]">Next Chapter</span>
                <ChevronDown className="animate-bounce" />
              </button>
            </div>
          </div>
        </section>

        <section id="scene-7" className="snap-start min-h-screen relative flex items-center justify-center bg-slate-50 py-20">
          <div className="max-w-5xl text-center space-y-16">
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-slate-950 tracking-tighter leading-none italic">Support Ecosystem</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { label: 'Family', icon: <Heart className="text-red-500" />, desc: 'The strongest pillar' },
                { label: 'Friends', icon: <Users className="text-blue-500" />, desc: 'The constant strength' },
                { label: 'Teachers', icon: <Zap className="text-yellow-500" />, desc: 'The guiding light' }
              ].map((s, i) => (
                <div key={i} className="space-y-6">
                  <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center mx-auto shadow-xl hover:shadow-2xl transition-all">
                    {s.icon}
                  </div>
                  <h3 className="text-2xl font-black">{s.label}</h3>
                  <p className="text-sm font-bold text-slate-600 uppercase tracking-widest">{s.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-xl text-slate-500 italic max-w-2xl mx-auto mb-12">
              "They stood with me when I needed strength the most."
            </p>
            <button
              onClick={() => scrollToNext(7)}
              className="group flex flex-col items-center gap-4 mx-auto text-slate-300 hover:text-blue-600 transition-colors"
            >
              <span className="text-xs font-black uppercase tracking-[0.4em]">Next Chapter</span>
              <ChevronDown className="animate-bounce" />
            </button>
          </div>
        </section>

        <section id="scene-8" className="snap-start min-h-screen relative flex items-center justify-center bg-white overflow-hidden">
          <div className="grid grid-cols-2 h-full w-full absolute inset-0 opacity-10">
            <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80" className="w-full h-full object-cover" alt="Bangalore" />
            <img src="https://images.unsplash.com/photo-1596422846543-75c6fc188fdf?w=800&q=80" className="w-full h-full object-cover" alt="Kerala" />
          </div>
          <div className="relative z-10 max-w-4xl text-center space-y-12">
            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto shadow-2xl">
              <Globe size={40} className="text-blue-600 animate-spin-slow" />
            </div>
            <h2 className="text-5xl sm:text-7xl md:text-9xl font-black text-slate-950 tracking-tighter italic">
              Explore More. <br /> <span className="text-blue-600">Fear Less.</span>
            </h2>
            <p className="text-2xl text-slate-500 font-medium italic border-y-2 border-slate-100 py-8">
              "Traveling taught me that life is bigger than fear. From Bangalore to every corner of Kerala, it's about balance."
            </p>
            <button
              onClick={() => scrollToNext(8)}
              className="group flex flex-col items-center gap-4 mx-auto text-slate-300 hover:text-blue-600 transition-colors"
            >
              <span className="text-xs font-black uppercase tracking-[0.4em]">Next Chapter</span>
              <ChevronDown className="animate-bounce" />
            </button>
          </div>
        </section>

        <section id="scene-9" className="snap-start min-h-screen relative flex items-center justify-center bg-slate-950 text-white">
          <div className="max-w-4xl text-center space-y-10">
            <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto backdrop-blur-xl">
              <Rocket size={40} className="text-blue-400" />
            </div>
            <h2 className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter leading-none italic">
              Surag <br /> <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">AI Engineer</span>
            </h2>
            <p className="text-3xl font-medium text-slate-400 tracking-tight italic">
              "Today, I build solutions, not excuses."
            </p>
            <div className="flex justify-center gap-6 pt-8">
              <Code2 className="text-slate-600" />
              <BrainCircuit className="text-slate-600" />
              <Code2 className="text-slate-600" />
            </div>
            <button
              onClick={() => scrollToNext(9)}
              className="mt-12 group flex items-center gap-4 mx-auto px-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all font-black text-xs uppercase tracking-[0.4em]"
            >
              The Grand Finale
              <ChevronDown className="group-hover:translate-y-1 transition-transform text-blue-400" />
            </button>
          </div>
        </section>

        {/* SCENE 10 — POWERFUL ENDING (2:20 – 2:40) */}
        <section id="scene-10" className="snap-start min-h-screen relative flex items-center justify-center bg-white p-6 md:p-12 overflow-hidden">
          <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-blue-50 rounded-tl-[10rem]"></div>
          <div className="max-w-5xl w-full space-y-16 relative z-10">
            <div className="space-y-8">
              <h2 className="text-6xl sm:text-7xl md:text-8xl font-black text-slate-950 tracking-tighter leading-none">
                The <span className="italic">Beginning.</span>
              </h2>
              <p className="text-2xl text-slate-500 italic max-w-2xl leading-relaxed">
                "From challenges to code — I build my future one step at a time."
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-end">
              <div className="space-y-10">
                <div className="flex gap-4">
                  {[
                    { icon: <Linkedin size={24} />, href: 'https://linkedin.com/in/suragsunil', label: 'LinkedIn' },
                    { icon: <Instagram size={24} />, href: 'https://instagram.com/surag_sunil', label: 'Instagram' },
                    { icon: <Mail size={24} />, href: 'mailto:officialsurag@gmail.com', label: 'Mail' }
                  ].map((link, idx) => (
                    <a key={idx} href={link.href} target="_blank" aria-label={link.label} className="w-14 h-14 bg-slate-950 text-white rounded-2xl flex items-center justify-center hover:bg-blue-600 transition-all hover:-translate-y-2 shadow-xl">
                      {link.icon}
                    </a>
                  ))}
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-black uppercase tracking-[0.4em] text-slate-600">Principal Identity</p>
                  <p className="text-3xl font-black italic tracking-tighter">Surag M S</p>
                </div>
              </div>

              <Link
                to="/"
                className="group flex items-center justify-between px-8 md:px-12 py-8 bg-blue-600 text-white rounded-[3rem] font-black text-2xl hover:bg-slate-950 transition-all hover:shadow-[0_40px_80px_-15px_rgba(37,99,235,0.4)] active:scale-95"
              >
                Explore Portfolio
                <ArrowRight size={32} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Welcome;
