import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Skeleton } from './Skeleton';

const PortraitOrbitCanvas = lazy(() => import('./PortraitOrbitCanvas'));

interface PortraitThreeStageProps {
  theme: 'light' | 'dark';
  src?: string;
  smilingSrc?: string;
  isSmiling?: boolean;
  onReady?: () => void;
}

/**
 * High-sharpness hybrid portrait stage:
 * - Foreground transparent cutout WebPs render immediately as native DOM <img> layers
 *   (no blocking wait on Three.js bundle!).
 * - Background Three.js WebGL orbital rings load lazily in a separate chunk so mobile
 *   first paint stays fast and scroll stays buttery smooth.
 */
export function PortraitThreeStage({
  theme,
  src = '/assets/portrait-cutout.webp',
  smilingSrc = '/assets/portrait-smiling-cutout.webp',
  isSmiling = false,
  onReady,
}: PortraitThreeStageProps) {
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const [imgReady, setImgReady] = useState(false);
  const [mountCanvas, setMountCanvas] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    if (portraitImgRef.current?.complete && portraitImgRef.current.naturalWidth > 0) {
      setImgReady(true);
      onReadyRef.current?.();
    }
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setWebglFailed(true);
      return;
    }
    const timer = window.setTimeout(() => setMountCanvas(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  const handlePortraitShift = useCallback((pxX: number, pxY: number) => {
    if (portraitWrapRef.current) {
      portraitWrapRef.current.style.transform = `translate3d(${pxX.toFixed(2)}px, ${pxY.toFixed(2)}px, 0)`;
    }
  }, []);

  return (
    <div className="relative aspect-[896/902] w-full select-none">
      {/* Independent structural portrait skeleton until crisp native WebP is decoded */}
      {!imgReady && (
        <div className="pointer-events-none absolute inset-0 z-20">
          <Skeleton variant="hero-portrait" label="Loading portrait" />
        </div>
      )}

      {/* Layer 0: Lazy-loaded Three.js 3D orbital rings & particle aura */}
      {mountCanvas && !webglFailed && (
        <Suspense fallback={null}>
          <PortraitOrbitCanvas
            theme={theme}
            isSmiling={isSmiling}
            onPortraitShift={handlePortraitShift}
            onError={() => setWebglFailed(true)}
          />
        </Suspense>
      )}

      {/* Layer 1: Native razor-sharp cutout portrait */}
      <div
        ref={portraitWrapRef}
        className={`relative z-10 flex h-full w-full items-end justify-center transition-opacity duration-500 ${
          imgReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <img
          ref={portraitImgRef}
          src={src}
          alt="Mohamed Aziz Ben Smida portrait"
          width={896}
          height={902}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          onLoad={() => {
            setImgReady(true);
            onReadyRef.current?.();
          }}
          onError={() => {
            setImgReady(true);
            onReadyRef.current?.();
          }}
          className="h-full w-full object-contain object-bottom"
        />
        <img
          src={smilingSrc}
          alt="Mohamed Aziz Ben Smida smiling portrait"
          width={896}
          height={902}
          loading="lazy"
          decoding="async"
          aria-hidden={!isSmiling}
          className={`pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom transition-opacity duration-500 ease-out ${
            isSmiling ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    </div>
  );
}
