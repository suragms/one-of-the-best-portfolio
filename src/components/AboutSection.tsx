import { motion } from 'framer-motion';
import {
  aboutOpening,
  aboutMyJourney,
  aboutTurningPoint,
  aboutWhatIBuild,
  aboutBeyondCode,
  aboutFactCards,
} from '../data/lifeStory';
import { philosophyQuotes, quoteAttribution } from '../data/quotes';
import { mcaGraduationPhoto } from '../data/photos';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

const AboutSection = () => (
  <section id="about" className="py-16 md:py-24 bg-portfolio-card/50 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: profile + quote + fact grid */}
        <div className="lg:col-span-4 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl overflow-hidden border border-white/10 bg-portfolio-dark/80"
          >
            <img src="/hero.jpg" alt="Surag M S" className="w-full aspect-[4/5] object-cover" loading="lazy" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-2xl overflow-hidden border border-white/10 bg-portfolio-dark/80"
          >
            <img
              src={mcaGraduationPhoto.url}
              alt={mcaGraduationPhoto.title}
              className="w-full aspect-[4/3] object-cover"
              loading="lazy"
            />
            <div className="p-4 bg-portfolio-dark/90 border-t border-white/10">
              <p className="text-sm font-bold text-white">{mcaGraduationPhoto.title}</p>
              <p className="text-xs text-slate-400 mt-0.5">{mcaGraduationPhoto.caption}</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="p-5 rounded-2xl border border-white/10 bg-portfolio-primary/10"
          >
            <p className="text-slate-200 font-medium italic">&ldquo;{philosophyQuotes[0]}&rdquo;</p>
            <p className="text-slate-400 text-sm mt-2">{quoteAttribution}</p>
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-2 gap-3"
          >
            {aboutFactCards.map((card, i) => (
              <motion.div
                key={card.title}
                variants={item}
                className="p-4 rounded-xl bg-portfolio-dark/80 border border-white/10"
              >
                <span className="text-2xl mb-1 block">{card.emoji}</span>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{card.title}</div>
                <div className="text-sm font-semibold text-white mt-0.5">{card.value}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right: life story */}
        <div className="lg:col-span-8 space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            className="space-y-4"
          >
            <h2 className="font-display text-2xl font-bold text-white">About Me</h2>
            {aboutOpening.map((line, i) => (
              <p key={i} className="text-slate-300 leading-relaxed">
                {line}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: 0.1 }}
            className="space-y-3"
          >
            <h3 className="font-display text-lg font-bold text-portfolio-primary">My Journey</h3>
            {aboutMyJourney.map((p, i) => (
              <p key={i} className="text-slate-300 leading-relaxed text-sm md:text-base">
                {p}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: 0.15 }}
            className="space-y-3"
          >
            <h3 className="font-display text-lg font-bold text-portfolio-primary">The Turning Point</h3>
            {aboutTurningPoint.map((p, i) => (
              <p key={i} className="text-slate-300 leading-relaxed text-sm md:text-base">
                {p}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: 0.2 }}
            className="space-y-3"
          >
            <h3 className="font-display text-lg font-bold text-portfolio-primary">What I Build</h3>
            {aboutWhatIBuild.map((p, i) => (
              <p key={i} className="text-slate-300 leading-relaxed text-sm md:text-base">
                {p}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: 0.25 }}
            className="space-y-3"
          >
            <h3 className="font-display text-lg font-bold text-portfolio-primary">Beyond Code</h3>
            {aboutBeyondCode.map((p, i) => (
              <p key={i} className="text-slate-300 leading-relaxed text-sm md:text-base">
                {p}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
