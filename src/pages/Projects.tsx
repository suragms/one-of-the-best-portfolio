import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, GraduationCap, UserRound } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import {
  getAcademicProjects,
  getClientProjects,
  getPersonalProjects,
  type ProjectCaseStudy,
} from '../data/projects';
import { meta } from '../data/site';

const mapProjectToCard = (project: ProjectCaseStudy) => ({
  key: project.id,
  title: project.title,
  description: project.description,
  technologies: project.techStack,
  liveUrl: project.liveUrl,
  sourceUrl: project.sourceUrl,
  icon: project.icon,
  logoUrl: project.logoUrl,
  problemStatement: project.problemStatement,
  architectureOverview: project.architectureOverview,
  keyDecisions: project.keyDecisions,
  challengesSolved: project.challengesSolved,
  measurableImpact: project.measurableImpact,
  screenshotPlaceholder: project.screenshotPlaceholder,
  variant: 'dark' as const,
});

const ProjectSection = ({
  icon,
  title,
  description,
  projects,
  showDetailLinks = false,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  projects: ProjectCaseStudy[];
  showDetailLinks?: boolean;
}) => (
  <section className="py-14 md:py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
          {icon}
        </div>
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-white">{title}</h2>
          <p className="mt-2 text-sm font-medium leading-7 text-slate-400">{description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <div key={project.id} className="flex flex-col">
            <ProjectCard {...mapProjectToCard(project)} />
            {showDetailLinks && ['hexacv', 'hexabill', 'stress-detection'].includes(project.id) ? (
              <Link
                to={`/projects/${project.id}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-white"
              >
                Read case study
                <ArrowRight size={16} />
              </Link>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Projects = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const clientProjects = getClientProjects();
  const academicProjects = getAcademicProjects();
  const personalProjects = getPersonalProjects();

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/20 selection:text-white">
      <Seo
        path="/projects"
        title="Projects"
        description="Explore client, academic, and personal projects by Surag M S across AI systems, SaaS products, billing platforms, and frontend applications."
        keywords={[...meta.keywords, 'Portfolio projects', 'AI project case studies', 'SaaS development portfolio']}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Projects by Surag M S',
          url: `${meta.siteUrl}/projects`,
          description:
            'Client, academic, and personal software projects by Surag M S across AI engineering and full-stack delivery.',
        }}
      />

      <Navigation />

      <PageHero
        eyebrow="Projects"
        title="Selected work across product delivery, AI systems, and modern web engineering."
        description="This page brings the portfolio into a clearer professional structure: client work, academic systems, and independent product experiments, each presented with aligned layouts and direct actions."
        image="/homecover2.jpg"
        stats={[
          { label: 'Client work', value: '4+' },
          { label: 'Academic builds', value: '2' },
          { label: 'Personal projects', value: '6+' },
          { label: 'Case studies', value: '3' },
        ]}
        actions={[
          { href: '/contact', label: 'Discuss a project' },
          { href: '/Resume Surag M S.pdf', label: 'Download resume', variant: 'secondary', download: true },
        ]}
        aside={
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Project approach</p>
            <div className="mt-4 space-y-4 text-sm font-medium leading-7 text-slate-300">
              <p>I focus on usable software, not just feature lists.</p>
              <p>Every project is framed around problem clarity, technical structure, and a clean delivery path.</p>
            </div>
          </div>
        }
      />

      <main>
        <section className="border-b border-white/5 bg-slate-900 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: 'Client delivery',
                  text: 'Production systems built for business workflows, operational teams, and paying customers.',
                },
                {
                  title: 'Academic systems',
                  text: 'Projects focused on learning depth, AI experimentation, and applied technical structure.',
                },
                {
                  title: 'Independent builds',
                  text: 'Smaller products and experiments used to sharpen interface design, logic, and shipping speed.',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-[1.75rem] border border-white/10 bg-slate-950/55 p-6">
                  <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                  <p className="mt-3 text-sm font-medium leading-7 text-slate-400">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ProjectSection
          icon={<Building2 size={22} />}
          title="Client projects"
          description="Systems delivered for business use, real operations, and production environments."
          projects={clientProjects}
        />

        <ProjectSection
          icon={<GraduationCap size={22} />}
          title="Academic work"
          description="Projects developed to explore AI, software design, and structured problem solving."
          projects={academicProjects}
          showDetailLinks
        />

        <ProjectSection
          icon={<UserRound size={22} />}
          title="Personal projects"
          description="Independent builds used to test ideas, improve execution speed, and sharpen frontend craft."
          projects={personalProjects}
        />

        <section className="border-t border-white/5 bg-slate-900 py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Need someone who can take an idea from concept to production?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-8 text-slate-400">
              I am open to project-based work, strong product teams, and opportunities where execution quality matters.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Contact me
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;
