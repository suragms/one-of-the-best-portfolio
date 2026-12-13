import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, BrainCircuit, Github, Sparkles,
  Layers, Server, Bot, GraduationCap, Award, Briefcase,
  Rocket, ChevronRight, Mail, Linkedin, Phone,
} from 'lucide-react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import ProjectBrowser from '../components/ProjectBrowser';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { getFeaturedProjects, getProjectStats } from '../data/projects';
import { skillGroups, aiLabAreas } from '../data/skills';
import { experienceGroups, getExperienceByKind } from '../data/experience';
import { degrees } from '../data/education';
import { certifications } from '../data/certifications';
import { contact, github, meta, websiteStructuredData, personStructuredData, organizationStructuredData } from '../data/site';
import { aboutOpening } from '../data/lifeStory';

/* ── Reusable animation config ──────────────────────────────────────── */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

/* ── What I Build data ──────────────────────────────────────────────── */

const whatIBuild = [
  {
    icon: BrainCircuit,
    title: 'AI Applications',
    description: 'LLM-powered apps, agents and ML systems with provider fallbacks, evaluation and honest limits.',
    tags: ['Gemini', 'Groq', 'Scikit-learn'],
  },
  {
    icon: Bot,
    title: 'AI Automation',
    description: 'Automation workflows, API integrations, and intelligent task pipelines that reduce manual effort.',
    tags: ['Workflows', 'APIs', 'Pipelines'],
  },
  {
    icon: Layers,
    title: 'Full-Stack Systems',
    description: 'Modern frontend + backend systems with clean APIs, databases, and scalable architecture.',
    tags: ['React', 'Python', '.NET'],
  },
  {
    icon: Server,
    title: 'Backend & SaaS',
    description: 'Multi-tenant platforms, REST APIs and data pipelines on Django, FastAPI and ASP.NET Core with PostgreSQL.',
    tags: ['Django', 'ASP.NET Core', 'PostgreSQL'],
  },
];

/* ── Index Page ─────────────────────────────────────────────────────── */

