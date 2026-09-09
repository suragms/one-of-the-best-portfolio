import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { navItems } from '../data/site';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll while the mobile dropdown is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = original; };
    }
  }, [isMobileMenuOpen]);

  const activePath = location.pathname === '/' ? '/' : location.pathname;

  const handleNavClick = (item: (typeof navItems)[number]) => {
    setIsMobileMenuOpen(false);
    if (item.anchor && item.href === location.pathname) {
      const el = document.getElementById(item.anchor);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (item.anchor) {
      navigate(item.href, { state: { scrollTo: item.anchor } });
      // Wait for the destination page to mount, then scroll to the section.
      setTimeout(() => {
        const el = document.getElementById(item.anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    }
  };

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed inset-x-0 top-0 z-50 hidden transition-all duration-300 md:block ${
          isScrolled
            ? 'border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className={`mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8 transition-all duration-300 ${isScrolled ? 'py-3' : 'py-5'}`}>
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2.5" aria-label="Surag M S — Home">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
              <span className="font-display text-sm font-bold text-white">S</span>
            </div>
            <span className="font-display text-base font-bold text-white">
              Surag<span className="text-blue-400">.</span>
            </span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activePath === item.href;
              return item.anchor ? (
                <button
                  key={item.href + item.anchor}
                  onClick={() => handleNavClick(item)}
                  className={`relative px-3 py-2 text-[13px] font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.name}
                </button>
              ) : (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`relative px-3 py-2 text-[13px] font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-0 rounded-lg bg-white/5"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a
              href="/Resume Surag M S.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/50 px-3.5 py-2 text-[13px] font-medium text-slate-400 transition-all hover:border-slate-600 hover:text-white"
              aria-label="Download resume"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
            <Link
              to="/contact"
              className="rounded-full bg-blue-600 px-5 py-2 text-[13px] font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Top Bar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed inset-x-0 top-0 z-50 border-b border-slate-800/50 bg-slate-950/90 backdrop-blur-xl md:hidden ${
          isScrolled ? '' : ''
        }`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between px-5 py-3">
          <Link to="/" className="group flex items-center gap-2" aria-label="Surag M S — Home">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
              <span className="font-display text-xs font-bold text-white">S</span>
            </div>
            <span className="font-display text-sm font-bold text-white">
              Surag<span className="text-blue-400">.</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <a
              href="/Resume Surag M S.pdf"
              download
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700/50 px-3 py-1.5 text-xs font-medium text-slate-400"
              aria-label="Download resume"
            >
              <Download className="h-3 w-3" aria-hidden="true" />
              CV
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/50 text-slate-300"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-slate-800/50 md:hidden"
            >
              <div className="space-y-1 px-5 py-3">
                {navItems.map((item) => {
                  const isActive = activePath === item.href;
                  return item.anchor ? (
                    <button
                      key={item.href + item.anchor}
                      onClick={() => handleNavClick(item)}
                      className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-blue-600/10 text-blue-400'
                          : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                      }`}
                    >
                      {item.name}
                    </button>
                  ) : (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-blue-600/10 text-blue-400'
                          : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Bottom Navigation */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-800/50 bg-slate-950/95 backdrop-blur-xl md:hidden safe-area-pb" role="navigation" aria-label="Mobile quick navigation">
        <nav className="flex items-center justify-around px-2 py-2">
          {[
            { name: 'Home', href: '/', icon: '⌂' },
            { name: 'Work', href: '/', anchor: 'projects', icon: '◫' },
            { name: 'Skills', href: '/', anchor: 'skills', icon: '◆' },
            { name: 'About', href: '/about', icon: '◎' },
            { name: 'Contact', href: '/contact', icon: '✦' },
          ].map((item) => {
            const isActive = activePath === item.href && !item.anchor;
            return item.anchor ? (
              <button
                key={item.name}
                onClick={() => {
                  if (item.href === location.pathname) {
                    const el = document.getElementById(item.anchor);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    navigate(item.href, { state: { scrollTo: item.anchor } });
                    setTimeout(() => {
                      const el = document.getElementById(item.anchor);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 250);
                  }
                }}
                className="flex flex-col items-center gap-0.5 px-3 py-1.5 text-[10px] font-medium text-slate-500 transition-colors hover:text-white"
              >
                <span className="text-base leading-none">{item.icon}</span>
                {item.name}
              </button>
            ) : (
              <Link
                key={item.name}
                to={item.href}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 text-[10px] font-medium transition-colors ${
                  isActive ? 'text-blue-400' : 'text-slate-500 hover:text-white'
                }`}
              >
                <span className="text-base leading-none">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
};

export default Navigation;
