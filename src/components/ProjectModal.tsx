import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lang, ProjectItem, UI_COPY } from '../data/portfolio';
import { GitOpsPipelineSvg, ProjectVisual } from './VisualArtwork';
import { InteractiveStrategyGraph } from './InteractiveStrategyGraph';

function LazyThumbImage({
  src,
  alt,
  stripRef,
  stripVisible,
  forceLoad,
}: {
  src: string;
  alt: string;
  stripRef: React.RefObject<HTMLDivElement | null>;
  stripVisible: boolean;
  forceLoad: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [inStrip, setInStrip] = useState(forceLoad);
  const [loaded, setLoaded] = useState(false);

  const shouldLoad = forceLoad || (stripVisible && inStrip);

  useEffect(() => {
    if (!shouldLoad) return;
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [shouldLoad, src]);

  useEffect(() => {
    if (forceLoad || inStrip || !stripVisible) return;
    const el = hostRef.current;
    const root = stripRef.current;
    if (!el || !root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInStrip(true);
          observer.disconnect();
        }
      },
      { root, rootMargin: '0px 48px 0px 0px', threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [forceLoad, inStrip, stripVisible, stripRef]);

  return (
    <div ref={hostRef} className="relative h-14 w-full overflow-hidden bg-[#EAEEF3] dark:bg-[#0B1018]">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 skeleton-shimmer"
        />
      )}
      {shouldLoad && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`relative z-[1] h-14 w-full object-cover object-top transition-opacity duration-200 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

export function ProjectModal({
  project,
  lang,
  onClose,
}: {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [mediaTab, setMediaTab] = useState<'video' | 'pipeline'>('video');
  const [activeChapter, setActiveChapter] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [stripVisible, setStripVisible] = useState(false);
  const [slideLoaded, setSlideLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const thumbStripRef = useRef<HTMLDivElement>(null);
  const mainImgRef = useRef<HTMLImageElement>(null);
  const lightboxViewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ active: boolean; moved: boolean; sx: number; sy: number; px: number; py: number }>({
    active: false,
    moved: false,
    sx: 0,
    sy: 0,
    px: 0,
    py: 0,
  });

  const gallery = project?.galleryImages?.filter((g) => !g.onlyLang || g.onlyLang === lang);
  const imageSlideIndices = gallery
    ? gallery.map((g, i) => (!g.interactive ? i : -1)).filter((i) => i >= 0)
    : [];

  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const clampZoom = (value: number) => Math.max(0.75, Math.min(4, Number(value.toFixed(2))));

  const stepImageSlide = (dir: 1 | -1) => {
    if (imageSlideIndices.length <= 1) return;
    setSlideIdx((curr) => {
      const pos = imageSlideIndices.indexOf(curr);
      if (pos === -1) return imageSlideIndices[0];
      return imageSlideIndices[(pos + dir + imageSlideIndices.length) % imageSlideIndices.length];
    });
  };

  useEffect(() => {
    setSlideIdx(0);
    setMediaTab('video');
    setActiveChapter(0);
    setLightboxOpen(false);
    setStripVisible(false);
    resetZoom();
  }, [project?.id, lang]);

  useEffect(() => {
    resetZoom();
  }, [slideIdx, lightboxOpen]);

  useEffect(() => {
    const img = mainImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setSlideLoaded(true);
    } else {
      setSlideLoaded(false);
    }
  }, [project?.id, slideIdx, lang]);

  // Only start loading thumbnail images once the thumbnail strip enters view inside the modal
  useEffect(() => {
    const strip = thumbStripRef.current;
    if (!project || !strip) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStripVisible(true);
          observer.disconnect();
        }
      },
      { root: null, rootMargin: '80px 0px', threshold: 0.01 }
    );
    observer.observe(strip);
    return () => observer.disconnect();
  }, [project?.id, lang, gallery?.length]);

  // Keep active thumbnail visible inside scrollable slider strip
  useEffect(() => {
    const strip = thumbStripRef.current;
    if (!strip) return;
    const activeEl = strip.querySelector<HTMLElement>(`[data-thumb="${slideIdx}"]`);
    activeEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [slideIdx]);

  // Non-passive wheel listener so zooming inside lightbox never scrolls the modal or page
  useEffect(() => {
    const el = lightboxViewportRef.current;
    if (!lightboxOpen || !el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const delta = e.deltaY > 0 ? -0.2 : 0.2;
      setZoom((z) => {
        const next = clampZoom(z + delta);
        if (next <= 1) setPan({ x: 0, y: 0 });
        return next;
      });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [lightboxOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxOpen) {
        if (e.key === 'Escape') {
          e.stopPropagation();
          setLightboxOpen(false);
          return;
        }
        if (e.key === 'ArrowRight') {
          stepImageSlide(1);
          return;
        }
        if (e.key === 'ArrowLeft') {
          stepImageSlide(-1);
          return;
        }
        if (e.key === '+' || e.key === '=') {
          setZoom((z) => clampZoom(z + 0.35));
          return;
        }
        if (e.key === '-') {
          setZoom((z) => {
            const next = clampZoom(z - 0.35);
            if (next <= 1) setPan({ x: 0, y: 0 });
            return next;
          });
          return;
        }
        if (e.key === '0') {
          resetZoom();
          return;
        }
        return;
      }

      if (e.key === 'Escape') onClose();
      if (gallery && gallery.length > 1) {
        if (e.key === 'ArrowRight') setSlideIdx((i) => (i + 1) % gallery.length);
        if (e.key === 'ArrowLeft') setSlideIdx((i) => (i - 1 + gallery.length) % gallery.length);
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, gallery, lightboxOpen, imageSlideIndices, onClose]);

  const onLightboxPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || zoom <= 1) return;
    if ((e.target as HTMLElement).closest('button')) return;
    dragRef.current = { active: true, moved: false, sx: e.clientX, sy: e.clientY, px: pan.x, py: pan.y };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onLightboxPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.sx;
    const dy = e.clientY - dragRef.current.sy;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragRef.current.moved = true;
    setPan({ x: dragRef.current.px + dx, y: dragRef.current.py + dy });
  };

  const onLightboxPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const toggleDoubleClickZoom = () => {
    if (zoom > 1.1) {
      resetZoom();
    } else {
      setZoom(2.2);
      setPan({ x: 0, y: 0 });
    }
  };

  const jumpToChapter = (time: number, idx: number) => {
    setActiveChapter(idx);
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = time;
    v.play().catch(() => {});
  };

  const currentSlide = gallery?.[slideIdx];

  return (
    <>
      <AnimatePresence>
      {project && (
        <motion.div
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          onWheel={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1018]/65 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-md sm:p-4 dark:bg-black/75"
        >
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#DCE1E8] bg-white shadow-2xl sm:block sm:max-h-[92vh] sm:overflow-y-auto sm:overscroll-contain sm:rounded-3xl sm:p-8 dark:border-[#2E3745] dark:bg-[#0D131E]"
          >
            <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[#DCE1E8] bg-white px-4 pb-3 pt-4 sm:gap-4 sm:border-0 sm:bg-transparent sm:p-0 dark:border-[#2E3745] dark:bg-[#0D131E] sm:dark:bg-transparent">
              <div className="min-w-0">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#354E6E] sm:text-[11px] dark:text-[#8FA9C7]">
                  <span>{project.context[lang]}</span>
                  <span className="hidden sm:inline"> · </span>
                  <span className="mt-0.5 block text-[#5A626D] sm:mt-0 sm:inline sm:text-inherit dark:text-[#7B97B8] sm:dark:text-inherit">
                    {project.year}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-[#101826] sm:text-3xl dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-[13px] font-medium leading-snug text-[#5A626D] sm:mt-1 sm:text-sm dark:text-[#B7BBC4]">
                  {project.subtitle[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={UI_COPY.work.modalClose[lang]}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DCE1E8] bg-[#F1F3F6] text-[#222A3C] transition hover:border-[#354E6E] hover:text-[#101826] dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#C5CAD3] dark:hover:border-[#7B97B8] dark:hover:text-white"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-5 pt-4 sm:mt-5 sm:overflow-visible sm:p-0">
            <div>
              {project.videoSrc ? (
                <div className="space-y-3">
                  {project.artwork === 'findme' && (
                    <div className="inline-flex gap-1 rounded-xl border border-[#DCE1E8] bg-[#F1F3F6] p-1 dark:border-[#2E3745] dark:bg-[#161F2E]">
                      <button
                        type="button"
                        onClick={() => setMediaTab('video')}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          mediaTab === 'video'
                            ? 'bg-[#101826] text-white shadow-sm dark:bg-[#F2F4F7] dark:text-[#101826]'
                            : 'text-[#5A626D] hover:text-[#101826] dark:text-[#9FA6B0] dark:hover:text-white'
                        }`}
                      >
                        <i className="fa-solid fa-play text-[10px]" />
                        {lang === 'en' ? `Product Demo (${project.videoDuration})` : `Démo Produit (${project.videoDuration})`}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          videoRef.current?.pause();
                          setMediaTab('pipeline');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          mediaTab === 'pipeline'
                            ? 'bg-[#101826] text-white shadow-sm dark:bg-[#F2F4F7] dark:text-[#101826]'
                            : 'text-[#5A626D] hover:text-[#101826] dark:text-[#9FA6B0] dark:hover:text-white'
                        }`}
                      >
                        <i className="fa-solid fa-code-branch text-[10px]" />
                        {lang === 'en' ? 'GitOps Pipeline (CI/CD)' : 'Pipeline GitOps (CI/CD)'}
                      </button>
                    </div>
                  )}

                  {mediaTab === 'video' ? (
                    <div className="space-y-3">
                      <div className="overflow-hidden rounded-2xl border border-[#DCE1E8] bg-[#0B1018] shadow-lg dark:border-[#2E3745]">
                        <video
                          ref={videoRef}
                          src={project.videoSrc}
                          poster={project.videoPoster}
                          controls
                          playsInline
                          preload="metadata"
                          onTimeUpdate={() => {
                            if (!project.videoChapters || !videoRef.current) return;
                            const t = videoRef.current.currentTime;
                            let current = 0;
                            project.videoChapters.forEach((ch, i) => {
                              if (t >= ch.time) current = i;
                            });
                            setActiveChapter(current);
                          }}
                          className="aspect-video w-full bg-[#0B1018] object-contain"
                        />
                      </div>

                      {project.videoChapters && project.videoChapters.length > 0 && (
                        <div>
                          <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7B8288]">
                            {lang === 'en' ? 'Jump to Demo Chapter' : 'Aller au chapitre'}
                          </div>
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                            {project.videoChapters.map((ch, i) => (
                              <button
                                key={ch.time}
                                type="button"
                                onClick={() => jumpToChapter(ch.time, i)}
                                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs transition ${
                                  activeChapter === i
                                    ? 'border-[#354E6E] bg-[#E6EBF1] text-[#101826] dark:border-[#7B97B8] dark:bg-[#222A3C] dark:text-white'
                                    : 'border-[#DCE1E8] bg-[#F7F8FA] text-[#2E3745] hover:border-[#B7BBC4] dark:border-[#2E3745] dark:bg-[#121926] dark:text-[#C5CAD3] dark:hover:border-[#354E6E]'
                                }`}
                              >
                                <span className="shrink-0 font-mono text-[10px] font-semibold text-[#354E6E] dark:text-[#8FA9C7]">
                                  {ch.display}
                                </span>
                                <span className="min-w-0 font-medium leading-tight">{ch.label[lang]}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-[#222A3C] bg-[#0E1624] p-4 dark:border-[#2E3745]">
                      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#8FA9C7]">
                        {UI_COPY.work.modalPipeline[lang]}
                      </div>
                      <GitOpsPipelineSvg />
                    </div>
                  )}
                </div>
              ) : gallery && gallery.length > 0 && currentSlide ? (
                <div className="space-y-3">
                  {currentSlide.interactive === 'strategy-graph' ? (
                    <div className="space-y-2">
                      <InteractiveStrategyGraph lang={lang} />
                      <div className="flex items-center justify-between px-1 text-xs text-[#222A3C] dark:text-[#C5CAD3]">
                        <span className="inline-flex items-center gap-2 font-medium">
                          <span className="rounded-full bg-[#E6EBF1] px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase text-[#222A3C] dark:bg-[#222A3C] dark:text-[#8FA9C7]">
                            Interactive
                          </span>
                          {currentSlide.caption[lang]}
                        </span>
                        <span className="font-mono text-[10px] text-[#7B8288]">
                          {slideIdx + 1} / {gallery.length}
                        </span>
                      </div>
                    </div>
                  ) : currentSlide.interactive === 'gitops-pipeline' ? (
                    <div className="space-y-2">
                      <div className="rounded-2xl border border-[#222A3C] bg-[#0E1624] p-5 dark:border-[#2E3745]">
                        <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8FA9C7]">
                          {UI_COPY.work.modalPipeline[lang]}
                        </div>
                        <GitOpsPipelineSvg />
                      </div>
                      <div className="flex items-center justify-between px-1 text-xs text-[#222A3C] dark:text-[#C5CAD3]">
                        <span className="inline-flex items-center gap-2 font-medium">
                          <span className="rounded-full bg-[#E6EBF1] px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase text-[#222A3C] dark:bg-[#222A3C] dark:text-[#8FA9C7]">
                            CI/CD Flow
                          </span>
                          {currentSlide.caption[lang]}
                        </span>
                        <span className="font-mono text-[10px] text-[#7B8288]">
                          {slideIdx + 1} / {gallery.length}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative overflow-hidden rounded-2xl border border-[#DCE1E8] bg-[#F1F3F6] dark:border-[#2E3745] dark:bg-[#0B1018]">
                      <div className="relative flex min-h-[200px] w-full items-center justify-center bg-[#F1F3F6] sm:min-h-[260px] dark:bg-[#090E17]">
                        {!slideLoaded && (
                          <div aria-hidden="true" className="absolute inset-0 skeleton-shimmer" />
                        )}
                        <img
                          key={currentSlide.src}
                          ref={mainImgRef}
                          src={currentSlide.src}
                          alt={currentSlide.caption[lang]}
                          decoding="async"
                          onLoad={() => setSlideLoaded(true)}
                          onError={() => setSlideLoaded(true)}
                          onClick={() => setLightboxOpen(true)}
                          title={lang === 'en' ? 'Click to zoom' : 'Cliquer pour zoomer'}
                          className={`relative z-[1] max-h-[58vh] w-full cursor-zoom-in object-contain transition-opacity duration-200 hover:opacity-95 ${
                            slideLoaded ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </div>
                      {gallery.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() => setSlideIdx((i) => (i - 1 + gallery.length) % gallery.length)}
                            aria-label="Previous slide"
                            className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#101826]/70 text-white shadow-lg backdrop-blur-md transition hover:bg-[#101826] sm:left-3 sm:h-9 sm:w-9 sm:bg-[#101826]/75"
                          >
                            <i className="fa-solid fa-chevron-left text-[10px] sm:text-xs" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setSlideIdx((i) => (i + 1) % gallery.length)}
                            aria-label="Next slide"
                            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#101826]/70 text-white shadow-lg backdrop-blur-md transition hover:bg-[#101826] sm:right-3 sm:h-9 sm:w-9 sm:bg-[#101826]/75"
                          >
                            <i className="fa-solid fa-chevron-right text-[10px] sm:text-xs" />
                          </button>
                        </>
                      )}
                      <div className="flex flex-col items-start gap-2 border-t border-[#DCE1E8] bg-[#F7F8FA] px-3 py-2.5 text-xs text-[#222A3C] sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-2 dark:border-[#2E3745] dark:bg-[#121926] dark:text-[#C5CAD3]">
                        <span className="min-w-0 leading-snug font-medium">{currentSlide.caption[lang]}</span>
                        <div className="flex w-full shrink-0 items-center justify-between gap-2.5 sm:w-auto sm:justify-end">
                          <button
                            type="button"
                            onClick={() => setLightboxOpen(true)}
                            aria-label={lang === 'en' ? 'Zoom image fullscreen' : 'Agrandir et zoomer l’image'}
                            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#DCE1E8] bg-white px-3 py-1 font-mono text-[10.5px] font-semibold text-[#101826] transition hover:border-[#354E6E] hover:bg-[#E6EBF1] sm:min-h-0 sm:px-2.5 dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#E2E7EE] dark:hover:border-[#7B97B8] dark:hover:bg-[#222A3C]"
                          >
                            <i className="fa-solid fa-magnifying-glass-plus text-[10px]" />
                            <span>Zoom</span>
                          </button>
                          <span className="font-mono text-[10px] text-[#7B8288]">
                            {slideIdx + 1} / {gallery.length}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Horizontally scrollable thumbnail slider (isolated from background Lenis!) */}
                  <div
                    ref={thumbStripRef}
                    data-lenis-prevent
                    onWheel={(e) => {
                      e.stopPropagation();
                      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                        e.currentTarget.scrollLeft += e.deltaY;
                        e.preventDefault();
                      }
                    }}
                    className="thumb-strip-scroll flex gap-2 overflow-x-auto overscroll-x-contain pb-2"
                  >
                    {gallery.map((g, i) => (
                      <button
                        key={`${project.id}-${lang}-${g.src}-${i}`}
                        data-thumb={i}
                        type="button"
                        onClick={() => setSlideIdx(i)}
                        className={`relative w-24 shrink-0 overflow-hidden rounded-xl border-2 transition sm:w-28 ${
                          i === slideIdx
                            ? 'border-[#101826] shadow-sm dark:border-[#7B97B8]'
                            : 'border-[#DCE1E8] opacity-70 hover:opacity-100 sm:border-transparent sm:opacity-65 dark:border-[#2E3745] sm:dark:border-transparent'
                        }`}
                      >
                        {g.interactive === 'gitops-pipeline' ? (
                          <div className="flex h-14 w-full flex-col items-center justify-center gap-1 bg-[#0E1624] px-2 text-center">
                            <i className="fa-solid fa-code-branch text-xs text-[#8FA9C7]" />
                            <span className="font-mono text-[8.5px] font-semibold uppercase tracking-wide text-[#E2E7EE]">
                              GitOps CI/CD
                            </span>
                          </div>
                        ) : (
                          <LazyThumbImage
                            src={g.src}
                            alt={g.caption[lang]}
                            stripRef={thumbStripRef}
                            stripVisible={stripVisible}
                            forceLoad={i === slideIdx}
                          />
                        )}
                        {g.interactive === 'strategy-graph' && (
                          <span className="absolute bottom-1 right-1 rounded bg-[#101826]/85 px-1.5 py-0.5 font-mono text-[8px] font-semibold uppercase text-cyan-300">
                            Interactive
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <ProjectVisual project={project} lang={lang} />
              )}
            </div>

            <p className="mt-5 text-justify text-sm leading-relaxed text-[#2E3745] sm:text-left dark:text-[#C5CAD3]">
              {project.summary[lang]}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#7B8288]">
                {UI_COPY.work.modalHighlights[lang]}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights[lang].map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#101826] dark:text-[#E2E7EE]">
                    <i className="fa-solid fa-circle-check mt-1 text-xs text-[#354E6E] dark:text-[#8FA9C7]" />
                    <span className="text-justify sm:text-left">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#DCE1E8] pt-5 dark:border-[#2E3745]">
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#7B8288]">
                {UI_COPY.work.modalStack[lang]}
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#DCE1E8] bg-[#F1F3F6] px-2.5 py-1 font-mono text-[11px] font-medium text-[#222A3C] dark:border-[#2E3745] dark:bg-[#161F2E] dark:text-[#E2E7EE]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.liveNote && (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#354E6E]/25 bg-[#E6EBF1] px-3.5 py-2.5 font-mono text-xs font-medium text-[#222A3C] dark:border-[#7B97B8]/30 dark:bg-[#1C2738] dark:text-[#C5D3E3]">
                <i className="fa-solid fa-file-signature text-[#354E6E] dark:text-[#8FA9C7]" />
                <span>{project.liveNote[lang]}</span>
              </div>
            )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>

    <AnimatePresence>
      {project && lightboxOpen && currentSlide && !currentSlide.interactive && (
        <motion.div
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={currentSlide.caption[lang]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => {
            if (dragRef.current.moved) {
              dragRef.current.moved = false;
              return;
            }
            setLightboxOpen(false);
          }}
          onWheel={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[90] flex flex-col bg-[#0B1018]/94 backdrop-blur-md"
        >
          {/* Top toolbar kept outside image viewport so controls never cover zoomed pixels */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B1018]/90 px-4 py-3 sm:px-6"
          >
            <div className="min-w-0">
              <div className="truncate font-mono text-[10.5px] uppercase tracking-wider text-[#8FA9C7]">
                {project.title}
                {gallery ? ` · ${slideIdx + 1} / ${gallery.length}` : ''}
              </div>
              <div className="truncate text-sm font-semibold text-white">
                {currentSlide.caption[lang]}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <div className="inline-flex items-center rounded-xl border border-white/15 bg-[#161F2E] p-0.5 text-white">
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => {
                      const next = clampZoom(z - 0.35);
                      if (next <= 1) setPan({ x: 0, y: 0 });
                      return next;
                    })
                  }
                  disabled={zoom <= 0.75}
                  aria-label={lang === 'en' ? 'Zoom out' : 'Dézoomer'}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-xs transition hover:bg-white/10 disabled:opacity-35"
                >
                  <i className="fa-solid fa-minus" />
                </button>
                <button
                  type="button"
                  onClick={resetZoom}
                  title={lang === 'en' ? 'Reset zoom (0)' : 'Réinitialiser (0)'}
                  className="min-w-[3.4rem] rounded-lg px-2 py-1 font-mono text-[11px] font-semibold text-[#E2E7EE] transition hover:bg-white/10"
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => clampZoom(z + 0.35))}
                  disabled={zoom >= 4}
                  aria-label={lang === 'en' ? 'Zoom in' : 'Zoomer'}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-xs transition hover:bg-white/10 disabled:opacity-35"
                >
                  <i className="fa-solid fa-plus" />
                </button>
              </div>

              <button
                type="button"
                onClick={resetZoom}
                aria-label={lang === 'en' ? 'Reset view' : 'Réinitialiser la vue'}
                title={lang === 'en' ? 'Reset view (0)' : 'Réinitialiser (0)'}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#161F2E] text-xs text-[#E2E7EE] transition hover:border-white/35 hover:text-white"
              >
                <i className="fa-solid fa-rotate-left" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={lang === 'en' ? 'Close zoom view' : 'Fermer le zoom'}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-sm text-white transition hover:bg-white/20"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
          </div>

          {/* Interactive zoom/pan canvas */}
          <div
            ref={lightboxViewportRef}
            onPointerDown={onLightboxPointerDown}
            onPointerMove={onLightboxPointerMove}
            onPointerUp={onLightboxPointerUp}
            onPointerCancel={onLightboxPointerUp}
            className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-4 select-none ${
              zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
            }`}
          >
            <img
              src={currentSlide.src}
              alt={currentSlide.caption[lang]}
              draggable={false}
              onClick={(e) => e.stopPropagation()}
              onDoubleClick={(e) => {
                e.stopPropagation();
                toggleDoubleClickZoom();
              }}
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              }}
              className={`max-h-[calc(100vh-140px)] max-w-[94vw] rounded-xl object-contain shadow-2xl will-change-transform ${
                isDragging ? '' : 'transition-transform duration-150 ease-out'
              }`}
            />

            {imageSlideIndices.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepImageSlide(-1);
                  }}
                  aria-label={lang === 'en' ? 'Previous image' : 'Image précédente'}
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#101826]/85 text-white shadow-xl backdrop-blur-md transition hover:bg-[#101826] sm:left-5"
                >
                  <i className="fa-solid fa-chevron-left text-sm" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepImageSlide(1);
                  }}
                  aria-label={lang === 'en' ? 'Next image' : 'Image suivante'}
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#101826]/85 text-white shadow-xl backdrop-blur-md transition hover:bg-[#101826] sm:right-5"
                >
                  <i className="fa-solid fa-chevron-right text-sm" />
                </button>
              </>
            )}
          </div>

          {/* Subtle bottom hint outside the image frame */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="shrink-0 border-t border-white/10 bg-[#0B1018]/90 px-4 py-2 text-center font-mono text-[10.5px] text-[#9FA6B0]"
          >
            {lang === 'en'
              ? 'Scroll or double-click to zoom · Drag to pan · Arrow keys to switch · Esc to close'
              : 'Molette ou double-clic pour zoomer · Glisser pour déplacer · Flèches pour changer · Échap pour fermer'}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
