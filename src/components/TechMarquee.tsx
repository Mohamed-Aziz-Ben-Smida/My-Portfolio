import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Lang, TECH_STACK, TechItem } from '../data/portfolio';
import { Skeleton } from './Skeleton';

type TechFilter = 'all' | 'fullstack' | 'devops' | 'ai-data';

function CustomTechLogo({ kind }: { kind: NonNullable<TechItem['customLogo']> }) {
  switch (kind) {
    case 'gemini':
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
          <defs>
            <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1C7EF2" />
              <stop offset="52%" stopColor="#6B5CE7" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M16 2c0 7.73 6.27 14 14 14-7.73 0-14 6.27-14 14 0-7.73-6.27-14-14-14 7.73 0 14-6.27 14-14Z"
            fill="url(#geminiGrad)"
          />
        </svg>
      );
    case 'powerbi':
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
          <rect x="4" y="16" width="6.5" height="13" rx="1.6" fill="#F2C811" />
          <rect x="12.75" y="10" width="6.5" height="19" rx="1.6" fill="#E6B00E" />
          <rect x="21.5" y="4" width="6.5" height="25" rx="1.6" fill="#C98F06" />
        </svg>
      );
    case 'talend':
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#FF6D70" fillOpacity="0.14" />
          <path d="M9 11h14l-3.5-3.5M23 21H9l3.5 3.5" stroke="#FF6D70" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="10.5" cy="16" r="2.2" fill="#19426C" />
          <circle cx="21.5" cy="16" r="2.2" fill="#FF6D70" />
        </svg>
      );
    case 'nexus':
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
          <polygon points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5" fill="#1A3550" />
          <polygon points="16,8.5 23,12.5 23,19.5 16,23.5 9,19.5 9,12.5" fill="#3283C4" />
          <circle cx="16" cy="16" r="3.4" fill="#FFFFFF" />
        </svg>
      );
    case 'webrtc':
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
          <circle cx="16" cy="9.5" r="5" fill="#F4B400" fillOpacity="0.88" />
          <circle cx="10.2" cy="19.5" r="5" fill="#DB4437" fillOpacity="0.86" />
          <circle cx="21.8" cy="19.5" r="5" fill="#0F9D58" fillOpacity="0.86" />
          <circle cx="16" cy="16" r="4.2" fill="#4285F4" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      );
    case 'easyocr':
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
          <rect x="6" y="4" width="20" height="24" rx="3.2" fill="#EEF2F6" stroke="#354E6E" strokeWidth="1.8" />
          <path d="M10.5 10.5h11M10.5 15h8M10.5 19.5h11" stroke="#354E6E" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="3.5" y="13.5" width="25" height="3" rx="1.5" fill="#2563EB" fillOpacity="0.85" />
        </svg>
      );
  }
}

