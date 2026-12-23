import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lang, PROFILE, UI_COPY } from '../data/portfolio';

interface NavbarProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
  activeSection: string;
}

export function Navbar({ lang, setLang, theme, setTheme, activeSection }: NavbarProps) {
  const [cvOpen, setCvOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCvOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const links = [
    { id: 'technologies', label: lang === 'en' ? 'Tech' : 'Stack' },
    { id: 'overview', label: UI_COPY.nav.overview[lang] },
    { id: 'work', label: UI_COPY.nav.work[lang] },
    { id: 'experience', label: UI_COPY.nav.experience[lang] },
    { id: 'credentials', label: UI_COPY.nav.credentials[lang] },
    { id: 'contact', label: UI_COPY.nav.contact[lang] },
  ];

  const photoCv = lang === 'en' ? PROFILE.cvFiles.enPhoto : PROFILE.cvFiles.frPhoto;
  const atsCv = lang === 'en' ? PROFILE.cvFiles.enAts : PROFILE.cvFiles.frAts;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      {/* Subtle mobile top fade so scrolled text never peeks above the floating pill */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-20 bg-gradient-to-b from-[#F1F3F6] from-40% via-[#F1F3F6]/92 via-72% to-transparent md:hidden dark:from-[#0B1018] dark:via-[#0B1018]/92"
      />
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-[#B7BBC4]/70 bg-white/85 px-3 py-2 shadow-lg shadow-[#101826]/[0.07] backdrop-blur-xl transition-colors sm:px-4 sm:py-2.5 dark:border-[#2E3745]/80 dark:bg-[#0B1018]/82 dark:shadow-black/50"
        aria-label="Primary navigation"
      >
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2 font-display text-sm font-bold tracking-tight text-[#101826] sm:gap-2.5 dark:text-[#F2F4F7]"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#B7BBC4]/80 bg-[#7B8288] shadow-sm dark:border-[#7B97B8]/40 dark:bg-[#161F2E]">
            <img
              src="/assets/portrait.webp"
              alt="Mohamed Aziz Ben Smida"
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="whitespace-nowrap text-[13px] sm:hidden">Aziz Ben Smida</span>
          <span className="hidden whitespace-nowrap sm:inline">Mohamed Aziz Ben Smida</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((item) => {
            const active = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-[#101826] dark:text-white'
                      : 'text-[#5A626D] hover:text-[#101826] dark:text-[#9FA6B0] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-xl border border-[#354E6E]/25 bg-[#E6EBF1] dark:border-[#7B97B8]/35 dark:bg-[#222A3C]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#B7BBC4]/70 bg-[#F1F3F6] text-[#222A3C] transition hover:border-[#354E6E] hover:text-[#101826] dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#B7BBC4] dark:hover:border-[#7B97B8] dark:hover:text-white"
          >
            <i className={`fa-solid ${theme === 'light' ? 'fa-moon' : 'fa-sun'} text-xs`} />
          </button>

          <div className="flex items-center rounded-xl border border-[#B7BBC4]/70 bg-[#F1F3F6] p-0.5 font-mono text-[11px] dark:border-[#2E3745] dark:bg-[#161F2E]">
            {(['en', 'fr'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`relative rounded-lg px-2 py-1 font-semibold uppercase transition-colors ${
                  lang === code
                    ? 'text-white dark:text-[#101826]'
                    : 'text-[#5A626D] hover:text-[#101826] dark:text-[#86898E] dark:hover:text-[#F2F4F7]'
                }`}
              >
                {lang === code && (
                  <motion.span
                    layoutId="lang-pill"
                    className="absolute inset-0 -z-0 rounded-lg bg-[#101826] dark:bg-[#F2F4F7]"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{code}</span>
              </button>
            ))}
          </div>

          <div className="relative hidden sm:block" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCvOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-xl bg-[#222A3C] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#101826] dark:bg-[#F2F4F7] dark:text-[#101826] dark:hover:bg-[#DCE2EA]"
            >
              <i className="fa-solid fa-file-arrow-down text-[11px]" />
              <span>{UI_COPY.nav.downloadCv[lang]}</span>
              <i className={`fa-solid fa-chevron-down text-[9px] transition-transform ${cvOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {cvOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-60 rounded-2xl border border-[#B7BBC4]/70 bg-white/95 p-1.5 shadow-2xl shadow-[#101826]/15 backdrop-blur-xl dark:border-[#2E3745] dark:bg-[#121926]/95"
                >
                  <a
                    href={photoCv}
                    download={photoCv.split('/').pop()}
                    onClick={() => setCvOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs text-[#101826] transition hover:bg-[#F1F3F6] dark:text-[#E2E7EE] dark:hover:bg-[#222A3C]"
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
                    href={atsCv}
                    download={atsCv.split('/').pop()}
                    onClick={() => setCvOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs text-[#101826] transition hover:bg-[#F1F3F6] dark:text-[#E2E7EE] dark:hover:bg-[#222A3C]"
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

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#B7BBC4]/70 text-[#222A3C] md:hidden dark:border-[#2E3745] dark:text-[#E2E7EE]"
            aria-label="Toggle menu"
          >
            <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'} text-sm`} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 -z-10 bg-[#0B1018]/35 backdrop-blur-[2px] md:hidden"
            />
            <motion.div
              key="mobile-drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[#B7BBC4]/80 bg-white/98 p-3 shadow-2xl shadow-[#101826]/20 backdrop-blur-xl md:hidden dark:border-[#2E3745] dark:bg-[#121926]/98"
            >
              <div className="flex flex-col gap-0.5">
                {links.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[42px] items-center rounded-xl px-3.5 text-sm font-medium transition ${
                      activeSection === item.id
                        ? 'bg-[#E6EBF1] font-semibold text-[#101826] dark:bg-[#222A3C] dark:text-white'
                        : 'text-[#101826] hover:bg-[#F1F3F6] dark:text-[#E2E7EE] dark:hover:bg-[#222A3C]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <div className="mt-2 border-t border-[#E2E6EC] pt-3 dark:border-[#2E3745]">
                  <div className="mb-2 px-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A626D] dark:text-[#8FA9C7]">
                    {UI_COPY.nav.downloadCv[lang]} (PDF)
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={atsCv}
                      download={atsCv.split('/').pop()}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#101826] px-3 py-2 text-xs font-semibold text-white dark:bg-[#F2F4F7] dark:text-[#101826]"
                    >
                      <i className="fa-regular fa-file-pdf text-[11px]" />
                      <span>{lang === 'en' ? 'No Photo' : 'Sans photo'}</span>
                    </a>
                    <a
                      href={photoCv}
                      download={photoCv.split('/').pop()}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#B7BBC4] bg-[#F1F3F6] px-3 py-2 text-xs font-semibold text-[#101826] dark:border-[#354E6E] dark:bg-[#161F2E] dark:text-[#F2F4F7]"
                    >
                      <i className="fa-regular fa-file-pdf text-[11px] text-[#354E6E] dark:text-[#7B97B8]" />
                      <span>{lang === 'en' ? 'With Photo' : 'Avec photo'}</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
