import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import ProjectBrowser from '../components/ProjectBrowser';
import Seo from '../components/Seo';
import { projects, getProjectStats } from '../data/projects';
import { meta } from '../data/site';

const Projects = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/20 selection:text-white">
      <Seo
        path="/projects"
        title="Projects"
        description="Explore projects by Surag M S across AI-powered applications, automation systems, full-stack products, mobile apps, and machine learning systems."
        keywords={[...meta.keywords, 'Portfolio projects', 'AI project case studies', 'Full-stack development portfolio']}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Projects by Surag M S',
          url: `${meta.siteUrl}/projects`,
          description:
            'AI-powered applications, automation systems, full-stack products, and intelligent digital experiences by Surag M S.',
        }}
      />

      <Navigation />

      <PageHero
        eyebrow="Projects"
        title="AI, ML and full-stack projects, with the facts straight."
        description="Each case study says what was built, what I contributed, and whether it is live, a client delivery, an internship project or a prototype."
        image="/homecover2.jpg"
        stats={getProjectStats()}
        actions={[
          { href: '/contact', label: 'Discuss a project' },
          { href: '/Resume Surag M S.pdf', label: 'Download resume', variant: 'secondary', download: true },
        ]}
      />

      <main>
        <section className="py-14 md:py-16" aria-label="Project gallery">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ProjectBrowser source={projects} />
          </div>
        </section>

        <section className="border-t border-white/5 bg-slate-900 py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Have an idea worth building?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-8 text-slate-400">
              Whether you're looking for an AI-powered solution, software project, automation workflow, or collaboration, let's connect.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Let's Talk
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;
