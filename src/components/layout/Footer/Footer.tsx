import { Code2, Users, MessageSquare, Mail, Heart } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS, NAV_ITEMS } from '../../../constants';

// ============================================================
// Footer Component
// ============================================================

const iconMap: Record<string, React.ReactNode> = {
  github: <Code2 size={18} />,
  linkedin: <Users size={18} />,
  twitter: <MessageSquare size={18} />,
  mail: <Mail size={18} />,
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const el = document.getElementById(href.replace('#', ''));
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 border-t border-white/[0.06]">
      {/* Glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent" />

      <div className="container-max px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="text-xl font-bold font-display mb-2">
              <span className="text-gradient">{PERSONAL_INFO.name.split(' ')[0]}</span>
              <span className="text-white">.</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              {PERSONAL_INFO.subtitle}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-300 mb-3 tracking-wider uppercase">
              Navigation
            </h4>
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="text-slate-500 hover:text-slate-300 text-sm text-left transition-colors w-fit"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social + Contact */}
          <div>
            <h4 className="text-sm font-semibold text-slate-300 mb-3 tracking-wider uppercase">
              Connect
            </h4>
            <div className="flex gap-3 mb-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.platform}
                  className="w-9 h-9 glass-card rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:border-violet-500/40 transition-all duration-200"
                >
                  {iconMap[link.icon]}
                </a>
              ))}
            </div>
            <p className="text-slate-500 text-sm">{PERSONAL_INFO.email}</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-slate-600 text-sm">
            © {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="text-slate-600 text-sm flex items-center gap-1">
            Made with <Heart size={12} className="text-rose-500 fill-rose-500" /> using React + Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
