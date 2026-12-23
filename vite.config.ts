import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const isGhPages = process.env.GITHUB_PAGES === 'true';
const base = isGhPages ? '/My-Portfolio/' : '/';
const buildVersion =
  process.env.BUILD_VERSION ||
  `${Date.now().toString(36)}-${crypto.randomBytes(4).toString('hex')}`;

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

/**
 * Emits `dist/app-version.json` containing the build version + shell precache list
 * and stamps the exact same version into `dist/sw.js` so deploys propagate cleanly.
 */
function offlineManifestPlugin(version: string): Plugin {
  let outDir = 'dist';
  return {
    name: 'offline-manifest-plugin',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const assetsDir = path.join(outDir, 'assets');
      const shellAssets: string[] = [];

      if (fs.existsSync(assetsDir)) {
        for (const file of fs.readdirSync(assetsDir)) {
          if (/\.(js|css|woff2)$/i.test(file)) {
            shellAssets.push(`./assets/${file}`);
          }
        }
      }

      const heroMedia = [
        './favicon.png',
        './assets/portrait.webp',
        './assets/portrait-cutout.webp',
        './assets/portrait-smiling-cutout.webp',
      ].filter((rel) => fs.existsSync(path.join(outDir, rel.replace(/^\.\//, ''))));

      const precache = ['./', './index.html', ...heroMedia, ...shellAssets.sort()];
      const manifest = {
        version,
        builtAt: new Date().toISOString(),
        precache,
      };
      fs.writeFileSync(path.join(outDir, 'app-version.json'), JSON.stringify(manifest, null, 2), 'utf8');

      const swPath = path.join(outDir, 'sw.js');
      if (fs.existsSync(swPath)) {
        const swContent = fs.readFileSync(swPath, 'utf8');
        fs.writeFileSync(swPath, swContent.replace(/__APP_VERSION__/g, version), 'utf8');
      }
    },
  };
}

export default defineConfig({
  base,
  define: {
    __APP_VERSION__: JSON.stringify(buildVersion),
  },
  plugins: [prefixBasePaths(base), react(), tailwindcss(), offlineManifestPlugin(buildVersion)],
  server: {
    port: 5173,
    host: '127.0.0.1',
    open: false,
  },
});
