export interface PwaSyncState {
  isOffline: boolean;
  justCameOnline: boolean;
  updateReadyVersion: string | null;
  applyingUpdate: boolean;
}

const CHANNEL_NAME = 'portfolio-sync';
const STORAGE_KEY = 'portfolio:sync-event';
const VERSION_CHECK_INTERVAL_MS = 5 * 60 * 1000;

const SHELL_PREFIX = 'portfolio-shell-';

let activeRegistration: ServiceWorkerRegistration | null = null;
let reloadPending = false;
let didReload = false;
let fallbackReloadTimer: number | undefined;
let broadcast: BroadcastChannel | null = null;

function triggerReloadOnce() {
  if (didReload) return;
  didReload = true;
  if (fallbackReloadTimer !== undefined) {
    window.clearTimeout(fallbackReloadTimer);
    fallbackReloadTimer = undefined;
  }
  window.location.reload();
}

async function clearOldShellCacheAndReload() {
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key === `${SHELL_PREFIX}${__APP_VERSION__}`)
          .map((key) => caches.delete(key))
      );
    }
  } catch {
    // Proceed with reload even if Cache API is unavailable
  }
  triggerReloadOnce();
}

function broadcastMessage(payload: { type: string; version?: string }) {
  try {
    broadcast?.postMessage(payload);
  } catch {
    // Ignore BroadcastChannel errors on restricted browsers
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...payload, ts: Date.now() }));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function applyPendingUpdate(setApplying?: () => void) {
  if (reloadPending) return;
  setApplying?.();
  reloadPending = true;

  if (activeRegistration?.waiting) {
    activeRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
    broadcastMessage({ type: 'RELOAD_ALL' });
    // Safety fallback: never leave the spinner stuck if controllerchange does not fire
    fallbackReloadTimer = window.setTimeout(() => {
      void clearOldShellCacheAndReload();
    }, 1000);
    return;
  }

  broadcastMessage({ type: 'RELOAD_ALL' });
  void clearOldShellCacheAndReload();
}

