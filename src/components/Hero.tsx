import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lang, PROFILE, UI_COPY } from '../data/portfolio';

import { PortraitThreeStage } from './PortraitThreeStage';

export function Hero({
  lang,
  theme,
  onPortraitReady,
}: {
  lang: Lang;
  theme: 'light' | 'dark';
  onPortraitReady?: () => void;
}) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [clock, setClock] = useState('');
  const [chanceReply, setChanceReply] = useState<'pending' | 'yes' | 'no'>('pending');
  const [cvOpen, setCvOpen] = useState(false);
  const cvDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cvOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (cvDropdownRef.current && !cvDropdownRef.current.contains(e.target as Node)) {
        setCvOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCvOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      window.removeEventListener('keydown', handleKey);
    };
  }, [cvOpen]);

  const photoCv = lang === 'en' ? PROFILE.cvFiles.enPhoto : PROFILE.cvFiles.frPhoto;
  const atsCv = lang === 'en' ? PROFILE.cvFiles.enAts : PROFILE.cvFiles.frAts;

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((i) => (i + 1) % PROFILE.roles[lang].length);
    }, 2800);
    return () => clearInterval(id);
  }, [lang]);

  useEffect(() => {
    const tick = () => {
      try {
        setClock(
          new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Africa/Tunis',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }).format(new Date())
        );
      } catch {
        setClock('');
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative z-20 flex min-h-[88vh] items-center overflow-x-clip px-4 pb-10 pt-20 sm:px-6 sm:pt-24 lg:min-h-[92vh] lg:pb-12 lg:pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-5 sm:gap-6 lg:grid-cols-[1.08fr_1fr] lg:grid-rows-[auto_auto] lg:gap-x-6 lg:gap-y-0">
        {/* Block A: Name, status badges & rotating role (top on mobile & desktop left-top) */}
        <div className="relative z-10 order-1 min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 hidden items-center justify-center gap-1.5 sm:flex sm:flex-wrap sm:gap-2.5 lg:mb-6 lg:justify-start"
          >
            <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-[#354E6E]/25 bg-white/85 px-2 py-1 text-[9.5px] font-semibold text-[#101826] shadow-sm sm:gap-2 sm:px-3.5 sm:text-xs dark:border-[#7B97B8]/30 dark:bg-[#161F2E]/80 dark:text-[#E2E7EE]">
              {PROFILE.availability[lang]}
            </span>
            {clock && (
              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#B7BBC4]/70 bg-white/75 px-2 py-1 font-mono text-[9px] font-medium text-[#2E3745] shadow-sm sm:gap-1.5 sm:px-3 sm:text-[11px] dark:border-[#2E3745] dark:bg-[#161F2E]/70 dark:text-[#B7BBC4]">
                <i className="fa-regular fa-clock text-[#354E6E] dark:text-[#7B97B8]" />
                {UI_COPY.hero.tunisTime[lang]} · {clock}
              </span>
            )}
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-center font-display text-[2.8rem] font-bold leading-[1.02] tracking-tight text-[#101826] sm:text-6xl lg:text-left lg:text-[4.35rem] dark:text-white"
            >
              {PROFILE.firstName}
            </motion.h1>
          </div>
          <div className="overflow-hidden pb-1">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-center font-display text-[2.8rem] font-bold leading-[1.02] tracking-tight text-gradient-brand sm:text-6xl lg:text-left lg:text-[4.35rem]"
            >
              {PROFILE.lastName}
            </motion.div>
          </div>

          <div className="mt-3 flex h-9 items-center justify-center overflow-hidden font-mono text-sm font-semibold text-[#354E6E] sm:mt-5 sm:text-base lg:justify-start dark:text-[#8FA9C7]">
            <span className="mr-2.5 text-[#101826] dark:text-[#B7BBC4]">&gt;</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {PROFILE.roles[lang][roleIdx]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Block C: Bio tagline, degree/location, languages & CTAs (below portrait on mobile, desktop left-bottom) */}
        <div className="relative z-10 order-3 min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-justify text-[15px] leading-relaxed text-[#2E3745] sm:text-base lg:mt-4 dark:text-[#C5CAD3]"
          >
            {PROFILE.taglineParts[lang].map((part, i) =>
              part.highlight ? (
                <strong key={i} className="font-semibold text-[#101826] dark:text-white">
                  {part.text}
                </strong>
              ) : (
                <span key={i}>{part.text}</span>
              )
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-4 flex flex-col items-center gap-1 text-center font-mono text-[13px] font-medium text-[#5A626D] sm:mt-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1 sm:text-left sm:text-[11px] dark:text-[#86898E]"
          >
            <span>{UI_COPY.hero.gradLabel[lang]}</span>
            <span className="hidden text-[#B7BBC4] sm:inline dark:text-[#354E6E]">·</span>
            <span>{PROFILE.location[lang]}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:mt-3.5 sm:justify-start"
          >
            <span className="w-full text-center font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[#7B8288] sm:w-auto sm:text-left sm:text-[10px]">
              {UI_COPY.bento.languagesLabel[lang]}:
            </span>
            {UI_COPY.bento.languages[lang].map((l) => (
              <span
                key={l}
                className="rounded-full border border-[#B7BBC4]/70 bg-white/80 px-3 py-1 text-xs font-medium text-[#222A3C] shadow-xs sm:px-2.5 sm:py-0.5 sm:text-[11px] dark:border-[#2E3745] dark:bg-[#161F2E]/85 dark:text-[#C5CAD3]"
              >
                {l}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3.5"
          >
            <a
              href="#work"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#101826] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#101826]/20 transition hover:bg-[#222A3C] active:scale-[0.98] sm:w-auto dark:bg-[#F2F4F7] dark:text-[#101826] dark:shadow-black/30 dark:hover:bg-[#DCE2EA]"
            >
              <span>{UI_COPY.hero.exploreWork[lang]}</span>
              <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1" />
            </a>
            <div className="relative flex-1 sm:flex-none" ref={cvDropdownRef}>
              <button
                type="button"
                onClick={() => setCvOpen((v) => !v)}
                aria-expanded={cvOpen}
                aria-haspopup="menu"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#B7BBC4] bg-white px-3 py-3.5 text-[13px] font-semibold text-[#101826] shadow-sm transition hover:border-[#222A3C] hover:bg-[#F8F9FB] sm:w-auto sm:px-5 sm:text-sm dark:border-[#354E6E]/60 dark:bg-[#161F2E]/80 dark:text-[#F2F4F7] dark:hover:border-[#7B97B8]"
              >
                <i className="fa-solid fa-file-pdf text-[#354E6E] dark:text-[#7B97B8]" />
                <span className="whitespace-nowrap">
                  {lang === 'en' ? 'Download CV (PDF)' : 'Télécharger CV (PDF)'}
                </span>
                <i
                  className={`fa-solid fa-chevron-down text-[10px] text-[#5A626D] transition-transform dark:text-[#8FA9C7] ${
                    cvOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {cvOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 top-full z-40 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#B7BBC4]/80 bg-white p-1.5 shadow-2xl shadow-[#101826]/18 md:bg-white/98 md:backdrop-blur-xl dark:border-[#2E3745] dark:bg-[#121926] md:dark:bg-[#121926]/98"
                  >
                    <a
                      role="menuitem"
                      href={photoCv}
                      download={photoCv.split('/').pop()}
                      onClick={() => setCvOpen(false)}
                      className="flex min-h-[46px] items-center gap-2.5 rounded-xl px-3 py-2 text-xs text-[#101826] transition hover:bg-[#F1F3F6] dark:text-[#E2E7EE] dark:hover:bg-[#222A3C]"
                    >
                      <i className="fa-regular fa-file-pdf w-4 text-center text-sm text-[#101826] dark:text-[#93B0D1]" />
                      <div>
                        <div className="font-semibold">{UI_COPY.nav.cvPhoto[lang]}</div>
                        <div className="font-mono text-[10px] text-[#7B8288]">
                          {UI_COPY.nav.cvPhotoMeta[lang]}
                        </div>
                      </div>
                    </a>
                    <a
                      role="menuitem"
                      href={atsCv}
                      download={atsCv.split('/').pop()}
                      onClick={() => setCvOpen(false)}
                      className="flex min-h-[46px] items-center gap-2.5 rounded-xl px-3 py-2 text-xs text-[#101826] transition hover:bg-[#F1F3F6] dark:text-[#E2E7EE] dark:hover:bg-[#222A3C]"
                    >
                      <i className="fa-regular fa-file-lines w-4 text-center text-sm text-[#354E6E] dark:text-[#7B97B8]" />
                      <div>
                        <div className="font-semibold">{UI_COPY.nav.cvAts[lang]}</div>
                        <div className="font-mono text-[10px] text-[#7B8288]">
                          {UI_COPY.nav.cvAtsMeta[lang]}
                        </div>
                      </div>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#B7BBC4] bg-white text-[#222A3C] shadow-sm transition hover:border-[#354E6E] hover:text-[#101826] dark:border-[#354E6E]/60 dark:bg-[#161F2E]/80 dark:text-[#E2E7EE] dark:hover:border-[#7B97B8]"
            >
              <i className="fa-brands fa-linkedin-in text-base" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#B7BBC4] bg-white text-[#222A3C] shadow-sm transition hover:border-[#354E6E] hover:text-[#101826] dark:border-[#354E6E]/60 dark:bg-[#161F2E]/80 dark:text-[#E2E7EE] dark:hover:border-[#7B97B8]"
            >
              <i className="fa-regular fa-envelope text-base" />
            </a>
          </motion.div>

          <motion.a
            href="#technologies"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 hidden items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#7B8288] transition hover:text-[#101826] sm:mt-10 sm:inline-flex dark:hover:text-[#F2F4F7]"
          >
            <i className="fa-solid fa-arrow-down-long animate-bounce text-[#222A3C] dark:text-[#7B97B8]" />
            {UI_COPY.hero.scrollHint[lang]}
          </motion.a>
        </div>

        {/* Block B: Frameless Three.js portrait & dialog (before bio/CTAs on mobile, desktop right column) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-2 flex justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-end"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-[480px] lg:-mr-10 lg:max-w-[590px]">
            <PortraitThreeStage
              theme={theme}
              isSmiling={chanceReply === 'yes'}
              onReady={onPortraitReady}
            />

            {/* Interactive recruitment meeting dialog anchored cleanly below the portrait fade */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-label={lang === 'en' ? 'Interview invitation' : 'Invitation entretien'}
              className={`relative z-20 mx-auto -mt-5 w-full max-w-[388px] rounded-2xl border px-4 py-3.5 shadow-lg transition-colors duration-300 md:backdrop-blur-xl ${
                chanceReply === 'yes'
                  ? 'border-[#354E6E]/40 bg-white shadow-[#354E6E]/15 md:bg-white/92 dark:border-[#7B97B8]/50 dark:bg-[#132033] md:dark:bg-[#132033]/92 dark:shadow-black/45'
                  : 'border-[#B7BBC4]/75 bg-white shadow-[#101826]/10 md:bg-white/88 dark:border-[#2E3745] dark:bg-[#101826] md:dark:bg-[#101826]/88 dark:shadow-black/40'
              }`}
            >
              <AnimatePresence mode="wait">
                {chanceReply === 'pending' && (
                  <motion.div
                    key="pending"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#354E6E] dark:text-[#8FA9C7]">
                      <i className="fa-regular fa-handshake text-[11px]" />
                      <span>{lang === 'en' ? 'Next Step' : 'Prochaine Étape'}</span>
                    </div>
                    <p className="mt-1 text-center font-display text-[13.5px] font-semibold text-[#101826] dark:text-white">
                      {lang === 'en'
                        ? 'Could I be a fit for your team?'
                        : 'Un profil pour votre équipe ?'}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setChanceReply('yes')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#101826] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#222A3C] active:scale-[0.97] dark:bg-[#F2F4F7] dark:text-[#101826] dark:hover:bg-white"
                      >
                        <i className="fa-regular fa-calendar text-[11px]" />
                        <span>{lang === 'en' ? "Let's Meet" : 'Échanger'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setChanceReply('no')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#B7BBC4] bg-[#F1F3F6] px-3.5 py-1.5 text-xs font-semibold text-[#2E3745] transition hover:border-[#354E6E] hover:text-[#101826] active:scale-[0.97] dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#B7BBC4] dark:hover:border-[#7B97B8] dark:hover:text-white"
                      >
                        <span>{lang === 'en' ? 'Explore Work' : 'Découvrir'}</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {chanceReply === 'yes' && (
                  <motion.div
                    key="yes"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                    className="text-center"
                  >
                    <div className="flex items-center justify-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#354E6E] dark:text-[#93B8E8]">
                      <i className="fa-solid fa-circle-check text-[11px]" />
                      <span>{lang === 'en' ? 'Looking Forward to It' : 'Au plaisir d’échanger'}</span>
                    </div>
                    <p className="mt-1 font-display text-[13.5px] font-semibold text-[#101826] dark:text-white">
                      {lang === 'en'
                        ? 'Great to hear. Feel free to reach out anytime.'
                        : 'Ravi de l’apprendre. N’hésitez pas à me contacter.'}
                    </p>
                    <div className="mt-3 flex items-center justify-center gap-2">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#101826] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#222A3C] dark:bg-[#F2F4F7] dark:text-[#101826] dark:hover:bg-white"
                      >
                        <i className="fa-regular fa-envelope text-[11px]" />
                        <span>{lang === 'en' ? 'Get in Touch' : 'Me contacter'}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setChanceReply('pending')}
                        aria-label={lang === 'en' ? 'Reset prompt' : 'Réinitialiser'}
                        title={lang === 'en' ? 'Reset' : 'Réinitialiser'}
                        className="flex h-7 w-7 items-center justify-center rounded-xl border border-[#DCE1E8] bg-[#F1F3F6] text-[11px] text-[#5A626D] transition hover:border-[#354E6E] hover:text-[#101826] dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#9FA6B0] dark:hover:border-[#7B97B8] dark:hover:text-white"
                      >
                        <i className="fa-solid fa-rotate-left" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {chanceReply === 'no' && (
                  <motion.div
                    key="no"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="text-center"
                  >
                    <p className="font-display text-[13px] font-semibold text-[#101826] dark:text-white">
                      {lang === 'en'
                        ? 'No problem. Explore my case studies first.'
                        : 'Pas de souci. Parcourez d’abord mes projets.'}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                      <a
                        href="#work"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#B7BBC4] bg-[#F1F3F6] px-3.5 py-1.5 text-xs font-semibold text-[#101826] transition hover:border-[#354E6E] dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#E2E7EE] dark:hover:border-[#7B97B8]"
                      >
                        <i className="fa-solid fa-arrow-down text-[10px]" />
                        <span>{lang === 'en' ? 'Explore Work' : 'Découvrir'}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setChanceReply('yes')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#101826] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#222A3C] dark:bg-[#F2F4F7] dark:text-[#101826] dark:hover:bg-white"
                      >
                        <i className="fa-regular fa-calendar text-[11px]" />
                        <span>{lang === 'en' ? "Let's Meet" : 'Échanger'}</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
