import { motion } from 'motion/react';
import { WHY_WORK_WITH_ME } from '../data/portfolio';

export function WhyWorkSection() {
  return (
    <section
      id="why-work-with-me"
      className="scroll-mt-24 py-20 lg:py-28 border-t border-[#292929] bg-[#0B0B0B]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#FF5C35] mb-3">Why Collaborate</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.12] tracking-tight text-white text-balance">
              Why Work With Me?
            </h2>
            <p className="mt-4 text-base text-[#A0A0A0] leading-relaxed">
              Great editing is invisible when it works—guiding emotion, pacing, and attention
              without distraction.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_WORK_WITH_ME.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`p-6 rounded-2xl bg-[#141414] border border-[#292929] ${
                  idx === WHY_WORK_WITH_ME.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono-tabular text-xs font-medium text-[#FF5C35]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm text-[#A0A0A0] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
