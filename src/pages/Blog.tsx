import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';

const draftPosts = [
  {
    title: 'Designing ATS resume workflows with AI provider fallback',
    description: 'A behind-the-scenes look at how product decisions and AI orchestration shaped HexaCV.',
  },
  {
    title: 'Lessons from multi-tenant billing software for real operations',
    description: 'What changes when a billing system has to support real teams instead of demo data.',
  },
  {
    title: 'Turning academic ML work into usable product flows',
    description: 'How evaluation, interface design, and backend integration matter just as much as model choice.',
  },
];

const Blog = () => (
  <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/20 selection:text-white">
    <Seo
      path="/blog"
      title="Blog"
      description="Planned writing topics and future technical articles by Surag M S."
      noIndex
    />

    <Navigation />

    <PageHero
      eyebrow="Blog"
      title="Technical writing is planned, but not published yet."
      description="This section is being prepared for future articles on AI product design, full-stack delivery, SaaS architecture, and lessons from client work."
      image="/homecover.jpg"
      stats={[
        { label: 'Status', value: 'Drafting' },
        { label: 'Topics', value: 'AI + SaaS' },
        { label: 'Audience', value: 'Builders' },
        { label: 'Format', value: 'Long-form' },
      ]}
      actions={[
        { href: '/projects', label: 'Browse projects' },
        { href: '/contact', label: 'Suggest a topic', variant: 'secondary' },
      ]}
    />

    <main>
      <section className="bg-slate-950 py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {draftPosts.map((post) => (
              <article key={post.title} className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Draft topic</p>
                <h2 className="mt-4 text-xl font-semibold text-white">{post.title}</h2>
                <p className="mt-3 text-sm font-medium leading-7 text-slate-400">{post.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Back to home
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default Blog;