export function initPwaSync(onStateChange: (next: Partial<PwaSyncState>) => void): () => void {
  // Never register SW during Vite HMR dev server; clear any stale dev registration if present
  if (!import.meta.env.PROD) {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then((regs) => {
        for (const r of regs) r.unregister();
      });
    }
    return () => {};
  }

  let disposed = false;
  let onlineToastTimer: number | undefined;
  let wasOffline = !navigator.onLine;
  onStateChange({ isOffline: wasOffline });

  const base = import.meta.env.BASE_URL || '/';
  const swUrl = `${base}sw.js`;
  const versionUrl = `${base}app-version.json`;

  const triggerUpdateToast = (version: string) => {
    if (disposed) return;
    onStateChange({ updateReadyVersion: version });
  };

  const handleExternalEvent = (msg: { type?: string; version?: string } | null) => {
    if (!msg || disposed) return;
    if (msg.type === 'UPDATE_READY' && msg.version && msg.version !== __APP_VERSION__) {
      triggerUpdateToast(msg.version);
    }
    if (msg.type === 'RELOAD_ALL') {
      triggerReloadOnce();
    }
  };

  try {
    broadcast = new BroadcastChannel(CHANNEL_NAME);
    broadcast.onmessage = (e) => handleExternalEvent(e.data);
  } catch {
    broadcast = null;
  }

  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY || !e.newValue) return;
    try {
      handleExternalEvent(JSON.parse(e.newValue));
    } catch {
      // Ignore malformed payloads
    }
  };
  window.addEventListener('storage', onStorage);

  const markOnline = () => {
    onStateChange({ isOffline: false });
    if (wasOffline) {
      onStateChange({ justCameOnline: true });
      window.clearTimeout(onlineToastTimer);
      onlineToastTimer = window.setTimeout(() => {
        if (!disposed) onStateChange({ justCameOnline: false });
      }, 3200);
    }
    wasOffline = false;
  };

  const checkForUpdate = async () => {
    if (disposed) return;
    if (!navigator.onLine) {
      wasOffline = true;
      onStateChange({ isOffline: true, justCameOnline: false });
      return;
    }
    const ctrl = new AbortController();
    const timeoutId = window.setTimeout(() => ctrl.abort(), 8000);
    try {
      const res = await fetch(`${versionUrl}?t=${Date.now()}`, {
        cache: 'no-store',
        signal: ctrl.signal,
      });
      if (disposed || !res.ok) return;
      if (wasOffline) markOnline();
      const data = (await res.json()) as { version?: string };
      if (data.version && data.version !== __APP_VERSION__) {
        // Trigger SW update so the new build caches in background; toast shows once installed & waiting
        await activeRegistration?.update();
        if (activeRegistration?.waiting) {
          triggerUpdateToast(data.version);
          broadcastMessage({ type: 'UPDATE_READY', version: data.version });
        }
      }
    } catch (err) {
      // Never flag offline on an aborted / cancelled / unmounted fetch (fixes false-positive pill)
      if (
        disposed ||
        ctrl.signal.aborted ||
        (err instanceof Error && err.name === 'AbortError')
      ) {
        return;
      }
      if (!navigator.onLine || err instanceof TypeError) {
        wasOffline = true;
        onStateChange({ isOffline: true, justCameOnline: false });
      }
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const onOnline = () => {
    markOnline();
    checkForUpdate();
  };

  const onOffline = () => {
    wasOffline = true;
    onStateChange({ isOffline: true, justCameOnline: false });
  };

  const onVisibility = () => {
    if (document.visibilityState === 'visible') {
      checkForUpdate();
    }
  };

  window.addEventListener('online', onOnline);
  window.addEventListener('offline', onOffline);
  document.addEventListener('visibilitychange', onVisibility);

  const onControllerChange = () => {
    if (reloadPending) {
      triggerReloadOnce();
    }
  };

  const onSwMessage = (event: MessageEvent) => {
    if (!event.data || disposed) return;
    if (event.data.type === 'PORTFOLIO_ACTIVATED' && event.data.version && event.data.version !== __APP_VERSION__) {
      if (reloadPending) {
        triggerReloadOnce();
        return;
      }
      triggerUpdateToast(event.data.version);
    }
  };

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);
    navigator.serviceWorker.addEventListener('message', onSwMessage);

    navigator.serviceWorker
      .register(swUrl, { scope: base })
      .then((reg) => {
        if (disposed) return;
        activeRegistration = reg;

        if (reg.waiting && navigator.serviceWorker.controller) {
          triggerUpdateToast('new');
          broadcastMessage({ type: 'UPDATE_READY', version: 'new' });
        }

        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              triggerUpdateToast('new');
              broadcastMessage({ type: 'UPDATE_READY', version: 'new' });
            }
          });
        });
      })
      .catch(() => {
        // SW unsupported or blocked (e.g., private browsing restriction)
      });
  }

  const initialTimer = window.setTimeout(checkForUpdate, 2200);
  const pollTimer = window.setInterval(() => {
    if (document.visibilityState === 'visible') checkForUpdate();
  }, VERSION_CHECK_INTERVAL_MS);

  return () => {
    disposed = true;
    window.clearTimeout(initialTimer);
    window.clearTimeout(onlineToastTimer);
    if (fallbackReloadTimer !== undefined) {
      window.clearTimeout(fallbackReloadTimer);
      fallbackReloadTimer = undefined;
    }
    window.clearInterval(pollTimer);
    window.removeEventListener('online', onOnline);
    window.removeEventListener('offline', onOffline);
    window.removeEventListener('storage', onStorage);
    document.removeEventListener('visibilitychange', onVisibility);
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
      navigator.serviceWorker.removeEventListener('message', onSwMessage);
    }
    broadcast?.close();
    broadcast = null;
  };
}
