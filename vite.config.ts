import { defineConfig } from 'vite';
import { renderPageShell } from './vendor/site-ui/build.mjs';
import { offlinePlugin } from './scripts/offline-plugin.ts';
export default defineConfig({
  base: '/totp/',
  plugins: [{name:'shared-site-shell',transformIndexHtml:{order:'pre',handler:html=>renderPageShell(html,'totp')}},offlinePlugin()],
});
