import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Youtube, ArrowUpRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contact, navItems } from '../data/site';

const socialLinks = [
  { label: 'LinkedIn', href: contact.linkedin, icon: Linkedin },
  { label: 'GitHub', href: contact.github, icon: Github },
  { label: 'YouTube', href: contact.youtube, icon: Youtube },
  { label: 'Email', href: `mailto:${contact.email}`, icon: Mail },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  },
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-slate-950">
      {/* Gradient overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/0 via-slate-900/50 to-slate-900/80" />
        <div className="absolute bottom-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-500/5 blur-[150px]" />
      </div>

      <div className="relative z-10">
        {/* CTA Section */}
        <div className="border-y border-slate-800/50 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl px-6 text-center"
          >
            <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Ready to build{' '}
              <span className="text-gradient">something amazing?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
              I am always interested in hearing about new projects and opportunities. Let us create something impactful together.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/25"
              >
                Start a Conversation
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/50 px-8 py-4 text-base font-semibold text-slate-300 transition-all hover:border-slate-500 hover:bg-slate-800 hover:text-white"
              >
                <Mail className="h-5 w-5" />
                {contact.email}
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto max-w-7xl px-6 py-16 lg:px-8"
        >
          <div className="grid gap-12 lg:grid-cols-4">
            {/* Brand Column */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
                  <span className="font-display text-lg font-bold text-white">S</span>
                </div>
                <span className="font-display text-lg font-bold text-white">
                  Surag<span className="text-blue-400">.</span>
                </span>
              </div>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-slate-400">
                AI Engineer and Full-Stack Developer building production-ready SaaS platforms, ML systems, and business software for teams across India and the Gulf.
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
                <MapPin className="h-4 w-4" />
                {contact.location}
              </div>
            </motion.div>

            {/* Navigation */}
            <motion.div variants={itemVariants}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Navigate</h3>
              <ul className="mt-6 space-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/feedback" className="text-sm text-slate-400 transition-colors hover:text-white">
                    Feedback
                  </Link>
                </li>
              </ul>
            </motion.div>

            {/* Connect */}
            <motion.div variants={itemVariants}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Connect</h3>
              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="block text-sm text-slate-400 transition-colors hover:text-white"
                >
                  {contact.email}
                </a>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, '')}`}
                  className="block text-sm text-slate-400 transition-colors hover:text-white"
                >
                  {contact.phone}
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition-all hover:border-slate-600 hover:bg-slate-800 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-slate-800/50 pt-8 sm:flex-row"
          >
            <p className="flex items-center gap-1 text-sm text-slate-500">
              {currentYear} Surag M S. Built with<Heart className="mx-1 h-4 w-4 text-red-500" />using React + Vite
            </p>
            <p className="text-sm text-slate-500">Open to AI engineering and full-stack opportunities</p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
