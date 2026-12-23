import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EXPERIENCE, Lang, UI_COPY } from '../data/portfolio';

export function ExperienceTimeline({ lang }: { lang: Lang }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const copy = UI_COPY.experience;

  return (
    <section id="experience" className="px-4 py-12 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 sm:gap-12 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#354E6E] dark:text-[#8FA9C7]">
            {copy.eyebrow[lang]}
          </span>
          <h2 className="mt-2.5 text-center font-display text-3xl font-bold tracking-tight text-[#101826] sm:text-4xl lg:text-left dark:text-white">
            {copy.title[lang]}
          </h2>
          <p className="mt-3 max-w-sm text-justify text-sm leading-relaxed text-[#5A626D] sm:text-left dark:text-[#9FA6B0]">
            {copy.subtitle[lang]}
          </p>
        </div>

        <div ref={containerRef} className="relative pl-5 sm:pl-9">
          <div className="absolute bottom-2 left-[5px] top-6 w-[2px] bg-[#D1D6DD] sm:left-[7px] sm:top-2 dark:bg-[#222A3C]" />
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: 'top' }}
            className="absolute bottom-2 left-[5px] top-6 w-[2px] bg-gradient-to-b from-[#101826] via-[#354E6E] to-[#7B8288] sm:left-[7px] sm:top-2 dark:from-[#F2F4F7] dark:via-[#8FA9C7] dark:to-[#354E6E]"
          />

          <div className="space-y-4 sm:space-y-6">
            {EXPERIENCE.map((item, idx) => (
              <div key={item.id} className="relative">
                {/* Mobile-only dot outside .bento-card so overflow:hidden never clips it */}
                <span className="absolute -left-[20px] top-6 z-10 h-2.5 w-2.5 rounded-full border-2 border-[#101826] bg-[#F1F3F6] sm:hidden dark:border-[#93B0D1] dark:bg-[#0B1018]" />
                <motion.div
                  initial={{ opacity: 0.01, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className="bento-card relative p-4 sm:p-6"
                >
                  <span className="absolute -left-[27px] top-7 h-3 w-3 rounded-full border-2 border-[#101826] bg-[#F1F3F6] shadow-[0_0_0_3px_rgba(53,78,110,0.14)] sm:-left-[35px] dark:border-[#93B0D1] dark:bg-[#0B1018] dark:shadow-[0_0_10px_rgba(123,151,184,0.4)]" />

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-[#101826] sm:text-lg dark:text-white">
                        {item.role[lang]}
                      </h3>
                      <div className="mt-0.5 text-xs font-semibold text-[#354E6E] dark:text-[#8FA9C7]">
                        {item.company} <span className="text-[#B7BBC4] dark:text-[#354E6E]">·</span>{' '}
                        <span className="font-medium text-[#7B8288] dark:text-[#86898E]">{item.location[lang]}</span>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:flex-nowrap sm:items-end sm:gap-1">
                      <span className="whitespace-nowrap font-mono text-[11px] font-semibold text-[#101826] dark:text-[#C5D3E3]">
                        {item.period[lang]}
                      </span>
                      <span className="rounded-full border border-[#DCE1E8] bg-[#F1F3F6] px-2 py-0.5 font-mono text-[10px] font-medium text-[#2E3745] dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#B7BBC4]">
                        {item.type[lang]}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5">
                    {item.bullets[lang].map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-[#2E3745] sm:text-[13px] dark:text-[#C5CAD3]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#354E6E] dark:bg-[#8FA9C7]" />
                        <span className="text-justify sm:text-left">{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#DCE1E8] bg-[#F7F8FA] px-2 py-0.5 font-mono text-[10px] font-medium text-[#5A626D] dark:border-[#2E3745] dark:bg-[#0D131E] dark:text-[#9FA6B0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
