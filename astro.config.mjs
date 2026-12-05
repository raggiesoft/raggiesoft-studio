/**
 * ============================================================================
 * astro.config.mjs — RaggieSoft Studio Enterprise B2B Portal (raggiesoftstudio.com)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL STATIC ARCHITECTURE GUIDE):
 * What is this file?
 *   This is the canonical Astro static output configuration for
 *   `https://raggiesoftstudio.com`, the standalone enterprise B2B software
 *   vendor portal for the RaggieSoft Studio product line.
 *
 * Why do we configure `output: 'static'` with zero backend databases?
 *   Enterprise InfoSec teams and Fortune 500 procurement auditors favor static,
 *   deterministic web architectures with zero SQL servers, zero server-side
 *   session state, zero third-party tracking scripts, and sub-50ms edge/Nginx
 *   response times. Every route compiles at build time (`npm run build`) into
 *   pure semantic HTML5, Tailwind CSS v4, and minimal Vanilla ES6+ JavaScript
 *   inside `./dist`.
 *
 * Inputs & Outputs:
 *   - Inputs: Single-source release manifest (`src/data/release.json`),
 *     Tailwind CSS v4 stylesheet (`src/styles/global.css`), and typed page
 *     modules (`src/pages/*.ts`).
 *   - Outputs: Pre-rendered static directory routes (`./dist/index.html`,
 *     `./dist/why-switch/index.html`, `./dist/trust/index.html`,
 *     `./dist/licensing/index.html`, `./dist/docs/index.html`,
 *     `./dist/installer-studio/index.html`, `./dist/accessibility-studio/index.html`,
 *     `./dist/404.html`, `/llms.txt`, `/llms-full.txt`, `/SKILL.md`, and VPAT 2.5).
 * ============================================================================
 */

// Export the canonical static-site configuration object so static tooling and
// build scripts agree 1:1 on URL formatting and output directory paths.
export default {
  // Canonical HTTPS production origin for OpenGraph, canonical links, and sitemaps.
  site: 'https://raggiesoftstudio.com',

  // Compile 100% of routes to static HTML files at build time (zero runtime server).
  output: 'static',

  // Emit all production artifacts into `./dist` for Nginx (`/var/www/raggiesoftstudio.com`).
  outDir: './dist',

  // Match Nginx's `rewrite ^/(.+)/$ /$1 permanent;` trailing-slash normalization rule.
  trailingSlash: 'never',

  // Write each route as `<route>/index.html` so clean extensionless URLs resolve natively.
  build: {
    format: 'directory'
  }
};
