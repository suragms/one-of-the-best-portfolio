import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BrainCircuit, Code2, Github, Rocket, Sparkles, Zap, Globe, Database } from 'lucide-react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import { getFeaturedProjects } from '../data/projects';
import { techStackCategories } from '../data/techStack';
import {
  coreExpertise,
  github,
  meta,
  organizationStructuredData,
  personStructuredData,
  websiteStructuredData,
} from '../data/site';

const expertiseIcons = [
  <BrainCircuit className="h-6 w-6" />,
  <Code2 className="h-6 w-6" />,
  <Zap className="h-6 w-6" />,
  <Rocket className="h-6 w-6" />,
];

const pageCards = [
  {
    title: 'About',
    description: 'Background, experience, and what drives my work.',
    href: '/about',
    image: '/homecover1.jpg',
  },
  {
    title: 'Projects',
    description: 'Production systems, AI tools, and SaaS platforms.',
    href: '/projects',
    image: '/homecover2.jpg',
  },
  {
    title: 'Resources',
    description: 'Tools, references, and learning resources.',
    href: '/resources',
    image: '/footer.jpg',
  },
  {
    title: 'Contact',
    description: 'Collaborate on your next project.',
    href: '/contact',
    image: '/contactcover.jpg',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

// Homepage-specific keywords for enhanced SEO
const homePageKeywords = [
  'Surag M S portfolio',
  'Surag M S homepage',
  'AI developer portfolio',
  'Full stack developer portfolio India',
  'Software engineer portfolio Kerala',
  'React developer portfolio',
  'Python developer portfolio',
  'ML engineer portfolio',
  'Hire AI developer India',
  'Hire full stack developer Kerala',
  'Best developer portfolio India',
  'Developer portfolio examples',
  'Modern portfolio website',
  'Surag Dev Studio',
];

const Index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredProjects = getFeaturedProjects();

  // Combine global and page-specific keywords
  const allKeywords = [...homePageKeywords, ...meta.keywords];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/30 selection:text-white">
      <Seo
        path="/"
        title="Surag M S | AI Engineer & Full-Stack Developer Portfolio"
        description="Hire Surag M S, an expert AI Engineer and Full-Stack Developer from Kerala, India. Specializing in React, Python, Django, and Machine Learning. View my portfolio of SaaS platforms, AI tools, and production-ready applications."
        keywords={allKeywords}
        jsonLd={[
          websiteStructuredData,
          personStructuredData,
          organizationStructuredData,
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Surag M S Portfolio - AI Engineer & Full-Stack Developer',
            url: meta.siteUrl,
            description: 'Portfolio of Surag M S featuring AI/ML projects, SaaS platforms, and full-stack development work.',
          },
        ]}
      />

      <Navigation />
      <Hero />

      {/* Featured Projects Section */}
      <section id="projects" className="relative overflow-hidden py-24 lg:py-32">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[100px]" />
          <div className="absolute -right-1/4 bottom-1/4 h-[500px] w-[500px] rounded-full bg-purple-500/5 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400">
              <Sparkles className="h-4 w-4" />
              Featured Work
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Projects that{' '}
              <span className="text-gradient">matter</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
              Production-ready systems, AI-powered tools, and SaaS platforms built for real-world impact.
            </p>
          </motion.div>

          {/* Projects grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {featuredProjects.slice(0, 6).map((project, index) => (
              <motion.div key={project.id} variants={itemVariants}>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  technologies={project.techStack}
                  liveUrl={project.liveUrl}
                  sourceUrl={project.sourceUrl}
                  icon={project.icon}
                  logoUrl={project.logoUrl}
                  problemStatement={project.problemStatement}
                  architectureOverview={project.architectureOverview}
                  keyDecisions={project.keyDecisions}
                  challengesSolved={project.challengesSolved}
                  measurableImpact={project.measurableImpact}
                  screenshotPlaceholder={project.screenshotPlaceholder}
                  isLiveProduct={project.isLiveProduct}
                  isPlanned={project.isPlanned}
                  clientBadge={project.clientBadge}
                  headlineMetric={project.headlineMetric}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* View all button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900/50 px-8 py-4 text-base font-semibold text-white transition-all hover:border-blue-500/50 hover:bg-slate-800"
            >
              View All Projects
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="relative overflow-hidden border-y border-slate-800 bg-slate-900/30 py-24">
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span className="mb-4 inline-block rounded-full border border-slate-700 bg-slate-800/50 px-4 py-2 text-sm font-medium text-slate-300">
              Core Skills
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Built for{' '}
              <span className="text-gradient-blue">product work</span>
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {coreExpertise.map((item, index) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className="group relative rounded-2xl border border-slate-800 bg-slate-900/50 p-8 transition-all duration-500 hover:border-blue-500/30 hover:bg-slate-800/50"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400 transition-colors group-hover:from-blue-500/30 group-hover:to-purple-500/30">
                  {expertiseIcons[index]}
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech-stack" className="relative overflow-hidden py-24">
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/50 px-4 py-2 text-sm font-medium text-slate-300">
              <Database className="h-4 w-4" />
              Tech Stack
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Tools that{' '}
              <span className="text-gradient-purple">scale</span>
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          >
            {techStackCategories.map((category) => (
              <motion.div
                key={category.label}
                variants={itemVariants}
                className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6 transition-all hover:border-slate-700"
              >
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {category.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* GitHub CTA Section */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-4xl px-6 text-center lg:px-8"
        >
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800/50 mb-6">
            <Github className="h-8 w-8 text-slate-300" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Open source contributions
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            {github.blurb}
          </p>
          <motion.a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900/50 px-8 py-4 text-base font-semibold text-white transition-all hover:border-slate-500 hover:bg-slate-800"
          >
            <Github className="h-5 w-5" />
            Visit GitHub
            <ArrowUpRight className="h-5 w-5" />
          </motion.a>
        </motion.div>
      </section>

      {/* Quick Links Section */}
      <section className="relative overflow-hidden border-t border-slate-800 py-24">
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/50 px-4 py-2 text-sm font-medium text-slate-300">
              <Globe className="h-4 w-4" />
              Explore
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
              Navigate the portfolio
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {pageCards.map((page) => (
              <motion.div key={page.href} variants={itemVariants}>
                <Link
                  to={page.href}
                  className="group relative block overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/30 transition-all duration-500 hover:border-slate-600 hover:bg-slate-800/50"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={page.image}
                      alt={page.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="mb-2 flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-white">{page.title}</h3>
                      <ArrowUpRight className="h-5 w-5 text-slate-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400" />
                    </div>
                    <p className="text-sm text-slate-400">{page.description}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
