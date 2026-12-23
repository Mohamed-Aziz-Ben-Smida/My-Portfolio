import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lang, ProjectCategory, ProjectItem, PROJECTS, UI_COPY } from '../data/portfolio';
import { ProjectVisual } from './VisualArtwork';

const onSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

export function ProjectShowcase({
  lang,
  onSelect,
}: {
  lang: Lang;
  onSelect: (project: ProjectItem) => void;
}) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const copy = UI_COPY.work;

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category.includes(filter));

  return (
    <section id="work" className="px-4 pb-12 pt-8 sm:px-6 sm:pb-20 lg:pb-24 lg:pt-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0.01, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#354E6E] dark:text-[#8FA9C7]">
              {copy.eyebrow[lang]}
            </span>
            <h2 className="mt-2.5 text-balance text-center font-display text-3xl font-bold tracking-tight text-[#101826] sm:text-4xl md:text-left dark:text-white">
              {copy.title[lang]}
            </h2>
            <p className="mt-2.5 max-w-xl text-justify text-sm leading-relaxed text-[#5A626D] sm:text-left dark:text-[#9FA6B0]">
              {copy.subtitle[lang]}
            </p>
          </motion.div>

          <div className="grid shrink-0 grid-cols-2 gap-1.5 rounded-2xl border border-[#DCE1E8] bg-white/95 p-1.5 shadow-sm sm:flex sm:flex-nowrap sm:items-center dark:border-[#2E3745] dark:bg-[#0D131E]">
            {copy.filters.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative min-h-[38px] rounded-xl px-3.5 py-2 text-center text-xs font-semibold transition-colors sm:min-h-0 sm:whitespace-nowrap ${
                    active
                      ? 'text-white dark:text-[#101826]'
                      : 'text-[#5A626D] hover:text-[#101826] dark:text-[#9FA6B0] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      className="absolute inset-0 rounded-xl bg-[#101826] dark:bg-[#F2F4F7]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0.01, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onMouseMove={onSpotlightMove}
                onClick={() => onSelect(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(project);
                  }
                }}
                className="bento-card group flex cursor-pointer flex-col p-4 text-left focus:outline-none focus:ring-2 focus:ring-[#354E6E]/50"
              >
                <ProjectVisual project={project} lang={lang} />

                <div className="mt-4 flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2 font-mono text-[10px] text-[#7B8288] sm:items-center dark:text-[#86898E]">
                    <span className="leading-snug sm:truncate">{project.context[lang]}</span>
                    <span className="shrink-0 rounded-md border border-[#DCE1E8] bg-[#F1F3F6] px-1.5 py-0.5 text-[#2E3745] dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#B7BBC4]">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-[#101826] transition group-hover:text-[#354E6E] dark:text-white dark:group-hover:text-[#93B0D1]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#354E6E] dark:text-[#8FA9C7]">
                    {project.subtitle[lang]}
                  </p>
                  <p className="mt-2.5 line-clamp-3 text-justify text-xs leading-relaxed text-[#5A626D] sm:text-left dark:text-[#9FA6B0]">
                    {project.summary[lang]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#DCE1E8] bg-[#F1F3F6] px-2 py-0.5 font-mono text-[10px] font-medium text-[#222A3C] dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#C5CAD3]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="rounded-lg border border-[#DCE1E8] bg-[#F8F9FB] px-2 py-0.5 font-mono text-[10px] text-[#7B8288] dark:border-[#2E3745] dark:bg-[#0D131E]">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-[#DCE1E8] pt-3.5 text-xs dark:border-[#2E3745]">
                    {project.metricValue ? (
                      <span className="font-mono text-[11px] font-semibold text-[#222A3C] dark:text-[#B7BBC4]">
                        {project.metricValue}
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#101826] transition group-hover:text-[#354E6E] dark:text-[#E2E7EE] dark:group-hover:text-[#93B0D1]">
                      {copy.viewCase[lang]}
                      <i className="fa-solid fa-arrow-up-right-from-square text-[10px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
