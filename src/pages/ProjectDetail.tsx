import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ExternalLink, Github, Info } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { getProjectBySlug, statusLabels } from '../data/projects';
import { meta } from '../data/site';

const FALLBACK_COVER = '/homecover2.jpg';

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project || !slug) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <Seo path="/projects" title="Project not found" description="Requested project detail page could not be found." noIndex />
        <Navigation />
        <main className="flex min-h-screen items-center justify-center px-4 pt-24">
          <div className="max-w-xl rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 text-center">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white">Project not found</h1>
            <p className="mt-4 text-sm font-medium leading-7 text-slate-400">
              The requested case study is not available at this URL.
            </p>
            <Link
              to="/projects"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              <ArrowLeft size={18} />
              Back to projects
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const projectUrl = `${meta.siteUrl}/projects/${slug}`;

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/20 selection:text-white">
      <Seo
        path={`/projects/${slug}`}
        title={project.title}
        description={project.description}
        keywords={[...meta.keywords, project.title, ...project.techStack]}
        image="/preview.png"
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': project.sourceUrl ? 'SoftwareSourceCode' : 'CreativeWork',
          name: project.title,
          url: projectUrl,
          description: project.description,
          programmingLanguage: project.techStack.join(', '),
          ...(project.sourceUrl ? { codeRepository: project.sourceUrl } : {}),
          creator: {
            '@type': 'Person',
            name: 'Surag M S',
          },
        }}
      />

      <Navigation />

      <PageHero
        eyebrow="Project Detail"
        title={project.title}
        description={project.description}
        image={project.screenshot ?? FALLBACK_COVER}
        stats={[
          { label: 'Status', value: statusLabels[project.status] },
          { label: 'Technologies', value: `${project.techStack.length}` },
          { label: 'Live demo', value: project.liveUrl ? 'Available' : 'Not public' },
          { label: 'Source', value: project.sourceUrl ? 'GitHub' : 'Private' },
        ]}
        actions={[
          { href: '/projects', label: 'Back to projects', variant: 'secondary' },
          ...(project.liveUrl
            ? [{ href: project.liveUrl, label: 'Open live project', external: true as const }]
            : []),
        ]}
        aside={
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Tech stack</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        }
      />

      <main>
        <section className="bg-slate-950 py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-white">
              <ArrowLeft size={16} />
              Back to projects
            </Link>

            <div className="mt-8 grid gap-8">
              {project.problemStatement ? (
                <section className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Problem</p>
                  <p className="mt-4 text-base font-medium leading-8 text-slate-300">{project.problemStatement}</p>
                </section>
              ) : null}

              {project.statusNote ? (
                <section className="flex items-start gap-3 rounded-[1.75rem] border border-amber-500/20 bg-amber-500/5 p-6" aria-label="Project status">
                  <Info size={18} className="mt-1 shrink-0 text-amber-300" aria-hidden="true" />
                  <p className="text-sm font-medium leading-7 text-slate-300">{project.statusNote}</p>
                </section>
              ) : null}

              {project.solution ? (
                <section className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Solution</h2>
                  <p className="mt-4 text-base font-medium leading-8 text-slate-300">{project.solution}</p>
                </section>
              ) : null}

              {project.myContribution ? (
                <section className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">My contribution</h2>
                  <p className="mt-4 text-base font-medium leading-8 text-slate-300">{project.myContribution}</p>
                </section>
              ) : null}

              {project.architectureOverview ? (
                <section className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Architecture</p>
                  <p className="mt-4 text-base font-medium leading-8 text-slate-300">{project.architectureOverview}</p>
                </section>
              ) : null}

              {project.challengesSolved && project.challengesSolved.length > 0 ? (
                <section className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Challenges solved</p>
                  <ul className="mt-4 space-y-3 text-base font-medium leading-8 text-slate-300">
                    {project.challengesSolved.map((challenge) => (
                      <li key={challenge}>- {challenge}</li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {project.keyFeatures && project.keyFeatures.length > 0 ? (
                <section className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Key features</p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.keyFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 rounded-xl bg-slate-950/60 p-4 text-sm font-medium leading-7 text-slate-300">
                        <CheckCircle2 size={16} className="mt-1 shrink-0 text-blue-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {project.measurableImpact ? (
                <section className="rounded-[1.75rem] border border-blue-500/20 bg-blue-600/10 p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Impact</p>
                  <p className="mt-4 text-base font-medium leading-8 text-slate-200">{project.measurableImpact}</p>
                </section>
              ) : null}

              <section className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Links</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                    >
                      Open live project
                      <ExternalLink size={16} />
                    </a>
                  ) : null}
                  {project.sourceUrl ? (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10"
                    >
                      Source on GitHub
                      <Github size={16} aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.extraLinks?.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/10"
                    >
                      {link.label}
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ))}
                  {!project.liveUrl && !project.sourceUrl ? (
                    <p className="text-sm font-medium text-slate-400">
                      This is a private project, so there is no public code or demo. Ask me about it in an interview or via the contact page.
                    </p>
                  ) : null}
                </div>
              </section>

              <div className="flex justify-center pt-2">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700/50 px-6 py-3 text-sm font-semibold text-slate-300 transition-all hover:border-slate-600 hover:text-white"
                >
                  <ArrowLeft size={16} />
                  Back to all projects
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
