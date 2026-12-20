import { useState } from 'react';
import { motion } from 'motion/react';
import { User } from 'lucide-react';
import { ABOUT_STRENGTHS, SITE_CONFIG } from '../data/portfolio';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="scroll-mt-24 py-20 lg:py-28 border-t border-[#292929] bg-[#0B0B0B]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[380px] lg:min-h-[520px] rounded-2xl overflow-hidden border border-[#292929] bg-[#141414]">
              {!imageError ? (
                <img
                  src={SITE_CONFIG.studioImage}
                  alt="Allen Mison dark post-production editing workstation"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-b from-[#141414] to-[#0B0B0B] text-center">
                  <User className="w-10 h-10 text-[#FF5C35] mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">Allen Mison</p>
                  <p className="text-sm text-[#A0A0A0] mt-1">Video Editor &amp; Visual Storyteller</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-display text-base font-semibold text-white">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="text-xs text-[#A0A0A0] mt-0.5">
                  {SITE_CONFIG.roleTitle}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio & Four Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-medium text-[#FF5C35] mb-3">About Me</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-white text-balance">
                More Than Just Editing. It&apos;s About Telling Stories.
              </h2>

              <div className="mt-6 space-y-4 text-base text-[#A0A0A0] leading-relaxed">
                <p>
                  I&apos;m Allen Mison, a video editor passionate about transforming raw footage
                  into engaging visual experiences.
                </p>
                <p>
                  I specialize in creating short-form social media content and polished long-form
                  videos for digital platforms, brands, and creators.
                </p>
                <p>
                  My approach combines storytelling, creative editing, sound design, and visual
                  enhancement to deliver content that connects with its intended audience.
                </p>
                <p>
                  Whether it&apos;s a fast-paced social media reel, a documentary, or a detailed
                  YouTube video, I focus on making every second count.
                </p>
              </div>
            </div>

            {/* Four Key Strengths */}
            <div className="mt-10 pt-8 border-t border-[#292929]">
              <p className="text-xs font-medium text-[#A0A0A0] mb-5">Core Editing Philosophy</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {ABOUT_STRENGTHS.map((strength) => (
                  <div
                    key={strength.number}
                    className="p-5 rounded-xl bg-[#141414] border border-[#292929]"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono-tabular text-xs font-medium text-[#FF5C35]">
                        {strength.number}.
                      </span>
                      <h3 className="font-display text-base font-semibold text-white">
                        {strength.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm text-[#A0A0A0] leading-relaxed">
                      {strength.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
