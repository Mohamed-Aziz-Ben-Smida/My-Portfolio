import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const isGhPages = process.env.GITHUB_PAGES === 'true';
const base = isGhPages ? '/My-Portfolio/' : '/';

/**
 * Automatically prefixes root-relative /assets/ and /cv/ paths with Vite's `base`
 * when deploying to a GitHub Pages subpath (e.g. /My-Portfolio/).
 */
function prefixBasePaths(targetBase: string): Plugin {
  return {
    name: 'prefix-base-paths',
    enforce: 'pre',
    transform(code, id) {
      if (targetBase === '/' || !/\.(ts|tsx|js|jsx|css)$/.test(id) || id.includes('node_modules')) {
        return null;
      }
      const cleanBase = targetBase.endsWith('/') ? targetBase : `${targetBase}/`;
      const updated = code.replace(/(["'`])\/(assets|cv)\//g, `$1${cleanBase}$2/`);
      return updated === code ? null : { code: updated, map: null };
    },
  };
}

export default defineConfig({
  base,
  plugins: [prefixBasePaths(base), react(), tailwindcss()],
  server: {
    port: 5173,
    host: '127.0.0.1',
    open: false,
  },
});
