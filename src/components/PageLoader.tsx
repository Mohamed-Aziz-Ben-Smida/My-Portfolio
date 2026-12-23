import { AnimatePresence, motion } from 'framer-motion';
import { Lang } from '../data/portfolio';

export function PageLoader({ visible, lang }: { visible: boolean; lang: Lang }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } }}
          role="status"
          aria-live="polite"
          aria-label={lang === 'en' ? 'Loading portfolio' : 'Chargement du portfolio'}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F1F3F6] px-6 dark:bg-[#0B1018]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#B7BBC4]/80 bg-[#7B8288] shadow-2xl shadow-[#101826]/20 dark:border-[#7B97B8]/45 dark:bg-[#161F2E]">
              <img
                src="/assets/portrait.webp"
                alt="Mohamed Aziz Ben Smida"
                className="h-full w-full rounded-2xl object-cover object-top"
              />
              <span className="pointer-events-none absolute -inset-1.5 rounded-[20px] border border-[#354E6E]/25 animate-pulse dark:border-[#7B97B8]/35" />
            </div>

            <div className="mt-5 font-display text-lg font-bold tracking-tight text-[#101826] dark:text-[#F2F4F7]">
              Mohamed Aziz Ben Smida
            </div>
            <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5A626D] dark:text-[#8FA9C7]">
              {lang === 'en' ? 'Initializing 3D Portfolio' : 'Initialisation du portfolio'}
            </div>

            <div className="mt-6 h-[2.5px] w-48 overflow-hidden rounded-full bg-[#DCE1E8] dark:bg-[#222A3C]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.95, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#101826] via-[#354E6E] to-[#7B8288] dark:from-[#7B97B8] dark:via-[#F2F4F7] dark:to-[#7B97B8]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
