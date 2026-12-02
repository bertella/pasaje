import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode, isSsrBuild}) => {
  const env = loadEnv(mode, '.', '');
  const mapsApiKey =
    env.VITE_GOOGLE_MAPS_API_KEY ||
    env.GOOGLE_MAPS_API_KEY ||
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    '';

  const siteUrl = (
    env.SITE_URL ||
    env.VITE_SITE_URL ||
    process.env.SITE_URL ||
    process.env.VITE_SITE_URL ||
    'https://pasaje-lime.vercel.app'
  ).replace(/\/+$/, '');

  const gaMeasurementId =
    env.GA_MEASUREMENT_ID ||
    env.VITE_GA_MEASUREMENT_ID ||
    process.env.GA_MEASUREMENT_ID ||
    process.env.VITE_GA_MEASUREMENT_ID ||
    '';

  return {
    define: {
      __GMP_API_KEY__: JSON.stringify(mapsApiKey),
      __SITE_URL__: JSON.stringify(siteUrl),
      __GA_MEASUREMENT_ID__: JSON.stringify(gaMeasurementId),
    },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-site-url-html',
        transformIndexHtml(html) {
          return html.replace(/__SITE_URL__/g, siteUrl);
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error || isSsrBuild) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: isSsrBuild
      ? undefined
      : {
          rollupOptions: {
            output: {
              manualChunks(id: string) {
                if (
                  id.includes('node_modules/react/') ||
                  id.includes('node_modules/react-dom/')
                ) {
                  return 'react-vendor';
                }
                if (id.includes('node_modules/lucide-react/')) {
                  return 'icons';
                }
                return undefined;
              },
            },
          },
        },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
