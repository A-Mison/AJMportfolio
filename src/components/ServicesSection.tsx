import { motion } from 'motion/react';
import { Film, Megaphone, Smartphone, Sparkles } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolio';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'smartphone':
      return <Smartphone className="w-5 h-5 text-[#FF5C35]" aria-hidden="true" />;
    case 'film':
      return <Film className="w-5 h-5 text-[#FF5C35]" aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className="w-5 h-5 text-[#FF5C35]" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5 text-[#FF5C35]" aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-24 py-20 lg:py-28 border-t border-[#292929] bg-[#141414]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#FF5C35] mb-3">Services</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-white text-balance">
            What I Bring to the Table.
          </h2>
          <p className="mt-4 text-base text-[#A0A0A0] leading-relaxed">
            Focused post-production services tailored for creators, brands, and storytellers who
            care about retention, pacing, and visual craft.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between p-7 sm:p-8 rounded-2xl bg-[#0B0B0B] border border-[#292929] hover:border-[#FF5C35]/50 transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#141414] border border-[#292929] group-hover:border-[#FF5C35]/40 transition-colors">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-mono-tabular text-sm font-medium text-[#A0A0A0]">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl sm:text-2xl font-semibold text-white">
                  {service.number} — {service.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#A0A0A0] leading-relaxed">
                  {service.summary}
                </p>
              </div>

              <ul className="mt-6 pt-6 border-t border-[#292929] space-y-2">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-[#D4D4D4]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5C35] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
