import { useEffect, useRef, useState } from 'react';
import { Lang } from '../data/portfolio';

export type SkeletonVariant =
  | 'hero-portrait'
  | 'tech-logo'
  | 'bento-overview'
  | 'project-grid'
  | 'project-media'
  | 'experience-list'
  | 'credentials-grid'
  | 'contact-footer';

export function Skeleton({
  variant,
  label = 'Loading content',
  count = 6,
  className = '',
}: {
  variant: SkeletonVariant;
  label?: string;
  count?: number;
  className?: string;
}) {
  return (
    <div role="status" aria-busy="true" aria-label={label} className={className}>
      {variant === 'hero-portrait' && (
        <div className="relative mx-auto flex aspect-[896/902] w-full flex-col items-center justify-end overflow-hidden pb-6">
          <div className="absolute inset-0 m-auto h-[78%] w-[78%] rounded-full border border-[#B7BBC4]/35 skeleton-shimmer opacity-25 dark:border-[#354E6E]/40" />
          <div className="relative z-10 flex w-full flex-col items-center">
            <div className="h-[46%] w-[40%] rounded-full skeleton-shimmer" style={{ aspectRatio: '1 / 1.12' }} />
            <div className="-mt-3 h-10 w-[18%] rounded-b-xl skeleton-shimmer" />
            <div className="-mt-1 h-[36%] w-[86%] rounded-t-[44%] skeleton-shimmer" style={{ minHeight: '150px' }} />
          </div>
        </div>
      )}

      {variant === 'tech-logo' && (
        <div className="h-9 w-9 rounded-lg skeleton-shimmer" />
      )}

      {variant === 'project-media' && (
        <div className="h-44 w-full rounded-xl skeleton-shimmer" />
      )}

      {variant === 'bento-overview' && (
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-6xl space-y-8">
            <div className="space-y-3">
              <div className="h-3.5 w-40 rounded-full skeleton-shimmer" />
              <div className="h-9 w-2/3 max-w-xl rounded-xl skeleton-shimmer" />
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              <div className="h-56 rounded-3xl border border-[#DCE1E8] bg-white/80 p-6 md:col-span-7 dark:border-[#2E3745] dark:bg-[#0D131E]">
                <div className="mb-5 flex justify-between">
                  <div className="h-5 w-36 rounded-lg skeleton-shimmer" />
                  <div className="h-3 w-20 rounded skeleton-shimmer" />
                </div>
                <div className="grid gap-3.5 sm:grid-cols-3">
                  {[1, 2, 3].map((k) => (
                    <div key={k} className="h-32 rounded-2xl skeleton-shimmer" />
                  ))}
                </div>
              </div>
              <div className="h-56 rounded-3xl border border-[#DCE1E8] bg-white/80 p-6 md:col-span-5 dark:border-[#2E3745] dark:bg-[#0D131E]">
                <div className="space-y-3">
                  <div className="h-3 w-36 rounded skeleton-shimmer" />
                  <div className="h-4 w-full rounded skeleton-shimmer" />
                  <div className="h-4 w-5/6 rounded skeleton-shimmer" />
                  <div className="h-4 w-2/3 rounded skeleton-shimmer" />
                  <div className="pt-2 flex justify-between items-center">
                    <div className="h-8 w-36 rounded-lg skeleton-shimmer" />
                    <div className="h-8 w-32 rounded-xl skeleton-shimmer" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {variant === 'project-grid' && (
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-6xl space-y-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="space-y-3">
                <div className="h-3.5 w-44 rounded-full skeleton-shimmer" />
                <div className="h-9 w-80 max-w-full rounded-xl skeleton-shimmer" />
                <div className="h-4 w-96 max-w-full rounded skeleton-shimmer" />
              </div>
              <div className="h-11 w-80 max-w-full rounded-2xl skeleton-shimmer" />
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: count }).map((_, i) => (
                <div
                  key={i}
                  className="flex flex-col space-y-4 rounded-3xl border border-[#DCE1E8] bg-white/85 p-4 dark:border-[#2E3745] dark:bg-[#0D131E]"
                >
                  <div className="h-44 w-full rounded-xl skeleton-shimmer" />
                  <div className="flex justify-between">
                    <div className="h-3 w-40 rounded skeleton-shimmer" />
                    <div className="h-4 w-12 rounded skeleton-shimmer" />
                  </div>
                  <div className="h-5 w-2/3 rounded-lg skeleton-shimmer" />
                  <div className="h-3.5 w-4/5 rounded skeleton-shimmer" />
                  <div className="space-y-2">
                    <div className="h-3 w-full rounded skeleton-shimmer" />
                    <div className="h-3 w-5/6 rounded skeleton-shimmer" />
                  </div>
                  <div className="flex gap-2">
                    <div className="h-5 w-16 rounded-lg skeleton-shimmer" />
                    <div className="h-5 w-20 rounded-lg skeleton-shimmer" />
                    <div className="h-5 w-14 rounded-lg skeleton-shimmer" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {variant === 'experience-list' && (
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-6xl space-y-8">
            <div className="space-y-3">
              <div className="h-3.5 w-36 rounded-full skeleton-shimmer" />
              <div className="h-9 w-96 max-w-full rounded-xl skeleton-shimmer" />
            </div>
            <div className="space-y-5">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="space-y-3 rounded-3xl border border-[#DCE1E8] bg-white/85 p-6 dark:border-[#2E3745] dark:bg-[#0D131E]"
                >
                  <div className="flex flex-wrap justify-between gap-2">
                    <div className="h-5 w-64 rounded-lg skeleton-shimmer" />
                    <div className="h-5 w-32 rounded-full skeleton-shimmer" />
                  </div>
                  <div className="h-3.5 w-48 rounded skeleton-shimmer" />
                  <div className="space-y-2 pt-1">
                    <div className="h-3 w-full rounded skeleton-shimmer" />
                    <div className="h-3 w-4/5 rounded skeleton-shimmer" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {variant === 'credentials-grid' && (
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-6xl space-y-8">
            <div className="space-y-3">
              <div className="h-3.5 w-52 rounded-full skeleton-shimmer" />
              <div className="h-9 w-80 max-w-full rounded-xl skeleton-shimmer" />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              <div className="h-64 rounded-3xl border border-[#DCE1E8] bg-white/85 p-6 md:col-span-5 dark:border-[#2E3745] dark:bg-[#0D131E]">
                <div className="space-y-4">
                  <div className="h-5 w-32 rounded-lg skeleton-shimmer" />
                  <div className="h-20 rounded-2xl skeleton-shimmer" />
                  <div className="h-20 rounded-2xl skeleton-shimmer" />
                </div>
              </div>
              <div className="h-64 rounded-3xl border border-[#DCE1E8] bg-white/85 p-6 md:col-span-7 dark:border-[#2E3745] dark:bg-[#0D131E]">
                <div className="space-y-3">
                  <div className="h-5 w-44 rounded-lg skeleton-shimmer" />
                  <div className="h-14 rounded-2xl skeleton-shimmer" />
                  <div className="h-14 rounded-2xl skeleton-shimmer" />
                  <div className="h-14 rounded-2xl skeleton-shimmer" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {variant === 'contact-footer' && (
        <footer className="px-4 pb-14 pt-16 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-3xl border border-[#DCE1E8] bg-white/85 p-8 sm:p-12 dark:border-[#2E3745] dark:bg-[#0D131E]">
            <div className="mx-auto max-w-xl space-y-4 text-center">
              <div className="mx-auto h-3.5 w-36 rounded-full skeleton-shimmer" />
              <div className="mx-auto h-9 w-4/5 rounded-xl skeleton-shimmer" />
              <div className="mx-auto h-4 w-full rounded skeleton-shimmer" />
              <div className="flex justify-center gap-3 pt-2">
                <div className="h-11 w-36 rounded-2xl skeleton-shimmer" />
                <div className="h-11 w-36 rounded-2xl skeleton-shimmer" />
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

/**
 * Independent per-section viewport gate mirroring Angular @defer (on viewport)
 * with a typed structural skeleton placeholder and minimum settle window.
 * Keeps anchor IDs always mounted so navbar links & scroll-spy never miss targets.
 */
export function DeferredSection({
  id,
  variant,
  lang,
  children,
  minDelayMs = 180,
}: {
  id: string;
  variant: SkeletonVariant;
  lang: Lang;
  children: React.ReactNode;
  minDelayMs?: number;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'placeholder' | 'loading' | 'ready'>('placeholder');

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const triggerLoad = () => {
      setPhase((prev) => (prev === 'ready' ? 'ready' : 'loading'));
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const delay = prefersReduced ? 0 : minDelayMs;
      const t = window.setTimeout(() => setPhase('ready'), delay);
      return () => window.clearTimeout(t);
    };

    // If user jumps directly via hash (#work, #experience, etc.), hydrate immediately
    if (window.location.hash === `#${id}`) {
      return triggerLoad();
    }

    let cleanupTimer: (() => void) | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          cleanupTimer = triggerLoad();
        }
      },
      { rootMargin: '240px 0px' }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cleanupTimer?.();
    };
  }, [id, minDelayMs]);

  return (
    <div ref={hostRef} id={phase === 'ready' ? undefined : id} className="w-full">
      {phase === 'ready' ? (
        children
      ) : (
        <Skeleton
          variant={variant}
          label={lang === 'en' ? 'Loading section' : 'Chargement de la section'}
        />
      )}
    </div>
  );
}
