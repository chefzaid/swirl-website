import { devContact } from './server/dev-contact.mjs';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/postcss';
import { siteConfig } from './data/site.ts';
import { helpLinks } from './lib/help-links.mjs';
export default defineConfig({
  site: siteConfig.origin,
  trailingSlash: 'always',
  outDir: './dist/client',
  integrations: [react()],
  // Help pages (.help/) link to each other by .md path; their code blocks stay
  // unhighlighted, which keeps inline styles out of the CSP.
  markdown: { syntaxHighlight: false, remarkPlugins: [helpLinks] },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'none'",
        "object-src 'none'",
        // Odoo Live Chat runs in a frame on Odoo's origin
        // (components/ChatLauncher.tsx), outside this page's policy.
        `frame-src ${siteConfig.odooOrigin}`,
        "connect-src 'self'",
        "form-action 'self'",
        "img-src 'self' data:",
        "font-src 'self' data:",
        "worker-src 'none'",
      ],
    },
  },
  vite: {
    css: { postcss: { plugins: [tailwindcss()] } },
    plugins: [devContact()],
  },
});
