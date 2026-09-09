import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import {
  projects,
  searchProjects,
  projectCategories,
  type ProjectCaseStudy,
  type ProjectCategory,
} from '../data/projects';
import { meta } from '../data/site';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredProjects = searchQuery
    ? searchProjects(searchQuery)
    : activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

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
        title="Building intelligent software for real-world problems."
        description="Every project is an opportunity to learn, experiment, improve, and ship something useful. Here's a selection of my work across AI, web, mobile, and data."
        image="/homecover2.jpg"
        stats={[
          { label: 'AI Projects', value: '4+' },
          { label: 'Full-Stack', value: '5+' },
          { label: 'Mobile Apps', value: '3+' },
          { label: 'Case Studies', value: '6' },
        ]}
        actions={[
          { href: '/contact', label: 'Discuss a project' },
          { href: '/Resume Surag M S.pdf', label: 'Download resume', variant: 'secondary', download: true },
        ]}
      />

      <main>
        {/* Filters and Search */}
        <section className="border-b border-white/5 bg-slate-900 py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
              <div className="flex flex-wrap justify-center gap-2">
                {projectCategories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => { setActiveFilter(cat.value); setSearchQuery(''); }}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                      activeFilter === cat.value
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-700 bg-slate-900/50 text-slate-400 hover:border-slate-500 hover:text-white'
                    }`}
                    aria-pressed={activeFilter === cat.value}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Search projects, technologies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="rounded-full border border-slate-700 bg-slate-900/50 py-2 pl-10 pr-4 text-sm text-slate-300 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/30"
                  aria-label="Search projects"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-14 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredProjects.map((project: ProjectCaseStudy) => (
                  <div key={project.id} className="flex flex-col">
                    <ProjectCard
                      title={project.title}
                      slug={project.id}
                      description={project.description}
                      technologies={project.techStack}
                      liveUrl={project.liveUrl}
                      sourceUrl={project.sourceUrl}
                      icon={project.icon}
                      logoUrl={project.logoUrl}
                      isLiveProduct={project.isLiveProduct}
                      isPlanned={project.isPlanned}
                      clientBadge={project.clientBadge}
                      headlineMetric={project.headlineMetric}
                      actionText={project.actionText}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-16 text-center">
                <p className="text-lg text-slate-500">No projects found matching your criteria.</p>
                <button
                  onClick={() => { setActiveFilter('all'); setSearchQuery(''); }}
                  className="mt-4 text-sm font-semibold text-blue-400 hover:text-blue-300"
                >
                  Clear filters
                </button>
              </div>
            )}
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
