import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-20 lg:py-28 border-t border-[#292929] bg-[#141414]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Heading & CTA */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#FF5C35] mb-3">Contact</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-white text-balance">
              Have a Project in Mind?
            </h2>
            <p className="mt-4 text-base text-[#A0A0A0] leading-relaxed max-w-xl">
              Let&apos;s turn your ideas into videos worth watching. Whether you need engaging
              short-form content or polished long-form storytelling, reach out directly by email
              or connect through social media.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#FF5C35] hover:bg-[#FF714E] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email Allen Directly</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-[#0B0B0B] border border-[#292929] hover:border-[#FF5C35] text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-[#FF5C35]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#A0A0A0]" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Direct Contact Details & Social Channels */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#0B0B0B] border border-[#292929] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#292929]">
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  {SITE_CONFIG.contact.name}
                </p>
                <p className="text-sm text-[#A0A0A0]">{SITE_CONFIG.roleTitle}</p>
              </div>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="text-sm font-medium text-[#FF5C35] hover:text-[#FF714E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35] rounded-sm"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </div>

            <div>
              <p className="text-xs text-[#A0A0A0] mb-3">Social Channels</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SITE_CONFIG.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between p-3.5 rounded-xl bg-[#141414] border border-[#292929] hover:border-[#FF5C35]/60 text-sm text-[#D4D4D4] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#737373] group-hover:text-[#FF5C35] transition-colors"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
