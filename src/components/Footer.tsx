import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0B0B] border-t border-[#292929]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#292929]">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold tracking-tight text-white">
              {SITE_CONFIG.brandName.toUpperCase()}
            </p>
            <p className="text-xs font-medium text-[#FF5C35] mt-1">
              {SITE_CONFIG.roleTitle.toUpperCase()}.
            </p>
            <p className="mt-4 text-sm text-[#A0A0A0] max-w-sm leading-relaxed">
              &ldquo;Turning raw footage into stories worth watching.&rdquo;
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium text-[#A0A0A0] mb-4">Navigation</p>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-sm text-[#D4D4D4] hover:text-[#FF5C35] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35] rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:col-span-4">
            <p className="text-xs font-medium text-[#A0A0A0] mb-4">Connect</p>
            <ul className="grid grid-cols-2 gap-3">
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#D4D4D4] hover:text-[#FF5C35] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35] rounded-sm"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#737373]">
            &copy; 2026 Allen Mison. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#141414] border border-[#292929] hover:border-[#FF5C35] text-xs font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35]"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#FF5C35]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
