import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lang } from '../data/portfolio';
import { applyPendingUpdate, initPwaSync, PwaSyncState } from '../lib/pwaSync';

export function OfflineSyncBanner({ lang }: { lang: Lang }) {
  const [state, setState] = useState<PwaSyncState>({
    isOffline: false,
    justCameOnline: false,
    updateReadyVersion: null,
    applyingUpdate: false,
  });

  useEffect(() => {
    return initPwaSync((patch) => {
      setState((prev) => ({ ...prev, ...patch }));
    });
  }, []);

  const showUpdate = Boolean(state.updateReadyVersion);
  const showOffline = state.isOffline && !showUpdate;
  const showBackOnline = state.justCameOnline && !showOffline && !showUpdate;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-[90] flex justify-center px-3 sm:px-4 md:bottom-4"
    >
      <AnimatePresence mode="wait">
        {showUpdate && (
          <motion.div
            key="update"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto flex max-w-full items-center gap-2 rounded-2xl border border-[#354E6E]/45 bg-[#101826] px-3.5 py-2.5 text-xs text-white shadow-2xl shadow-[#101826]/35 sm:gap-3 sm:px-4 md:bg-[#101826]/95 md:backdrop-blur-xl dark:border-[#7B97B8]/50 dark:bg-[#F2F4F7] md:dark:bg-[#F2F4F7]/95 dark:text-[#101826]"
          >
            <i
              className={`fa-solid fa-arrows-rotate shrink-0 text-[11px] text-[#93B8E8] dark:text-[#354E6E] ${
                state.applyingUpdate ? 'animate-spin' : ''
              }`}
            />
            <span className="truncate font-medium">
              {lang === 'en' ? 'New version available' : 'Nouvelle version disponible'}
            </span>
            <button
              type="button"
              disabled={state.applyingUpdate}
              onClick={() => applyPendingUpdate(() => setState((s) => ({ ...s, applyingUpdate: true })))}
              className="shrink-0 whitespace-nowrap rounded-xl bg-white px-3 py-1 font-semibold text-[#101826] transition hover:bg-[#E6EBF1] disabled:cursor-wait disabled:opacity-80 dark:bg-[#101826] dark:text-white dark:hover:bg-[#222A3C]"
            >
              {state.applyingUpdate
                ? lang === 'en'
                  ? 'Updating...'
                  : 'Mise à jour...'
                : lang === 'en'
                  ? 'Update'
                  : 'Actualiser'}
            </button>
            {!state.applyingUpdate && (
              <button
                type="button"
                aria-label={lang === 'en' ? 'Dismiss update notice' : 'Fermer'}
                onClick={() => setState((s) => ({ ...s, updateReadyVersion: null }))}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[#9FA6B0] transition hover:bg-white/10 hover:text-white dark:text-[#5A626D] dark:hover:bg-[#101826]/10 dark:hover:text-[#101826]"
              >
                <i className="fa-solid fa-xmark text-[10px]" />
              </button>
            )}
          </motion.div>
        )}

        {showOffline && (
          <motion.div
            key="offline"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#354E6E]/40 bg-[#101826] px-4 py-2 text-xs font-medium text-white shadow-xl md:bg-[#101826]/95 md:backdrop-blur-xl dark:border-[#7B97B8]/40 dark:bg-[#161F2E] md:dark:bg-[#161F2E]/95"
          >
            <i className="fa-solid fa-cloud-arrow-down text-[11px] text-[#93B8E8]" />
            <span>
              {lang === 'en'
                ? 'Offline mode · Viewing saved copy'
                : 'Mode hors ligne · Version enregistrée'}
            </span>
          </motion.div>
        )}

        {showBackOnline && (
          <motion.div
            key="online"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto flex items-center gap-2 rounded-full border border-[#354E6E]/35 bg-white px-4 py-2 text-xs font-semibold text-[#101826] shadow-xl md:bg-white/95 md:backdrop-blur-xl dark:border-[#7B97B8]/40 dark:bg-[#161F2E] md:dark:bg-[#161F2E]/95 dark:text-[#F2F4F7]"
          >
            <i className="fa-solid fa-circle-check text-[11px] text-[#15803D] dark:text-[#4ADE80]" />
            <span>
              {lang === 'en' ? 'Back online · Up to date' : 'De retour en ligne · À jour'}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
