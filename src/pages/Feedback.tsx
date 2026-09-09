import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import { addFeedback, getFeedbacks } from '../lib/feedbackStore';

const Feedback = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [feedbacks, setFeedbacks] = useState<Array<{ name: string; email: string; message: string; createdAt: string }>>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    getFeedbacks()
      .then((items) => setFeedbacks(items))
      .catch((error) => console.error('Failed to load feedbacks', error));
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    try {
      const saved = await addFeedback({ name, email, message });
      setFeedbacks((current) => [saved, ...current]);
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      console.error('Failed to save feedback', error);
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/20 selection:text-white">
      <Seo
        path="/feedback"
        title="Feedback"
        description="Private feedback page for collaborators and clients of Surag M S."
        noIndex
      />

      <Navigation />

      <PageHero
        eyebrow="Feedback"
        title="Share a note about the experience of working together."
        description="This page is intended for clients, collaborators, and teammates who want to leave a short message about communication, execution, or delivery."
        image="/hero.jpg"
        stats={[
          { label: 'Purpose', value: 'Testimonials' },
          { label: 'Format', value: 'Short note' },
          { label: 'Visibility', value: 'Limited' },
          { label: 'Audience', value: 'Clients' },
        ]}
      />

      <main>
        <section className="bg-slate-950 py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
            <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
                <MessageSquare size={22} />
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-white">Why feedback matters</h2>
              <p className="mt-4 text-sm font-medium leading-7 text-slate-400">
                Good work is not only about shipping features. It is also about clarity, reliability, responsiveness, and the experience of collaboration.
              </p>
              <p className="mt-4 text-sm font-medium leading-7 text-slate-400">
                If you have worked with me, a short note here helps make that part of the portfolio more meaningful.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-white"
              >
                Prefer to send it directly?
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6">
              {submitted ? (
                <div className="rounded-[1.5rem] border border-green-500/20 bg-green-500/10 p-6">
                  <h2 className="text-2xl font-semibold text-white">Thank you</h2>
                  <p className="mt-3 text-sm font-medium leading-7 text-slate-300">
                    Your feedback has been recorded.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="feedback-name" className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Name
                      </label>
                      <input
                        id="feedback-name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        required
                        className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3.5 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="feedback-email" className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Email
                      </label>
                      <input
                        id="feedback-email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                        className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3.5 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="feedback-message" className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Feedback
                    </label>
                    <textarea
                      id="feedback-message"
                      rows={6}
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      required
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3.5 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                  >
                    Submit feedback
                    <ArrowRight size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {feedbacks.length > 0 ? (
          <section className="border-t border-white/5 bg-slate-900 py-16 md:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="mb-10 max-w-2xl space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Recent notes</p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Messages shared by collaborators.
                </h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {feedbacks.map((feedback, index) => (
                  <article key={`${feedback.email}-${index}`} className="rounded-[1.75rem] border border-white/10 bg-slate-950/55 p-6">
                    <p className="text-base font-medium leading-8 text-slate-300">"{feedback.message}"</p>
                    <p className="mt-5 text-sm font-semibold text-white">{feedback.name}</p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                      {new Date(feedback.createdAt).toLocaleDateString()}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>

      <Footer />
    </div>
  );
};

export default Feedback;
