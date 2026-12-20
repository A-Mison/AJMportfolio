import { motion } from 'motion/react';
import { SOFTWARE_TOOLS } from '../data/portfolio';

export function ToolsSection() {
  return (
    <section
      id="tools"
      className="scroll-mt-24 py-20 lg:py-28 border-t border-[#292929] bg-[#0B0B0B]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#FF5C35] mb-3">Software &amp; Stack</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-white text-balance">
            The Tools Behind Every Frame.
          </h2>
          <p className="mt-4 text-base text-[#A0A0A0] leading-relaxed">
            Industry-standard post-production software and creative tools used to shape pacing,
            sound, motion, and visual clarity across every project.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOFTWARE_TOOLS.map((tool, idx) => (
            <motion.article
              key={tool.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.38, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group p-7 rounded-2xl bg-[#141414] border border-[#292929] hover:border-[#FF5C35]/50 transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  {/* Software emblem badge */}
                  <div
                    className="w-12 h-12 rounded-xl bg-[#0B0B0B] border border-[#292929] flex items-center justify-center font-display text-lg font-bold tracking-tight transition-transform duration-200 group-hover:scale-105"
                    style={{ color: tool.brandColor }}
                    aria-hidden="true"
                  >
                    {tool.id === 'capcut' ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512"
                        className="w-7 h-7"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="m512 138.4V58.5l-96 50.4v-3c0-31.8-22.8-51-55.8-51H55.8C21 54.9 0 74.1 0 106v80.4L134.4 256 0 326.2v80.4C0 437.8 21 457 55.8 457h304.3c33 0 55.8-19.2 55.8-50.4v-4.2l96 51v-81L288.7 256zM211.3 295.6l165.1 86.5H45.6zM375.2 130l-163.9 85.8L45.6 130z" />
                      </svg>
                    ) : (
                      tool.monogram
                    )}
                  </div>
                  <span className="text-xs text-[#A0A0A0]">{tool.role}</span>
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold text-white">
                  {tool.name}
                </h3>

                <p className="mt-2.5 text-sm text-[#A0A0A0] leading-relaxed">
                  {tool.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
