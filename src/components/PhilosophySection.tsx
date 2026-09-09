import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { philosophyQuotes, quoteAttribution } from '../data/quotes';

const PhilosophySection = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % philosophyQuotes.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-portfolio-dark relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-portfolio-primary mb-6">Philosophy</p>
        <div className="min-h-[120px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-xl md:text-2xl font-medium text-slate-200 italic"
            >
              &ldquo;{philosophyQuotes[index]}&rdquo;
            </motion.p>
          </AnimatePresence>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-slate-500 text-sm mt-4"
          >
            {quoteAttribution}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
