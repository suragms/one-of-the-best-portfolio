import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { ArrowUpRight, Clock3, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { toast } from 'sonner';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { contact, meta } from '../data/site';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append('entry.1651352640', formData.name);
      payload.append('entry.1832784482', formData.email);
      payload.append('entry.1341226451', formData.message);

      await fetch(
        'https://docs.google.com/forms/u/0/d/e/1FAIpQLSfhGluK-KRDl-UEmtFnAXhn2A-mL6tlhwG8OK_2C9qDor5G7Q/formResponse',
        {
          method: 'POST',
          body: payload,
          mode: 'no-cors',
        }
      );

      setFormData({ name: '', email: '', message: '' });
      toast.success('Message sent successfully. I will get back to you soon.');
    } catch (error) {
      console.error('Submission error:', error);
      toast.error('Message could not be sent. Please contact me directly by email.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/20 selection:text-white">
      <Seo
        path="/contact"
        title="Contact"
        description="Contact Surag M S for AI engineering, full-stack product work, SaaS development, or collaboration opportunities."
        keywords={[...meta.keywords, 'Contact AI engineer', 'Hire full stack developer', 'Contact Surag M S']}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Surag M S',
          url: `${meta.siteUrl}/contact`,
          description:
            'Contact page for project enquiries, collaboration, and professional opportunities with Surag M S.',
        }}
      />

      <Navigation />

      <PageHero
        eyebrow="Contact"
        title="Let us talk about the product, system, or role you are hiring for."
        description="If you need someone who can design clearly, build reliably, and communicate well through delivery, this is the right place to start."
        image="/contactcover.jpg"
        stats={[
          { label: 'Response', value: '< 24h' },
          { label: 'Timezone', value: 'IST' },
          { label: 'Work mode', value: 'Remote' },
          { label: 'Focus', value: 'AI + Full Stack' },
        ]}
        actions={[
          { href: contact.whatsapp, label: 'Chat on WhatsApp', external: true },
          { href: `tel:${contact.phone.replace(/\s+/g, '')}`, label: 'Call: +91 9400974150', variant: 'secondary', external: true },
          { href: `mailto:${contact.email}`, label: 'Email directly', variant: 'secondary', external: true },
        ]}
        aside={
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">Availability</p>
            <p className="mt-4 text-2xl font-semibold text-white">Open to discussions</p>
            <p className="mt-3 text-sm font-medium leading-7 text-slate-300">
              Product engineering, AI implementation, SaaS work, and strong team collaborations.
            </p>
          </div>
        }
      />

      <main>
        <section className="bg-slate-950 py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Reach out</p>
              <div className="mt-6 space-y-4">
                {[
                  { icon: WhatsAppIcon, label: 'WhatsApp', value: '+91 9400974150', href: contact.whatsapp },
                  { icon: Phone, label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s+/g, '')}` },
                  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
                  { icon: Linkedin, label: 'LinkedIn', value: 'suragsunil', href: contact.linkedin },
                  { icon: Github, label: 'GitHub', value: 'suragms', href: contact.github },
                  { icon: MapPin, label: 'Location', value: contact.location, href: undefined },
                ].map(({ icon: Icon, label, value, href }) =>
                  href ? (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4 transition hover:border-white/20"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">{label}</p>
                        <p className="mt-1 text-sm font-semibold text-white">{value}</p>
                      </div>
                    </a>
                  ) : (
                    <div key={label} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">{label}</p>
                        <p className="mt-1 text-sm font-semibold text-white">{value}</p>
                      </div>
                    </div>
                  )
                )}
              </div>

              <div className="mt-6 rounded-[1.75rem] border border-white/10 bg-blue-600/10 p-5">
                <div className="flex items-center gap-2 text-blue-300">
                  <Clock3 size={18} />
                  <p className="text-sm font-semibold">Typical response time</p>
                </div>
                <p className="mt-2 text-sm font-medium leading-7 text-slate-300">
                  Usually within one business day for project and collaboration enquiries.
                </p>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6 lg:col-span-7" id="contact-form">
              <div className="mb-8 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Send a message</p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white">Share your project or opportunity.</h2>
                <p className="max-w-2xl text-sm font-medium leading-7 text-slate-400">
                  A short brief is enough. Include what you are building, where you need help, and the stage you are currently in.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3.5 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3.5 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about the product, role, or collaboration opportunity."
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3.5 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                  {isSubmitting ? 'Sending...' : 'Send message'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
