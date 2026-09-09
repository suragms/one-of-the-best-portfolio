import { Github, Linkedin, Mail, Phone, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppIcon from './WhatsAppIcon';
import { contact, navItems } from '../data/site';

const socialLinks = [
  { label: 'LinkedIn', href: contact.linkedin, icon: Linkedin },
  { label: 'GitHub', href: contact.github, icon: Github },
  { label: 'YouTube', href: contact.youtube, icon: Youtube },
  { label: 'WhatsApp', href: contact.whatsapp, icon: WhatsAppIcon },
  { label: 'Email', href: `mailto:${contact.email}`, icon: Mail },
  { label: 'Phone', href: `tel:${contact.phone.replace(/\s+/g, '')}`, icon: Phone },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/50 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-12 pb-28 md:pb-12 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="flex flex-col items-center gap-3 md:items-start">
            <Link to="/" className="flex items-center gap-2" aria-label="Surag M S — Home">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
                <span className="font-display text-xs font-bold text-white">S</span>
              </div>
              <span className="font-display text-sm font-bold text-white">
                Surag<span className="text-blue-400">.</span>
              </span>
            </Link>
            <p className="text-center text-xs text-slate-500 md:text-left">
              Applied AI Engineer &bull; Software Engineer
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href + (item.anchor ?? '')}>
                  <Link
                    to={item.href}
                    className="text-xs text-slate-500 transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="flex items-center gap-2">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 text-slate-500 transition-all hover:border-slate-600 hover:text-white"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-800/40 pt-6 text-[11px] text-slate-600 sm:flex-row">
          <p>&copy; {year} Surag M S. All rights reserved.</p>
          <p>Built with React + Vite + Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
