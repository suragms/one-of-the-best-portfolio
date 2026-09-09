import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, Code2, Palette, Server } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { meta } from '../data/site';

const resourceSections = [
  {
    title: 'Articles and tutorials',
    icon: BookOpen,
    items: [
      {
        title: 'Deploying Django apps on modern hosting platforms',
        description: 'Deployment patterns, environment management, and practical release workflows.',
      },
      {
        title: 'Building AI-assisted product interfaces',
        description: 'How to connect AI workflows to frontend UX without making the experience feel unstable.',
      },
      {
        title: 'Applied ML pipelines for product teams',
        description: 'A practical view of preprocessing, evaluation, and integration into real software.',
      },
    ],
  },
  {
    title: 'Code references',
    icon: Code2,
    items: [
      {
        title: 'Django application structure',
        description: 'Patterns for reusable apps, routing, forms, APIs, and scalable project organization.',
      },
      {
        title: 'React component architecture',
        description: 'Building consistent layouts, reusable UI pieces, and maintainable page structures.',
      },
      {
        title: 'API integration patterns',
        description: 'Safer async handling, validation, and form workflows for frontend-heavy products.',
      },
    ],
  },
  {
    title: 'Design and delivery tools',
    icon: Palette,
    items: [
      {
        title: 'Design systems and typography references',
        description: 'Resources that help interfaces feel intentional, readable, and production-ready.',
      },
      {
        title: 'Deployment and release tools',
        description: 'Platforms and utilities used for hosting, preview builds, and reliable product iteration.',
      },
      {
        title: 'Productivity support',
        description: 'Tools for planning, testing, documentation, and keeping delivery structured.',
      },
    ],
  },
];

const toolGroups = [
  {
    label: 'Development',
    items: ['React', 'TypeScript', 'Django', 'ASP.NET Core', 'Vite', 'Tailwind CSS'],
  },
  {
    label: 'Deployment',
    items: ['Vercel', 'Render', 'Netlify', 'Docker', 'GitHub Actions'],
  },
  {
    label: 'AI and ML',
    items: ['Gemini', 'Groq', 'scikit-learn', 'Rasa', 'Python'],
  },
  {
    label: 'Design',
    items: ['Figma', 'Lucide', 'Typography references', 'Color systems'],
  },
];

const Resources = () => {
  const [email, setEmail] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/20 selection:text-white">
      <Seo
        path="/resources"
        title="Resources"
        description="A curated list of tools, learning references, and workflow resources used by Surag M S for AI, full-stack, and product delivery."
        keywords={[...meta.keywords, 'Developer resources', 'AI engineering resources', 'Full stack tools']}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Resources by Surag M S',
          url: `${meta.siteUrl}/resources`,
          description: 'Tools, references, and workflow resources used in AI and full-stack delivery.',
        }}
      />

      <Navigation />

      <PageHero
        eyebrow="Resources"
        title="Tools, references, and workflow inputs that support consistent delivery."
        description="This page collects the kinds of resources I actually rely on while building products: practical references, frontend patterns, deployment tools, and learning inputs that stay useful in real work."
        image="/footer.jpg"
        stats={[
          { label: 'Focus', value: 'Practical' },
          { label: 'Frontend', value: 'React' },
          { label: 'Backend', value: 'Django + .NET' },
          { label: 'AI', value: 'Applied' },
        ]}
        actions={[
          { href: '/projects', label: 'See the output' },
          { href: '/contact', label: 'Ask about my workflow', variant: 'secondary' },
        ]}
        aside={
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
              <Server size={22} />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Why this page exists</p>
            <p className="mt-3 text-sm font-medium leading-7 text-slate-300">
              Strong execution depends on better references, clearer tools, and workflows that reduce friction instead of adding it.
            </p>
          </div>
        }
      />

      <main>
        <section className="bg-slate-950 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-3">
              {resourceSections.map((section) => {
                const Icon = section.icon;

                return (
                  <div key={section.title} className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
                      <Icon size={22} />
                    </div>
                    <h2 className="text-xl font-semibold text-white">{section.title}</h2>
                    <div className="mt-5 space-y-4">
                      {section.items.map((item) => (
                        <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-950/55 p-4">
                          <p className="text-sm font-semibold text-white">{item.title}</p>
                          <p className="mt-2 text-sm font-medium leading-7 text-slate-400">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-slate-900 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Tool Stack</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Platforms and technologies I return to often.
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {toolGroups.map((group) => (
                <div key={group.label} className="rounded-[1.75rem] border border-white/10 bg-slate-950/55 p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">{group.label}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/5 bg-slate-950 py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Want occasional updates on what I am building?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-8 text-slate-400">
              This portfolio does not run a mailing list yet, but you can send a short note and I will keep you in mind when I publish new work.
            </p>
            <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                className="flex-1 rounded-xl border border-white/10 bg-slate-900 px-4 py-3.5 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
              <button
                type="button"
                onClick={() => {
                  const gmailUrl = `https://mail.google.com/mail/?view=cm&to=officialsurag@gmail.com&su=Portfolio%20updates&body=Please%20keep%20me%20updated.%20Email%3A%20${encodeURIComponent(
                    email
                  )}`;
                  window.open(gmailUrl, '_blank');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Send request
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Resources;
