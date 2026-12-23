import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ASSOCIATIONS,
  DATACAMP_POWERBI_COURSES,
  EDUCATION,
  Lang,
  PROFILE,
  UI_COPY,
} from '../data/portfolio';

export function CredentialsBento({ lang }: { lang: Lang }) {
  const [showAllDatacamp, setShowAllDatacamp] = useState(false);
  const copy = UI_COPY.credentials;

  return (
    <section id="credentials" className="px-4 py-12 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0.01, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center sm:text-left"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#354E6E] dark:text-[#8FA9C7]">
            {copy.eyebrow[lang]}
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#101826] sm:text-4xl dark:text-white">
            {copy.title[lang]}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="bento-card p-6">
              <div className="mb-4 flex items-center gap-2 font-display text-base font-semibold text-[#101826] dark:text-white">
                <i className="fa-solid fa-graduation-cap text-[#354E6E] dark:text-[#8FA9C7]" />
                {copy.educationTitle[lang]}
              </div>
              <div className="space-y-4">
                {EDUCATION.map((ed) => (
                  <div key={ed.period} className="rounded-xl border border-[#DCE1E8] bg-[#F7F8FA] p-4 dark:border-[#2E3745] dark:bg-[#0D131E]">
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-display text-sm font-semibold text-[#101826] dark:text-white">
                        {ed.degree[lang]}
                      </div>
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-[#354E6E] dark:text-[#93B0D1]">
                        {ed.period}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-[#5A626D] dark:text-[#9FA6B0]">{ed.school}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bento-card p-6">
              <div className="mb-4 flex items-center gap-2 font-display text-base font-semibold text-[#101826] dark:text-white">
                <i className="fa-solid fa-users text-[#354E6E] dark:text-[#8FA9C7]" />
                {copy.leadershipTitle[lang]}
              </div>
              <div className="space-y-3">
                {ASSOCIATIONS.map((a) => (
                  <div
                    key={a.name}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#DCE1E8] bg-[#F7F8FA] p-3.5 dark:border-[#2E3745] dark:bg-[#0D131E]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#354E6E]/20 bg-[#E6EBF1] text-[#222A3C] dark:border-[#7B97B8]/30 dark:bg-[#222A3C] dark:text-[#C5D3E3]">
                        <i className={`${a.icon} text-xs`} />
                      </span>
                      <div>
                        <div className="font-display text-sm font-semibold text-[#101826] dark:text-white">{a.name}</div>
                        <div className="text-xs text-[#5A626D] dark:text-[#9FA6B0]">{a.role[lang]}</div>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] font-medium text-[#2E3745] dark:text-[#B7BBC4]">{a.period}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bento-card p-6 lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 font-display text-base font-semibold text-[#101826] dark:text-white">
              <i className="fa-solid fa-certificate text-[#354E6E] dark:text-[#8FA9C7]" />
              {copy.certsTitle[lang]}
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-[#354E6E]/25 bg-[#EDF1F6] p-4 dark:border-[#7B97B8]/30 dark:bg-[#131C2B]">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold text-[#101826] dark:text-white">
                      {lang === 'en'
                        ? 'DataCamp: Power BI Track (12 Completed Courses · 37 hrs)'
                        : 'DataCamp : Parcours Power BI (12 cours complétés · 37 h)'}
                    </div>
                    <p className="mt-1 text-xs text-[#5A626D] dark:text-[#9FA6B0]">
                      DAX · Data Modeling · Data Prep &amp; Transformation · Visualization · Customer Churn &amp; HR Analytics Case Studies
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#354E6E]/25 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#101826] dark:border-[#7B97B8]/35 dark:bg-[#222A3C] dark:text-[#E2E7EE]">
                    2026
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllDatacamp((v) => !v)}
                  className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#222A3C] transition hover:text-[#354E6E] dark:text-[#93B0D1] dark:hover:text-white"
                >
                  <i className={`fa-solid fa-chevron-${showAllDatacamp ? 'up' : 'down'} text-[10px]`} />
                  {showAllDatacamp ? copy.collapseDatacamp[lang] : copy.expandDatacamp[lang]}
                </button>

                <AnimatePresence>
                  {showAllDatacamp && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 grid gap-1.5 border-t border-[#CBD3DC] pt-3 sm:grid-cols-2 dark:border-[#2E3745]">
                        {DATACAMP_POWERBI_COURSES.map((c) => (
                          <div
                            key={c.id}
                            className="flex items-start justify-between gap-2 rounded-lg border border-[#DCE1E8] bg-white px-2.5 py-1.5 dark:border-[#2E3745] dark:bg-[#0B1018]"
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] font-medium leading-snug text-[#101826] dark:text-[#E2E7EE]">
                                {c.title}
                              </div>
                              <div className="font-mono text-[9.5px] text-[#7B8288]">
                                {c.id} · {c.date}
                              </div>
                            </div>
                            <span className="shrink-0 font-mono text-[10px] font-semibold text-[#354E6E] dark:text-[#93B0D1]">
                              {c.hours}h
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE1E8] bg-[#F7F8FA] p-4 dark:border-[#2E3745] dark:bg-[#0D131E]">
                <div>
                  <div className="font-display text-sm font-semibold text-[#101826] dark:text-white">
                    Google Cloud: Introduction to Generative AI
                  </div>
                  <div className="mt-0.5 text-xs text-[#5A626D] dark:text-[#9FA6B0]">
                    {lang === 'en' ? 'Completion Badge · Dec 21, 2026' : 'Badge de complétion · 21 déc. 2026'}
                  </div>
                </div>
                <a
                  href={PROFILE.googleCloudBadgeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#354E6E]/30 bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-[#101826] transition hover:border-[#101826] hover:bg-[#101826] hover:text-white dark:border-[#7B97B8]/35 dark:bg-[#161F2E] dark:text-[#E2E7EE] dark:hover:bg-[#222A3C]"
                >
                  <span>{copy.verifyBadge[lang]}</span>
                  <i className="fa-solid fa-arrow-up-right-from-square text-[9px]" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE1E8] bg-[#F7F8FA] p-4 dark:border-[#2E3745] dark:bg-[#0D131E]">
                <div>
                  <div className="font-display text-sm font-semibold text-[#101826] dark:text-white">
                    GOMYCODE: Web Development Levels 1 to 3
                  </div>
                  <div className="mt-0.5 text-xs text-[#5A626D] dark:text-[#9FA6B0]">
                    HTML/CSS/JS (2020) · Node.js/Express (2021) · React/MongoDB (2022)
                  </div>
                </div>
                <span className="font-mono text-[11px] font-medium text-[#2E3745] dark:text-[#B7BBC4]">2020 to 2022</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE1E8]/80 bg-[#F7F8FA]/60 p-4 dark:border-[#2E3745]/70 dark:bg-[#0D131E]/60">
                <div>
                  <div className="font-display text-sm font-medium text-[#222A3C] dark:text-[#C5CAD3]">
                    HP LIFE: Business Communications
                  </div>
                  <div className="mt-0.5 text-xs text-[#7B8288]">
                    {copy.linkedinNote[lang].replace(/\.$/, '')} · ID: 55d11ce6-5a86-4cba-88fb-f402b74c93ce
                  </div>
                </div>
                <span className="font-mono text-[11px] text-[#7B8288]">2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
