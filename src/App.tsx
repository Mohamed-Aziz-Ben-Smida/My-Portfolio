import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { Lang, ProjectItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { BentoOverview } from './components/BentoOverview';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ProjectModal } from './components/ProjectModal';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { CredentialsBento } from './components/CredentialsBento';
import { ContactFooter } from './components/ContactFooter';
import { PageLoader } from './components/PageLoader';
import { DeferredSection } from './components/Skeleton';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSection, setActiveSection] = useState('');
  const [fontsReady, setFontsReady] = useState(false);
  const [portraitReady, setPortraitReady] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const handlePortraitReady = useCallback(() => {
    setPortraitReady(true);
  }, []);

  // Wait for fonts + portrait readiness (safety cap at 950ms so splash never blocks visitors)
  useEffect(() => {
    let active = true;
    const capTimer = window.setTimeout(() => {
      if (active) setPageLoading(false);
    }, 950);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsReady(true);
      });
    } else {
      setFontsReady(true);
    }

    return () => {
      active = false;
      window.clearTimeout(capTimer);
    };
  }, []);

  useEffect(() => {
    if (fontsReady && portraitReady) {
      const t = window.setTimeout(() => setPageLoading(false), 180);
      return () => window.clearTimeout(t);
    }
  }, [fontsReady, portraitReady]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  // Freeze background Lenis smooth scrolling while a project modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject]);

  useEffect(() => {
    const ids = ['technologies', 'overview', 'work', 'experience', 'credentials', 'contact'];
    const onScroll = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
        return;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        setActiveSection('contact');
        return;
      }
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = 'technologies';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <PageLoader visible={pageLoading} lang={lang} />

      <div className="relative min-h-screen bg-[#F1F3F6] text-[#101826] transition-colors duration-300 dark:bg-[#0B1018] dark:text-[#F2F4F7]">
        {/* Scroll progress hairline in portrait palette */}
        <motion.div
          style={{ scaleX, transformOrigin: 'left' }}
          className="fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-gradient-to-r from-[#101826] via-[#354E6E] to-[#7B8288] dark:from-[#7B97B8] dark:via-[#B7BBC4] dark:to-[#F2F4F7]"
        />

        {/* Ambient dot grid & studio-gray/navy diffused light */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="bg-grid absolute inset-0 opacity-65 dark:opacity-40" />
          <div className="aurora-blob absolute -left-32 top-10 h-[440px] w-[440px] rounded-full bg-[#B7BBC4]/40 blur-[130px] dark:bg-[#222A3C]/45" />
          <div className="aurora-blob-alt absolute -right-24 top-[24%] h-[480px] w-[480px] rounded-full bg-[#7B8288]/25 blur-[130px] dark:bg-[#354E6E]/28" />
          <div className="aurora-blob absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-[#CBD3DC]/40 blur-[130px] dark:bg-[#101826]/60" />
        </div>

        <Navbar
          lang={lang}
          setLang={setLang}
          theme={theme}
          setTheme={setTheme}
          activeSection={activeSection}
        />

        <main>
          <Hero lang={lang} theme={theme} onPortraitReady={handlePortraitReady} />
          <TechMarquee lang={lang} />
          <DeferredSection id="overview" variant="bento-overview" lang={lang}>
            <BentoOverview lang={lang} />
          </DeferredSection>
          <DeferredSection id="work" variant="project-grid" lang={lang}>
            <ProjectShowcase lang={lang} onSelect={setSelectedProject} />
          </DeferredSection>
          <DeferredSection id="experience" variant="experience-list" lang={lang}>
            <ExperienceTimeline lang={lang} />
          </DeferredSection>
          <DeferredSection id="credentials" variant="credentials-grid" lang={lang}>
            <CredentialsBento lang={lang} />
          </DeferredSection>
        </main>

        <DeferredSection id="contact" variant="contact-footer" lang={lang}>
          <ContactFooter lang={lang} />
        </DeferredSection>

        <ProjectModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