function TechLogo({ item }: { item: TechItem }) {
  const [loaded, setLoaded] = useState(Boolean(item.customLogo));

  if (item.customLogo) {
    return <CustomTechLogo kind={item.customLogo} />;
  }

  return (
    <div className="relative h-9 w-9">
      {!loaded && (
        <div className="absolute inset-0">
          <Skeleton variant="tech-logo" label={`Loading ${item.name} logo`} />
        </div>
      )}
      <img
        src={item.logo}
        alt={item.name}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-9 w-9 object-contain transition duration-300 group-hover:scale-110 ${
          item.darkInvert ? 'dark:invert' : ''
        } ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}

function TechTile({ item, lang, compact = false }: { item: TechItem; lang: Lang; compact?: boolean }) {
  return (
    <div
      className={`group flex shrink-0 items-center gap-2.5 rounded-2xl border border-[#DCE1E8] bg-white px-3 py-2.5 shadow-[0_6px_20px_-14px_rgba(16,24,38,0.22)] transition duration-300 hover:-translate-y-0.5 hover:border-[#354E6E]/45 hover:shadow-[0_14px_28px_-16px_rgba(16,24,38,0.28)] sm:gap-3.5 sm:px-4 sm:py-3 dark:border-[#2E3745] dark:bg-[#121926] dark:shadow-none dark:hover:border-[#7B97B8]/50 dark:hover:bg-[#172133] ${
        compact ? 'w-full' : 'min-w-[154px] sm:min-w-[186px]'
      }`}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E6EBF1] bg-[#F7F8FA] p-1.5 transition group-hover:border-[#B7BBC4]/70 sm:h-12 sm:w-12 dark:border-[#222A3C] dark:bg-[#0D131E] dark:group-hover:border-[#354E6E]">
        <TechLogo item={item} />
      </div>
      <div className="min-w-0">
        <div className="truncate font-display text-sm font-semibold text-[#101826] dark:text-[#F2F4F7]">
          {item.name}
        </div>
        <div className="truncate font-mono text-[10px] font-medium uppercase tracking-wider text-[#5A626D] dark:text-[#8FA9C7]">
          {item.role[lang]}
        </div>
      </div>
    </div>
  );
}

export function TechMarquee({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<TechFilter>('all');
  const [viewMode, setViewMode] = useState<'marquee' | 'grid'>('marquee');
  const [query, setQuery] = useState('');
  const [mobileVisibleCount, setMobileVisibleCount] = useState(8);
  const [marqueeInView, setMarqueeInView] = useState(true);
  const marqueeHostRef = useRef<HTMLDivElement>(null);

  const trimmedQuery = query.trim().toLowerCase();

  useEffect(() => {
    setMobileVisibleCount(8);
  }, [filter, trimmedQuery]);

  // Pause CSS marquee off-screen so phones don't burn GPU cycles scrolling elsewhere
  useEffect(() => {
    const el = marqueeHostRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => setMarqueeInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: '120px 0px', threshold: 0 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const filters: { id: TechFilter; label: string; count: number }[] = [
    { id: 'all', label: lang === 'en' ? 'All Technologies' : 'Toutes', count: TECH_STACK.length },
    { id: 'fullstack', label: 'Full-Stack', count: TECH_STACK.filter((t) => t.category === 'fullstack').length },
    { id: 'devops', label: 'DevOps & Cloud', count: TECH_STACK.filter((t) => t.category === 'devops').length },
    { id: 'ai-data', label: lang === 'en' ? 'AI & Data' : 'IA & Données', count: TECH_STACK.filter((t) => t.category === 'ai-data').length },
  ];

  const filtered = useMemo(() => {
    const byCat = filter === 'all' ? TECH_STACK : TECH_STACK.filter((t) => t.category === filter);
    if (!trimmedQuery) return byCat;
    return byCat.filter(
      (t) =>
        t.name.toLowerCase().includes(trimmedQuery) ||
        t.role.en.toLowerCase().includes(trimmedQuery) ||
        t.role.fr.toLowerCase().includes(trimmedQuery) ||
        t.category.toLowerCase().includes(trimmedQuery)
    );
  }, [filter, trimmedQuery]);

  const showGrid = viewMode === 'grid' || filter !== 'all' || trimmedQuery.length > 0;
  const midpoint = Math.ceil(filtered.length / 2);
  const row1 = filtered.slice(0, midpoint);
  const row2 = filtered.slice(midpoint);

  return (
    <section
      id="technologies"
      className="relative overflow-hidden border-y border-[#DCE1E8] bg-[#EAEEF3]/75 py-12 sm:py-20 dark:border-[#222A3C] dark:bg-[#0D131E]/85"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0.01, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#354E6E] dark:text-[#8FA9C7]">
              {lang === 'en' ? 'TECHNOLOGIES & TOOLKIT' : 'TECHNOLOGIES & OUTILS'}
            </span>
            <h2 className="mt-2.5 text-center font-display text-3xl font-bold tracking-tight text-[#101826] sm:text-4xl lg:text-left dark:text-white">
              {lang === 'en'
                ? 'Core technologies I build and ship with.'
                : 'Les technologies que je maîtrise en production.'}
            </h2>
            <p className="mt-2.5 text-justify text-sm leading-relaxed text-[#5A626D] sm:text-left dark:text-[#9FA6B0]">
              {lang === 'en'
                ? 'Official ecosystem marks across Full-Stack platforms, GitOps CI/CD delivery, and Applied AI & BI workflows.'
                : 'Écosystème complet couvrant le développement Full-Stack, le CI/CD GitOps, l’IA appliquée et la Business Intelligence.'}
            </p>
          </div>

          <div className="hidden flex-wrap items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'marquee' ? 'grid' : 'marquee')}
              disabled={trimmedQuery.length > 0 || filter !== 'all'}
              className="inline-flex items-center gap-2 rounded-full border border-[#B7BBC4] bg-white px-4 py-2 text-xs font-semibold text-[#101826] shadow-sm transition hover:border-[#101826] disabled:cursor-not-allowed disabled:opacity-55 dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#F2F4F7] dark:hover:border-[#7B97B8]"
            >
              <i className={`fa-solid ${showGrid ? 'fa-wave-square' : 'fa-table-cells-large'} text-[11px]`} />
              {showGrid
                ? lang === 'en'
                  ? 'Marquee View'
                  : 'Vue défilante'
                : lang === 'en'
                  ? 'Show All as Grid'
                  : 'Tout afficher en grille'}
            </button>
          </div>
        </motion.div>

        {/* Filter pills + live search bar */}
        <div className="mt-6 flex flex-col gap-3 sm:mt-7 md:flex-row md:items-center md:justify-between md:gap-3.5">
          <div className="relative sm:contents">
            <div className="no-scrollbar-mobile flex flex-nowrap gap-2 overflow-x-auto pb-1 pr-8 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:pr-0">
              {filters.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition sm:py-1.5 ${
                      active
                        ? 'border-[#101826] bg-[#101826] text-white shadow-sm dark:border-[#F2F4F7] dark:bg-[#F2F4F7] dark:text-[#101826]'
                        : 'border-[#DCE1E8] bg-white text-[#2E3745] hover:border-[#354E6E]/45 hover:text-[#101826] dark:border-[#2E3745] dark:bg-[#121926] dark:text-[#B7BBC4] dark:hover:border-[#7B97B8]/50 dark:hover:text-white'
                    }`}
                  >
                    <span>{f.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                        active
                          ? 'bg-white/20 text-white dark:bg-[#101826]/15 dark:text-[#101826]'
                          : 'bg-[#F1F3F6] text-[#5A626D] dark:bg-[#1C2432] dark:text-[#8FA9C7]'
                      }`}
                    >
                      {f.count}
                    </span>
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#EAEEF3] to-transparent sm:hidden dark:from-[#0D131E]"
            />
          </div>

          <div className="flex w-full items-center gap-2 md:w-auto">
            <div className="relative min-w-0 flex-1 md:w-80 md:flex-none">
              <i className="fa-solid fa-magnifying-glass pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#7B8288]" />
              <input
                id="tech-search"
                name="tech-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Search Docker, Python, SQL...'
                    : 'Rechercher Docker, Python, SQL...'
                }
                aria-label={lang === 'en' ? 'Search technologies' : 'Rechercher des technologies'}
                className="w-full rounded-full border border-[#CBD3DC] bg-white py-2 pl-9 pr-9 text-xs font-medium text-[#101826] shadow-sm outline-none transition placeholder:text-[#7B8288] focus:border-[#354E6E] focus:ring-2 focus:ring-[#354E6E]/15 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden dark:border-[#2E3745] dark:bg-[#121926] dark:text-[#F2F4F7] dark:placeholder:text-[#7B8288] dark:focus:border-[#7B97B8] dark:focus:ring-[#7B97B8]/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={lang === 'en' ? 'Clear search' : 'Effacer la recherche'}
                  className="absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-[#EAEEF3] text-[#222A3C] transition hover:bg-[#DCE1E8] dark:bg-[#222A3C] dark:text-[#E2E7EE] dark:hover:bg-[#354E6E]"
                >
                  <i className="fa-solid fa-xmark text-[10px]" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'marquee' ? 'grid' : 'marquee')}
              disabled={trimmedQuery.length > 0 || filter !== 'all'}
              aria-label={
                showGrid
                  ? lang === 'en'
                    ? 'Switch to marquee view'
                    : 'Passer en vue défilante'
                  : lang === 'en'
                    ? 'Show all as grid'
                    : 'Afficher en grille'
              }
              className="inline-flex h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#B7BBC4] bg-white px-3 text-xs font-semibold text-[#101826] shadow-sm transition hover:border-[#101826] disabled:cursor-not-allowed disabled:opacity-55 lg:hidden dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#F2F4F7] dark:hover:border-[#7B97B8]"
            >
              <i className={`fa-solid ${showGrid ? 'fa-wave-square' : 'fa-table-cells-large'} text-[11px]`} />
              <span>
                {showGrid
                  ? lang === 'en'
                    ? 'Marquee'
                    : 'Défilant'
                  : lang === 'en'
                    ? 'Grid'
                    : 'Grille'}
              </span>
            </button>
          </div>
        </div>

        {trimmedQuery && (
          <div className="mt-3 font-mono text-[11px] font-medium text-[#5A626D] dark:text-[#8FA9C7]">
            {lang === 'en'
              ? `${filtered.length} matching ${filtered.length === 1 ? 'technology' : 'technologies'}`
              : `${filtered.length} ${filtered.length <= 1 ? 'technologie trouvée' : 'technologies trouvées'}`}
          </div>
        )}
      </div>

      {showGrid ? (
        <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#B7BBC4] bg-white/80 px-6 py-12 text-center dark:border-[#2E3745] dark:bg-[#121926]/80">
              <i className="fa-solid fa-magnifying-glass text-lg text-[#7B8288]" />
              <div className="mt-3 font-display text-sm font-semibold text-[#101826] dark:text-[#F2F4F7]">
                {lang === 'en' ? `No technology matched “${query}”` : `Aucun résultat pour « ${query} »`}
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#101826] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#222A3C] dark:bg-[#F2F4F7] dark:text-[#101826]"
              >
                <i className="fa-solid fa-rotate-left text-[10px]" />
                {lang === 'en' ? 'Reset filters' : 'Réinitialiser'}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filtered.map((item, idx) => (
                  <div
                    key={item.name}
                    className={idx >= mobileVisibleCount ? 'hidden sm:block' : 'block'}
                  >
                    <TechTile item={item} lang={lang} compact />
                  </div>
                ))}
              </div>
              {filtered.length > 8 && (
                <div className="mt-5 flex flex-col items-center gap-2 sm:hidden">
                  <span className="font-mono text-[10.5px] font-medium text-[#5A626D] dark:text-[#8FA9C7]">
                    {lang === 'en'
                      ? `Showing ${Math.min(mobileVisibleCount, filtered.length)} of ${filtered.length}`
                      : `Affichage de ${Math.min(mobileVisibleCount, filtered.length)} sur ${filtered.length}`}
                  </span>
                  {mobileVisibleCount < filtered.length ? (
                    <button
                      type="button"
                      onClick={() => setMobileVisibleCount((c) => c + 5)}
                      className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border border-[#B7BBC4] bg-white px-5 py-2 text-xs font-semibold text-[#101826] shadow-sm transition hover:border-[#101826] active:scale-[0.98] dark:border-[#354E6E] dark:bg-[#161F2E] dark:text-[#F2F4F7]"
                    >
                      <span>{lang === 'en' ? 'See More' : 'Voir plus'}</span>
                      <i className="fa-solid fa-chevron-down text-[10px]" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setMobileVisibleCount(8)}
                      className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border border-[#DCE1E8] bg-white px-5 py-2 text-xs font-semibold text-[#5A626D] shadow-sm transition hover:border-[#354E6E] hover:text-[#101826] dark:border-[#2E3745] dark:bg-[#121926] dark:text-[#9FA6B0]"
                    >
                      <span>{lang === 'en' ? 'Show Less' : 'Réduire'}</span>
                      <i className="fa-solid fa-chevron-up text-[10px]" />
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      ) : (
        <div
          ref={marqueeHostRef}
          className={`marquee-wrapper mask-edges mt-9 space-y-4 overflow-hidden ${
            marqueeInView ? '' : 'marquee-paused'
          }`}
        >
          <div className="flex w-max gap-4 animate-marquee-left">
            {[...row1, ...row1].map((item, i) => (
              <TechTile key={`r1-${item.name}-${i}`} item={item} lang={lang} />
            ))}
          </div>
          <div className="flex w-max gap-4 animate-marquee-right">
            {[...row2, ...row2].map((item, i) => (
              <TechTile key={`r2-${item.name}-${i}`} item={item} lang={lang} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
