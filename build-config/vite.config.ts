import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** Inline the full React/Three.js app into a single offline HTML document. */
function singleFileOutput(): Plugin {
  return {
    name: 'car-crash-single-file-output',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const htmlAsset = Object.values(bundle).find(
        (item) => item.type === 'asset' && item.fileName === 'index.html'
      );
      if (!htmlAsset || htmlAsset.type !== 'asset') {
        throw new Error('Single-file build could not find dist/index.html');
      }

      const entry = Object.values(bundle).filter(
        (item) => item.type === 'chunk' && item.isEntry
      );
      if (entry.length !== 1 || entry[0].type !== 'chunk') {
        throw new Error('Expected one JavaScript entry chunk, found ' + entry.length);
      }
      if (entry[0].imports.length || entry[0].dynamicImports.length) {
        throw new Error('Code-split JavaScript remains; the offline HTML must be self-contained.');
      }

      let html = String(htmlAsset.source);
      const js = entry[0].code.replace(/<\/script/gi, '<\\/script');
      const jsTag = /<script\b(?=[^>]*\bsrc=["'][^"']+["'])[^>]*>\s*<\/script>/gi;
      const scriptTags = html.match(jsTag) || [];
      if (!scriptTags.length) throw new Error('Built HTML has no JavaScript entry tag.');
      if (scriptTags.some((tag) => !tag.includes(entry[0].fileName))) {
        throw new Error('Generated HTML contains a script tag that does not match the one bundled entry.');
      }
      let inlinedScript = false;
      const inlineScript = '<script type="module">' + js + '</script>';
      html = html.replace(jsTag, () => {
        if (inlinedScript) return '';
        inlinedScript = true;
        return inlineScript;
      });

      const cssAssets = Object.values(bundle).filter(
        (item) => item.type === 'asset' && item.fileName.endsWith('.css')
      );
      if (cssAssets.length > 1) {
        throw new Error('Expected one stylesheet, found ' + cssAssets.length);
      }
      for (const css of cssAssets) {
        if (css.type !== 'asset') continue;
        const cssText = String(css.source).replace(/<\/style/gi, '<\\/style');
        const cssLink = /<link\b(?=[^>]*\brel=["']stylesheet["'])[^>]*>/i;
        if (!cssLink.test(html)) throw new Error('Built HTML has no stylesheet link to inline.');
        html = html.replace(cssLink, '<style>' + cssText + '</style>');
        delete bundle[css.fileName];
      }

      html = html.replace(/<link\b(?=[^>]*\brel=["']modulepreload["'])[^>]*>/gi, '');
      const htmlTags = html.match(/<(?:script|link)\b[^>]*>/gi) || [];
      const linkedTags = htmlTags.filter((tag) => /\b(?:src|href)\s*=/i.test(tag));
      if (linkedTags.length) {
        throw new Error('External script or link references remain: ' + linkedTags.join(' | '));
      }
      htmlAsset.source = html;
      delete bundle[entry[0].fileName];
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), singleFileOutput()],
  resolve: { alias: { '@': path.resolve(projectRoot, '.') } },
  build: {
    minify: 'oxc',
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
