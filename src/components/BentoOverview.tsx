import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lang, UI_COPY } from '../data/portfolio';

const onSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

const accentMap: Record<string, string> = {
  amber: 'border-[#222A3C]/15 bg-[#E6EBF1] text-[#101826] dark:border-[#7B97B8]/30 dark:bg-[#222A3C] dark:text-[#E2E7EE]',
  cyan: 'border-[#354E6E]/20 bg-[#DCE5EE] text-[#222A3C] dark:border-[#7B97B8]/35 dark:bg-[#1F2D42] dark:text-[#93B0D1]',
  emerald: 'border-[#2E3745]/20 bg-[#E8ECEF] text-[#2E3745] dark:border-[#86898E]/30 dark:bg-[#1C2432] dark:text-[#B7BBC4]',
};

export function BentoOverview({ lang }: { lang: Lang }) {
  const [letterOpen, setLetterOpen] = useState(false);
  const copy = UI_COPY.bento;

  useEffect(() => {
    if (!letterOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLetterOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [letterOpen]);

  return (
    <section id="overview" className="px-4 pb-6 pt-12 sm:px-6 sm:pb-8 sm:pt-16 lg:pb-10 lg:pt-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0.01, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#354E6E] dark:text-[#8FA9C7]">
            {copy.eyebrow[lang]}
          </span>
          <h2 className="mx-auto mt-2.5 max-w-3xl text-center font-display text-3xl font-bold tracking-tight text-[#101826] sm:mx-0 sm:text-left sm:text-4xl dark:text-white">
            {copy.title[lang]}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          <motion.div
            onMouseMove={onSpotlightMove}
            initial={{ opacity: 0.01, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
            className="bento-card flex flex-col justify-center p-5 md:col-span-7"
          >
            <div className="mb-3.5 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#101826] dark:text-white">
                {copy.pillarTitle[lang]}
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#7B8288]">
                01 / STACK
              </span>
            </div>
            <div className="grid items-stretch gap-3 sm:grid-cols-3">
              {copy.pillars.map((pillar) => (
                <div
                  key={pillar.label.en}
                  className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#DCE1E8] bg-[#F7F8FA] px-3 py-3.5 text-center transition hover:border-[#B7BBC4] dark:border-[#2E3745] dark:bg-[#0D131E] dark:hover:border-[#354E6E]"
                >
                  <div className={`mb-2 inline-flex h-8 w-8 items-center justify-center rounded-xl border ${accentMap[pillar.accent]}`}>
                    <i className={`${pillar.icon} text-xs`} />
                  </div>
                  <div className="font-display text-[13px] font-semibold text-[#101826] dark:text-[#F2F4F7]">
                    {pillar.label[lang]}
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#5A626D] dark:text-[#9FA6B0]">
                    {pillar.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            onMouseMove={onSpotlightMove}
            initial={{ opacity: 0.01, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="bento-card flex flex-col justify-between p-6 md:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#354E6E] dark:text-[#8FA9C7]">
                <i className="fa-solid fa-award" />
                {copy.endorsementTag[lang]}
              </span>
              <blockquote className="mt-3 text-justify text-sm leading-relaxed text-[#222A3C] sm:text-left dark:text-[#E2E7EE]">
                {copy.endorsementQuote[lang]}
              </blockquote>

              <div className="mt-6 border-t border-[#DCE1E8] pt-5 dark:border-[#2E3745]">
                {/* Mobile layout: group Name + Title cleanly, then stack both buttons side-by-side */}
                <div className="sm:hidden">
                  <div className="font-display text-sm font-semibold text-[#101826] dark:text-white">
                    {copy.endorsementAuthor}
                  </div>
                  <div className="mt-1 font-mono text-[11px] leading-relaxed text-[#5A626D] dark:text-[#86898E]">
                    {copy.endorsementRole[lang]}
                  </div>
                  <div className="mt-3.5 grid grid-cols-2 gap-2">
                    <a
                      href={copy.endorsementLinkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Verify endorsement with Nada Aziz on LinkedIn"
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#0A66C2]/30 bg-[#0A66C2]/8 px-2.5 py-1.5 text-[11px] font-semibold text-[#0A66C2] transition dark:border-[#7B97B8]/40 dark:bg-[#162235] dark:text-[#93B8E8]"
                    >
                      <i className="fa-brands fa-linkedin text-xs" />
                      <span>LinkedIn</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setLetterOpen(true)}
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#DCE1E8] bg-[#F7F8FA] px-2.5 py-1.5 font-mono text-[10.5px] font-semibold text-[#101826] transition dark:border-[#2E3745] dark:bg-[#0D131E] dark:text-[#E2E7EE]"
                    >
                      <i className="fa-regular fa-file-lines text-[10px] text-[#354E6E] dark:text-[#8FA9C7]" />
                      <span>{lang === 'en' ? 'Signed Letter' : 'Voir la lettre'}</span>
                    </button>
                  </div>
                </div>

                {/* Desktop layout (>= 640px) kept untouched */}
                <div className="hidden sm:block">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-display text-sm font-semibold text-[#101826] dark:text-white">
                      {copy.endorsementAuthor}
                    </div>
                    <a
                      href={copy.endorsementLinkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Verify endorsement with Nada Aziz on LinkedIn"
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#0A66C2]/30 bg-[#0A66C2]/8 px-2.5 py-1.5 text-[11px] font-semibold text-[#0A66C2] transition hover:border-[#0A66C2]/60 hover:bg-[#0A66C2] hover:text-white dark:border-[#7B97B8]/40 dark:bg-[#162235] dark:text-[#93B8E8] dark:hover:bg-[#0A66C2] dark:hover:text-white"
                    >
                      <i className="fa-brands fa-linkedin text-xs" />
                      <span>{lang === 'en' ? 'Contact on LinkedIn' : 'Contacter sur LinkedIn'}</span>
                    </a>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] leading-relaxed text-[#5A626D] dark:text-[#86898E]">
                      {copy.endorsementRole[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLetterOpen(true)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#DCE1E8] bg-[#F7F8FA] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#101826] transition hover:border-[#354E6E] hover:bg-[#E6EBF1] dark:border-[#2E3745] dark:bg-[#0D131E] dark:text-[#E2E7EE] dark:hover:border-[#7B97B8]"
                    >
                      <i className="fa-regular fa-file-lines text-[10px] text-[#354E6E] dark:text-[#8FA9C7]" />
                      <span>{lang === 'en' ? 'View Signed Letter' : 'Voir la lettre'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {letterOpen && (
          <motion.div
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'en' ? 'Signed recommendation letter' : 'Lettre de recommandation signée'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLetterOpen(false)}
            onWheel={(e) => e.stopPropagation()}
            className="fixed inset-0 z-[85] flex flex-col items-center justify-center bg-[#0B1018]/85 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-md sm:p-4"
          >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#DCE1E8] bg-white shadow-2xl sm:max-h-[92vh] dark:border-[#2E3745] dark:bg-[#0D131E]"
            >
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#DCE1E8] bg-[#F7F8FA] px-4 py-3 dark:border-[#2E3745] dark:bg-[#121926]">
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#354E6E] dark:text-[#8FA9C7]">
                    {lang === 'en' ? 'Digital Power Consulting · Official Document' : 'Digital Power Consulting · Document Officiel'}
                  </div>
                  <div className="font-display text-sm font-semibold text-[#101826] dark:text-white">
                    {lang === 'en' ? 'Signed Recommendation Letter (Nada Aziz)' : 'Lettre de recommandation signée (Nada Aziz)'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLetterOpen(false)}
                  aria-label={lang === 'en' ? 'Close letter' : 'Fermer la lettre'}
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#DCE1E8] bg-white text-[#222A3C] transition hover:border-[#354E6E] dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#C5CAD3]"
                >
                  <i className="fa-solid fa-xmark text-xs" />
                </button>
              </div>
              <div
                data-lenis-prevent
                onWheel={(e) => e.stopPropagation()}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#F1F3F6] p-3 dark:bg-[#090E17]"
              >
                <img
                  src="/assets/recommendation-letter-dpc.webp"
                  alt={lang === 'en' ? 'Signed recommendation letter from Nada Aziz, Digital Power Consulting' : 'Lettre de recommandation signée par Nada Aziz, Digital Power Consulting'}
                  className="mx-auto w-full rounded-lg border border-[#DCE1E8] bg-white shadow-sm"
                />
              </div>
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#DCE1E8] bg-[#F7F8FA] px-4 py-2.5 text-[11px] text-[#5A626D] dark:border-[#2E3745] dark:bg-[#121926] dark:text-[#9FA6B0]">
                <span>
                  {lang === 'en'
                    ? 'Email redacted publicly. Unredacted PDF available on request.'
                    : 'E-mail masqué publiquement. PDF original disponible sur demande.'}
                </span>
                <a
                  href={copy.endorsementLinkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#0A66C2] hover:underline dark:text-[#93B8E8]"
                >
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
