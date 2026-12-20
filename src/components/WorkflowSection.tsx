import { motion } from 'motion/react';
import { WORKFLOW_STEPS } from '../data/portfolio';

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="scroll-mt-24 py-20 lg:py-28 border-t border-[#292929] bg-[#141414]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#FF5C35] mb-3">Editing Workflow</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-white text-balance">
            From Raw Footage to Final Cut.
          </h2>
          <p className="mt-4 text-base text-[#A0A0A0] leading-relaxed">
            A repeatable five-stage post-production process designed for clarity, creative rigor,
            and dependable delivery.
          </p>
        </div>

        {/* 5-step horizontal timeline on desktop, vertical timeline on mobile */}
        <div className="mt-14 relative">
          {/* Desktop horizontal connecting track */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-[#292929]"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6">
            {WORKFLOW_STEPS.map((step, idx) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex lg:flex-col items-start gap-5 lg:gap-6"
              >
                {/* Mobile vertical connecting stem between step nodes */}
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="lg:hidden absolute left-6 top-12 -bottom-8 w-px bg-[#292929]"
                  />
                )}

                <div className="relative z-10 w-12 h-12 rounded-full bg-[#0B0B0B] border border-[#292929] flex items-center justify-center shrink-0">
                  <span className="font-mono-tabular text-sm font-semibold text-[#FF5C35]">
                    {step.number}
                  </span>
                </div>

                <div className="pt-1 lg:pt-0">
                  <h3 className="font-display text-lg font-semibold text-white leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#A0A0A0] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