const Index = () => {
  const [expandedLab, setExpandedLab] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredProjects = getFeaturedProjects();
  const stats = [
    { label: 'Years building software', value: '3+' },
    ...getProjectStats(),
    { label: 'Public GitHub repos', value: '60+' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/30 selection:text-white">
      <Seo
        path="/"
        title="AI Engineer & Full-Stack Developer"
        description={meta.description}
        keywords={[...meta.keywords]}
        jsonLd={[
          websiteStructuredData,
          personStructuredData,
          organizationStructuredData,
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Surag M S — AI Engineer & Full-Stack Developer Portfolio',
            url: meta.siteUrl,
            description: 'Portfolio of Surag M S featuring AI-powered applications, automation systems, full-stack products, and intelligent digital experiences.',
          },
        ]}
      />

      <Navigation />
      <Hero />

      {/* ─── Verified stats ───────────────────────────────────────────── */}
      <section aria-label="Portfolio statistics" className="relative border-y border-slate-800/50 bg-slate-900/30">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 sm:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <dd className="font-display text-3xl font-bold text-white">{stat.value}</dd>
              <dt className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ─── What I Build ─────────────────────────────────────────────── */}
      <section id="expertise" className="relative border-t border-slate-800/50 py-24 lg:py-32" aria-labelledby="build-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-16 max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-800/50 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-slate-300">
              What I Build
            </span>
            <h2 id="build-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Engineering intelligent systems.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              From AI-powered applications to full-stack products and native mobile apps — I build software that solves real problems.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {whatIBuild.map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                className="group rounded-2xl border border-slate-800/50 bg-slate-900/30 p-6 transition-all duration-300 hover:border-slate-700 hover:bg-slate-900/60"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/15">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Skills Matrix ────────────────────────────────────────────── */}
      <section id="skills" className="relative border-y border-slate-800/50 bg-slate-900/20 py-24 lg:py-32" aria-labelledby="skills-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-16 max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-800/50 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-slate-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Skills
            </span>
            <h2 id="skills-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Technical expertise.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              The tools I use across AI, backend, frontend and delivery, grouped by area.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {skillGroups.map((group) => (
              <motion.div
                key={group.category}
                variants={staggerItem}
                className="rounded-2xl border border-slate-800/50 bg-slate-900/30 p-6"
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-300">{group.category}</h3>
                <p className="mt-1 text-sm text-slate-400">{group.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="rounded-md border border-slate-700/60 bg-slate-800/60 px-2.5 py-1 text-xs font-medium text-slate-200">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Featured Work ────────────────────────────────────────────── */}
      <section id="projects" className="relative py-24 lg:py-32" aria-labelledby="projects-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-800/50 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-slate-300">
                  <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
                  Featured Work
                </span>
                <h2 id="projects-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Featured projects.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-400">
                  Each case study states what was built, my contribution, and whether it is live, a client delivery, an internship project or a prototype.
                </p>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors shrink-0"
              >
                View all projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <ProjectBrowser source={featuredProjects} />
        </div>
      </section>

      {/* ─── AI Engineering Lab ───────────────────────────────────────── */}
      <section id="ai-lab" className="relative border-y border-slate-800/50 bg-slate-900/20 py-24 lg:py-32" aria-labelledby="ai-lab-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-16 max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-purple-400">
              <BrainCircuit className="h-3.5 w-3.5" aria-hidden="true" />
              AI Engineering Lab
            </span>
            <h2 id="ai-lab-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              AI engineering focus areas.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Where I apply AI in my projects. Select a card for details.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {aiLabAreas.map((area) => (
              <motion.div
                key={area.title}
                variants={staggerItem}
                className="rounded-2xl border border-slate-800/50 bg-slate-900/30 transition-all duration-300 hover:border-purple-500/20 hover:bg-slate-900/60"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between p-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400"
                  onClick={() => setExpandedLab(expandedLab === area.title ? null : area.title)}
                  aria-expanded={expandedLab === area.title}
                >
                  <h3 className="text-sm font-semibold text-white">{area.title}</h3>
                  <ChevronRight
                    className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${expandedLab === area.title ? 'rotate-90' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {expandedLab === area.title && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden px-5 pb-5"
                    >
                      <p className="text-sm leading-relaxed text-slate-400">{area.description}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {area.technologies.map((tech) => (
                          <span key={tech} className="rounded-md bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Experience & internships ─────────────────────────────────── */}
      <section id="experience" className="relative py-24 lg:py-32" aria-labelledby="experience-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-14 max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-800/50 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-slate-300">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              Experience
            </span>
            <h2 id="experience-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Experience, internships and training.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Kept in separate groups, so employment, internships and training are never blurred together.
            </p>
          </motion.div>

          <div className="space-y-12">
            {experienceGroups.map((group) => (
              <div key={group.kind}>
                <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-blue-300">{group.heading}</h3>
                <p className="mb-5 text-xs text-slate-400">{group.blurb}</p>
                <div className="grid gap-4 lg:grid-cols-2">
                  {getExperienceByKind(group.kind).map((entry) => (
                    <article key={entry.company + entry.title} className="rounded-2xl border border-slate-800/60 bg-slate-900/40 p-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{entry.period}</p>
                      <h4 className="mt-2 text-lg font-semibold text-white">{entry.title}</h4>
                      <p className="text-sm font-medium text-slate-300">{entry.company} · {entry.location}</p>
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300 marker:text-slate-600">
                        {entry.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
                          <span key={tag} className="rounded-md bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-300">{tag}</span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Education & certifications ───────────────────────────────── */}
      <section id="education" className="relative border-y border-slate-800/50 bg-slate-900/20 py-24 lg:py-32" aria-labelledby="education-heading">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-800/50 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-slate-300">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              Education
            </span>
            <h2 id="education-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Education.
            </h2>
            <div className="mt-8 space-y-4">
              {degrees.map((degree) => (
                <article key={degree.degree} className="rounded-2xl border border-slate-800/60 bg-slate-900/40 p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{degree.period}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{degree.degree}</h3>
                  <p className="text-sm text-slate-300">{degree.institution}{degree.university ? ` · ${degree.university}` : ''}</p>
                  <p className="mt-3 text-sm font-semibold text-blue-300">{degree.grade}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-800/50 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-slate-300">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              Certifications
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Certifications.
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {certifications.map((cert) => (
                <li key={cert.credentialId} className="rounded-xl border border-slate-800/60 bg-slate-900/40 p-4">
                  <p className="text-sm font-semibold text-white">{cert.name}</p>
                  <p className="mt-1 text-xs text-slate-400">{cert.issuer} · {cert.date}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── About teaser ─────────────────────────────────────────────── */}
      <section id="about" className="relative py-24 lg:py-32" aria-labelledby="about-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
          <motion.div {...fadeUp} className="mx-auto w-full max-w-[320px]">
            <img
              src="/my.webp"
              alt="Portrait of Surag M S"
              width={640}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-3xl border border-white/10 object-cover object-top shadow-2xl shadow-blue-950/40"
            />
          </motion.div>
          <motion.div {...fadeUp}>
            <h2 id="about-heading" className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              About me.
            </h2>
            <div className="mt-6 space-y-4">
              {aboutOpening.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-slate-300">{paragraph}</p>
              ))}
              <p className="text-base leading-relaxed text-slate-300">
                I am looking for fully remote opportunities where I can contribute to AI and backend engineering.
              </p>
            </div>
            <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-blue-200">
              Read my full story <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── GitHub CTA ───────────────────────────────────────────────── */}
      <section className="relative border-y border-slate-800/50 bg-slate-900/20 py-20" aria-labelledby="github-heading">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <motion.div {...fadeUp}>
            <Github className="mx-auto h-10 w-10 text-slate-600" aria-hidden="true" />
            <h2 id="github-heading" className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Code. Build. Repeat.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-400">
              {github.blurb}
            </p>
            <motion.a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-900/50 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-slate-600 hover:bg-slate-800"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              Visit GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ─── Resume CTA ───────────────────────────────────────────────── */}
      <section className="relative py-20" aria-labelledby="resume-heading">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <motion.div {...fadeUp}>
            <h2 id="resume-heading" className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Want the full story?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-400">
              Download my resume for the complete overview of experience, education, and certifications.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/Resume Surag M S.pdf"
                download="Surag-M-S-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
              >
                Download Resume
              </a>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/50 px-6 py-3 text-sm font-semibold text-slate-300 transition-all hover:border-slate-600 hover:text-white"
              >
                View About
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Final Contact CTA ────────────────────────────────────────── */}
      <section className="relative border-t border-slate-800/50 py-24 lg:py-32" aria-labelledby="contact-heading">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <motion.div {...fadeUp}>
            <h2 id="contact-heading" className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let&apos;s build something{' '}
              <span className="text-gradient">intelligent.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400">
              Hiring for a remote AI, backend or full-stack role, or have a project in mind? Reach out by email, WhatsApp or the contact form.
              <Link to="/contact" className="ml-1 font-semibold text-blue-300 hover:text-blue-200">Open the contact form.</Link>
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20"
              >
                <WhatsAppIcon size={16} aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-slate-600 hover:bg-slate-800"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-slate-600 hover:bg-slate-800"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/50 px-6 py-3.5 text-sm font-semibold text-slate-300 transition-all hover:border-slate-600 hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/50 px-6 py-3.5 text-sm font-semibold text-slate-300 transition-all hover:border-slate-600 hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
