import { motion } from 'framer-motion';
import { certifications } from '../data/certifications';

const CertificationsSection = () => (
  <section id="certifications" className="py-16 md:py-24 bg-portfolio-card/50 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="text-center mb-12 md:mb-16"
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-portfolio-primary mb-3">Credentials</p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          Certifications
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certifications.map((c, i) => (
          <motion.div
            key={c.credentialId}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ delay: i * 0.05 }}
            className="p-5 rounded-xl bg-portfolio-dark border border-white/10"
          >
            <div className="text-xs font-bold text-portfolio-primary uppercase tracking-wider">{c.issuer}</div>
            <h3 className="font-semibold text-white mt-1">{c.name}</h3>
            <p className="text-slate-400 text-sm mt-1">{c.date}</p>
            <p className="text-slate-500 text-xs mt-2 font-mono">ID: {c.credentialId}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsSection;
