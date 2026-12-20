import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, User } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-2rem)] pt-28 pb-16 lg:pt-32 lg:pb-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle restrained atmospheric radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,92,53,0.09),transparent_55%)]"
      />

      <div className="relative max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 sm:gap-8 lg:gap-12 items-center">
          {/* Left Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="sm:col-span-7 flex flex-col justify-center min-w-0"
          >
            <p className="text-sm font-medium text-[#FF5C35] tracking-wide mb-4">
              {SITE_CONFIG.availabilityText}
            </p>

            <h1 className="font-display text-[clamp(2rem,4.2vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-white text-balance">
              I Make Videos That{' '}
              <span className="text-[#FF5C35]">Make People Watch.</span>
            </h1>

            <p className="mt-5 text-sm font-medium text-[#A0A0A0]">
              {SITE_CONFIG.brandName}{' '}
              <span aria-hidden="true" className="mx-1.5 text-[#525252]">
                ·
              </span>{' '}
              {SITE_CONFIG.roleTitle}
            </p>

            <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#A0A0A0] leading-relaxed max-w-xl">
              I&apos;m Allen Mison, a video editor passionate about transforming raw footage into
              compelling visual stories. From engaging short-form content to cinematic long-form
              videos, I create content that captures attention and makes every second count.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold text-white bg-[#FF5C35] hover:bg-[#FF714E] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold text-white bg-[#141414] hover:bg-[#1E1E1E] border border-[#292929] hover:border-[#404040] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35]"
              >
                Let&apos;s Work Together
              </button>
            </div>
          </motion.div>

          {/* Right Profile Image in strict 9:16 Aspect Ratio */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="sm:col-span-5 flex justify-center sm:justify-end"
          >
            <div className="relative w-full max-w-[280px] md:max-w-[310px] lg:max-w-[340px] aspect-[9/16] rounded-2xl overflow-hidden border border-[#292929] bg-[#141414]">
              {!imageError ? (
                <img
                  src={SITE_CONFIG.profileImage}
                  alt="Allen Mison — Video Editor and Visual Storyteller"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-b from-[#141414] to-[#0B0B0B] text-center">
                  <User className="w-10 h-10 text-[#FF5C35] mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="text-sm text-[#A0A0A0] mt-1">{SITE_CONFIG.roleTitle}</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-base font-semibold text-white">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="text-xs text-[#A0A0A0] mt-0.5">{SITE_CONFIG.roleTitle}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width Editorial Discipline Strip + Scroll Indicator below hero split */}
        <div className="mt-14 lg:mt-16 pt-8 border-t border-[#292929] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#A0A0A0]">
            <span>Short-Form Reels</span>
            <span aria-hidden="true" className="text-[#525252]">
              ·
            </span>
            <span>Long-Form Videos</span>
            <span aria-hidden="true" className="text-[#525252]">
              ·
            </span>
            <span>YouTube Storytelling</span>
            <span aria-hidden="true" className="text-[#525252]">
              ·
            </span>
            <span>Motion Graphics</span>
          </div>

          <a
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('portfolio');
            }}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#A0A0A0] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C35] rounded-sm"
          >
            <span>Scroll to selected works</span>
            <ArrowDown className="w-4 h-4 text-[#FF5C35]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
