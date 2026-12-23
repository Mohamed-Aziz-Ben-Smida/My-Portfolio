import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface PortraitOrbitCanvasProps {
  theme: 'light' | 'dark';
  isSmiling: boolean;
  onPortraitShift?: (x: number, y: number) => void;
  onError?: () => void;
}

/**
 * Lazy-loaded Three.js WebGL orbital ring & particle aura behind the portrait.
 * - Automatically pauses rendering when scrolled off-screen or when the tab is hidden.
 * - Uses lighter geometry & pixelRatio=1 on mobile/coarse-pointer devices for smooth 60fps scrolling.
 * - Full desktop quality (DPR up to 2, 120-segment rings, 72 particles, cursor parallax) preserved.
 */
export default function PortraitOrbitCanvas({
  theme,
  isSmiling,
  onPortraitShift,
  onError,
}: PortraitOrbitCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  const shiftRef = useRef(onPortraitShift);
  const errorRef = useRef(onError);
  const materialsRef = useRef<{
    ringOuter: THREE.MeshBasicMaterial | null;
    ringInner: THREE.MeshBasicMaterial | null;
    geoWire: THREE.LineBasicMaterial | null;
    particles: THREE.PointsMaterial | null;
    rimGlow: THREE.MeshBasicMaterial | null;
  }>({ ringOuter: null, ringInner: null, geoWire: null, particles: null, rimGlow: null });

  themeRef.current = theme;
  shiftRef.current = onPortraitShift;
  errorRef.current = onError;

  useEffect(() => {
    const mats = materialsRef.current;
    const isDark = theme === 'dark';
    mats.ringOuter?.color.set(isSmiling ? (isDark ? 0x93b8e8 : 0x2563eb) : (isDark ? 0x7b97b8 : 0x354e6e));
    if (mats.ringOuter) mats.ringOuter.opacity = isSmiling ? (isDark ? 0.52 : 0.36) : (isDark ? 0.36 : 0.24);
    mats.ringInner?.color.set(isDark ? 0xb7bbc4 : 0x222a3c);
    if (mats.ringInner) mats.ringInner.opacity = isSmiling ? (isDark ? 0.38 : 0.24) : (isDark ? 0.26 : 0.16);
    mats.geoWire?.color.set(isSmiling ? (isDark ? 0x93b8e8 : 0x354e6e) : (isDark ? 0x8fa9c7 : 0x7b8288));
    if (mats.geoWire) mats.geoWire.opacity = isSmiling ? (isDark ? 0.26 : 0.2) : (isDark ? 0.18 : 0.14);
    mats.particles?.color.set(isSmiling ? (isDark ? 0xb7d4f5 : 0x354e6e) : (isDark ? 0x9eb8d6 : 0x222a3c));
    if (mats.particles) mats.particles.opacity = isSmiling ? (isDark ? 0.78 : 0.52) : (isDark ? 0.58 : 0.34);
    mats.rimGlow?.color.set(isSmiling ? (isDark ? 0x2e4a6f : 0xcbd8ea) : (isDark ? 0x354e6e : 0xb7bbc4));
    if (mats.rimGlow) mats.rimGlow.opacity = isSmiling ? (isDark ? 0.38 : 0.36) : (isDark ? 0.28 : 0.24);
  }, [theme, isSmiling]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const isMobileLike =
      window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobileLike,
        powerPreference: isMobileLike ? 'low-power' : 'high-performance',
      });
    } catch {
      errorRef.current?.();
      return;
    }

    const width = Math.max(host.clientWidth, 300);
    const height = Math.max(host.clientHeight, 300);
    renderer.setPixelRatio(isMobileLike ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.04, 6.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const isDark = themeRef.current === 'dark';

    // 1. Soft atmospheric backdrop halo disk behind cutout
    const rimGeo = new THREE.CircleGeometry(1.76, isMobileLike ? 36 : 64);
    const rimGlow = new THREE.MeshBasicMaterial({
      color: isDark ? 0x354e6e : 0xb7bbc4,
      transparent: true,
      opacity: isDark ? 0.28 : 0.24,
      depthWrite: false,
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimGlow);
    rimMesh.position.set(0, 0.08, -0.75);
    rootGroup.add(rimMesh);

    // 2. Two tilted minimalist orbital rings
    const ringOuterGeo = new THREE.TorusGeometry(2.04, 0.012, isMobileLike ? 8 : 12, isMobileLike ? 64 : 120);
    const ringOuter = new THREE.MeshBasicMaterial({
      color: isDark ? 0x7b97b8 : 0x354e6e,
      transparent: true,
      opacity: isDark ? 0.36 : 0.24,
      depthWrite: false,
    });
    const ringOuterMesh = new THREE.Mesh(ringOuterGeo, ringOuter);
    ringOuterMesh.position.set(0, 0.05, -0.62);
    ringOuterMesh.rotation.set(1.18, 0.34, 0.2);
    rootGroup.add(ringOuterMesh);

    const ringInnerGeo = new THREE.TorusGeometry(1.66, 0.009, isMobileLike ? 6 : 10, isMobileLike ? 52 : 96);
    const ringInner = new THREE.MeshBasicMaterial({
      color: isDark ? 0xb7bbc4 : 0x222a3c,
      transparent: true,
      opacity: isDark ? 0.26 : 0.16,
      depthWrite: false,
    });
    const ringInnerMesh = new THREE.Mesh(ringInnerGeo, ringInner);
    ringInnerMesh.position.set(0, 0.08, -0.45);
    ringInnerMesh.rotation.set(-0.92, 0.55, 0.45);
    rootGroup.add(ringInnerMesh);

    // 3. Geometric wireframe polyhedron behind shoulders
    const icoGeo = new THREE.IcosahedronGeometry(1.9, 1);
    const wireEdges = new THREE.EdgesGeometry(icoGeo);
    const geoWire = new THREE.LineBasicMaterial({
      color: isDark ? 0x8fa9c7 : 0x7b8288,
      transparent: true,
      opacity: isDark ? 0.18 : 0.14,
      depthWrite: false,
    });
    const wireMesh = new THREE.LineSegments(wireEdges, geoWire);
    wireMesh.position.set(0, 0.08, -0.95);
    rootGroup.add(wireMesh);

    // 4. Floating depth particle aura
    const particleCount = isMobileLike ? 38 : 72;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + Math.random() * 0.4;
      const radius = 1.48 + Math.random() * 0.88;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.92;
      positions[i * 3 + 2] = -0.3 + (Math.random() - 0.5) * 1.1;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: isDark ? 0x9eb8d6 : 0x222a3c,
      size: 0.046,
      transparent: true,
      opacity: isDark ? 0.58 : 0.34,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const particlePoints = new THREE.Points(particleGeo, particlesMat);
    rootGroup.add(particlePoints);

    materialsRef.current = { ringOuter, ringInner, geoWire, particles: particlesMat, rimGlow };

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      target.x = Math.max(-1, Math.min(1, nx));
      target.y = Math.max(-1, Math.min(1, ny));
    };
    if (hasFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    const onResize = () => {
      if (!host) return;
      const w = Math.max(host.clientWidth, 300);
      const h = Math.max(host.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(host);

    const startTime = performance.now();
    let rafId = 0;
    let inView = true;
    let tabVisible = document.visibilityState === 'visible';
    let lastMobileDraw = 0;

    const renderFrame = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;

      rootGroup.rotation.y = current.x * 0.14 + Math.sin(elapsed * 0.5) * 0.025;
      rootGroup.rotation.x = current.y * 0.09 + Math.cos(elapsed * 0.45) * 0.015;
      ringOuterMesh.rotation.z = elapsed * 0.14;
      ringOuterMesh.rotation.y = 0.34 + current.x * 0.18;
      ringInnerMesh.rotation.z = -elapsed * 0.18;
      ringInnerMesh.rotation.x = -0.92 + current.y * 0.16;
      wireMesh.rotation.y = elapsed * 0.08 + current.x * 0.12;
      wireMesh.rotation.x = elapsed * 0.05;
      particlePoints.rotation.y = -elapsed * 0.06 + current.x * 0.1;
      particlePoints.rotation.z = elapsed * 0.025;

      if (hasFinePointer && shiftRef.current) {
        const pxX = current.x * 6;
        const pxY = current.y * 4 + Math.sin(elapsed * 0.85) * 2.5;
        shiftRef.current(pxX, pxY);
      }

      renderer.render(scene, camera);
    };

    const animate = (now: number) => {
      if (!inView || !tabVisible) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animate);
      // Throttle mobile orbital background to ~30fps so scroll gestures keep full GPU headroom
      if (isMobileLike && now - lastMobileDraw < 32) return;
      lastMobileDraw = now;
      renderFrame(now);
    };

    const syncLoop = () => {
      if (inView && tabVisible && rafId === 0) {
        rafId = requestAnimationFrame(animate);
      } else if ((!inView || !tabVisible) && rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    // Draw one crisp initial frame right away
    renderFrame(performance.now());

    const visibilityObs = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        syncLoop();
      },
      { rootMargin: '120px 0px', threshold: 0 }
    );
    visibilityObs.observe(host);

    const onVisibility = () => {
      tabVisible = document.visibilityState === 'visible';
      syncLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    syncLoop();

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      visibilityObs.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      if (hasFinePointer) window.removeEventListener('pointermove', onPointerMove);
      resizeObs.disconnect();

      rimGeo.dispose();
      rimGlow.dispose();
      ringOuterGeo.dispose();
      ringOuter.dispose();
      ringInnerGeo.dispose();
      ringInner.dispose();
      icoGeo.dispose();
      wireEdges.dispose();
      geoWire.dispose();
      particleGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
      materialsRef.current = { ringOuter: null, ringInner: null, geoWire: null, particles: null, rimGlow: null };
    };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute -inset-4 z-0" />;
}
