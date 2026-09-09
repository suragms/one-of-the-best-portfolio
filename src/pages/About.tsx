import { useEffect } from 'react';
import { ArrowRight, GraduationCap, MapPin, Rocket, Sparkles, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { certifications } from '../data/certifications';
import { degrees } from '../data/education';
import { experience } from '../data/experience';
import { aboutMyJourney, aboutOpening, aboutTurningPoint, aboutWhatIBuild, aboutBeyondCode, aboutFactCards, learningJourney } from '../data/lifeStory';
import { galleryPhotos } from '../data/photos';
import { contact, executiveSummary, meta, personStructuredData } from '../data/site';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/20 selection:text-white">
      <Seo
        path="/about"
        title="About"
        description="Learn more about Surag M S, his background, education, engineering focus, and the mindset behind his AI and full-stack work."
        keywords={[...meta.keywords, 'About Surag M S', 'AI engineer biography', 'Full stack developer profile']}
        jsonLd={[
          personStructuredData,
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'About Surag M S',
            url: `${meta.siteUrl}/about`,
            description:
              'Background, education, engineering focus, and professional profile of Surag M S.',
          },
        ]}
      />

      <Navigation />

      <PageHero
        eyebrow="About"
        title="A professional profile shaped by discipline, resilience, and practical delivery."
        description="I build software with a strong bias toward useful outcomes: systems that solve real problems, stay understandable, and support the people who use them every day."
        image="/homecover1.jpg"
        stats={[
          { label: 'Current focus', value: 'AI + SaaS' },
          { label: 'Base', value: 'Thrissur, IN' },
          { label: 'Education', value: 'MCA' },
          { label: 'Delivery', value: 'India + Gulf' },
        ]}
        actions={[
          { href: '/projects', label: 'View projects' },
          { href: '/contact', label: 'Start a conversation', variant: 'secondary' },
        ]}
        aside={
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 shadow-2xl shadow-slate-950/30">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src="/my.webp" alt="Surag M S portrait" className="h-full w-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
            </div>
            <div className="space-y-3 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Professional summary</p>
              <p className="text-sm font-medium leading-7 text-slate-300">
                AI Engineer and Full-Stack Developer based in {contact.location}, focused on product execution, architecture clarity, and consistent delivery.
              </p>
            </div>
          </div>
        }
      />

      <main>
        <section className="bg-slate-950 py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              { label: 'Location', value: contact.location, icon: MapPin },
              { label: 'Highest qualification', value: 'MCA with Distinction', icon: GraduationCap },
              { label: 'Current role', value: 'AI Engineer and Full-Stack Developer', icon: Sparkles },
              { label: 'Working style', value: 'Structured, practical, delivery-focused', icon: Rocket },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
                  <Icon size={22} />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">{label}</p>
                <p className="mt-3 text-base font-semibold leading-7 text-white">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-900 py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Overview</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Professional context, not just a timeline.
              </h2>
              <p className="text-base font-medium leading-8 text-slate-400">
                The portfolio is only one part of the story. My approach comes from learning under pressure, building consistently, and choosing delivery over noise.
              </p>
            </div>
            <div className="space-y-4">
              {executiveSummary.map((line) => (
                <div key={line} className="rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-5">
                  <p className="text-sm font-medium leading-7 text-slate-300">{line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Journey</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                The mindset behind the work.
              </h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Starting point</p>
                <div className="mt-4 space-y-4">
                  {aboutOpening.map((paragraph) => (
                    <p key={paragraph} className="text-sm font-medium leading-7 text-slate-300">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Growth</p>
                <div className="mt-4 space-y-4">
                  {[...aboutMyJourney, ...aboutTurningPoint].map((paragraph) => (
                    <p key={paragraph} className="text-sm font-medium leading-7 text-slate-300">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
              <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Today</p>
                <div className="mt-4 space-y-4">
                  {[...aboutWhatIBuild, ...aboutBeyondCode].map((paragraph) => (
                    <p key={paragraph} className="text-sm font-medium leading-7 text-slate-300">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Quick facts</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                At a glance.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {aboutFactCards.map((card) => (
                <div key={card.title} className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-xs font-bold text-blue-300">
                      {card.emoji}
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">{card.title}</p>
                      <p className="text-sm font-semibold text-white">{card.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-900 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Learning philosophy</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                How I approach growth.
              </h2>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {learningJourney.map((step, i) => (
                <div key={step.phase} className="flex items-center gap-4">
                  <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-5 text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">{step.phase}</p>
                    <p className="mt-2 max-w-[200px] text-sm font-medium leading-6 text-slate-300">{step.description}</p>
                  </div>
                  {i < learningJourney.length - 1 && (
                    <ChevronRight className="hidden h-5 w-5 text-slate-600 sm:block" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-900 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Experience and Education</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built through learning and applied delivery.
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-6">
                {experience.slice(0, 3).map((entry) => (
                  <div key={entry.title} className="rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">{entry.period}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{entry.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-400">
                      {entry.company} | {entry.location}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm font-medium leading-7 text-slate-300">
                      {entry.bullets.slice(0, 3).map((bullet) => (
                        <li key={bullet}>- {bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                {degrees.map((degree) => (
                  <div key={degree.degree} className="rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">{degree.period}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{degree.degree}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-400">
                      {degree.institution}
                      {degree.university ? ` | ${degree.university}` : ''}
                    </p>
                    <p className="mt-4 text-sm font-medium leading-7 text-slate-300">{degree.description}</p>
                    <p className="mt-4 text-sm font-semibold text-white">{degree.grade}</p>
                  </div>
                ))}
                <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Recent certifications</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {certifications.slice(0, 4).map((certificate) => (
                      <div key={certificate.credentialId} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-sm font-semibold text-white">{certificate.name}</p>
                        <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                          {certificate.issuer} | {certificate.date}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Beyond software</p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Photography and travel as perspective.
                </h2>
              </div>
              <p className="max-w-2xl text-base font-medium leading-8 text-slate-400">
                Outside engineering, photography helps me pay attention to composition, pacing, and detail. That perspective carries back into design and product work.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {galleryPhotos.slice(0, 6).map((photo) => (
                <div key={photo.url} className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/70">
                  <img src={photo.url} alt={photo.caption} className="h-72 w-full object-cover" loading="lazy" />
                  <div className="p-5">
                    <p className="text-sm font-medium leading-7 text-slate-300">{photo.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/5 bg-slate-900 py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Looking for a builder who combines product thinking with dependable execution?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-8 text-slate-400">
              I am open to AI engineering, full-stack product work, and strong startup collaborations.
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

export default About;
