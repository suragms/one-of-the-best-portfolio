import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, Youtube, ExternalLink, Send, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { contact } from '../data/site';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  subject: z.enum(['Job Opportunity', 'Project Collaboration', 'General Enquiry', 'Gulf-UAE Project']),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof schema>;

const SUBJECT_OPTIONS: FormData['subject'][] = [
  'Job Opportunity',
  'Project Collaboration',
  'General Enquiry',
  'Gulf-UAE Project',
];

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ID
  ? `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}`
  : '';

const ContactSection = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { subject: 'General Enquiry' },
  });

  const onSubmit = async (data: FormData) => {
    if (!FORMSPREE_ENDPOINT) {
      toast.success('Message received (demo). Configure VITE_FORMSPREE_ID for Formspree.');
      reset();
      return;
    }
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Send failed');
      toast.success('Message sent! I\'ll get back to you soon.');
      reset();
    } catch {
      toast.error('Failed to send. Please email me directly.');
    }
  };

  const cards = [
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` },
    { icon: Linkedin, label: 'LinkedIn', value: 'suragsunil', href: contact.linkedin },
    { icon: Github, label: 'GitHub', value: 'suragms', href: contact.github },
    { icon: Youtube, label: 'YouTube', value: '@suragdevstudio', href: contact.youtube },
    { icon: ExternalLink, label: 'HexaStack', value: 'hexastacksolutions.com', href: contact.companyUrl },
  ];

  return (
    <section id="contact" className="py-16 md:py-24 bg-portfolio-card/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-portfolio-primary mb-3">Contact</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Get in <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">touch</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-4"
          >
            {cards.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 p-4 rounded-xl bg-portfolio-dark border border-white/10 hover:border-portfolio-primary/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-portfolio-primary/20 flex items-center justify-center text-portfolio-primary">
                  <Icon size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</div>
                  <div className="text-white font-medium group-hover:text-portfolio-primary transition-colors">{value}</div>
                </div>
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 p-6 rounded-2xl bg-portfolio-dark border border-white/10">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1">Name</label>
                <input
                  {...register('name')}
                  className="w-full px-4 py-3 rounded-xl bg-portfolio-card border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-portfolio-primary"
                  placeholder="Your name"
                />
                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1">Email</label>
                <input
                  type="email"
                  {...register('email')}
                  className="w-full px-4 py-3 rounded-xl bg-portfolio-card border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-portfolio-primary"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1">Subject</label>
                <select
                  {...register('subject')}
                  className="w-full px-4 py-3 rounded-xl bg-portfolio-card border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-portfolio-primary"
                >
                  {SUBJECT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1">Message</label>
                <textarea
                  {...register('message')}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-portfolio-card border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-portfolio-primary resize-none"
                  placeholder="Your message..."
                />
                {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-6 py-3 bg-portfolio-primary text-white rounded-xl font-bold hover:opacity-90 transition-all disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                Send message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
