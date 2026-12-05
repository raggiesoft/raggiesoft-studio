/**
 * ============================================================================
 * FILE: src/layouts/BaseLayout.ts
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * STACK: Astro Static Architecture + Tailwind CSS v4 + Strict Semantic HTML5
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   What does `renderBaseLayout` produce?
 *     Every page on `raggiesoftstudio.com` shares one rock-solid, accessible
 *     HTML5 document frame:
 *       1. `<head>` Metadata & Zero-FOUC Theme Script:
 *          Emits validated `<= 60` char `<title>` and `<= 155` char `<meta>`
 *          descriptions, canonical URLs, OpenGraph & Twitter cards, Schema.org
 *          JSON-LD structured data, and a tiny 6-line script that applies
 *          `.dark` before first paint so visitors never see a white flash.
 *       2. 100% B2B Brand-Isolated `<header>`:
 *          Intentionally omits any consumer fiction, music, or personal links.
 *          Provides crisp enterprise navigation (`Platform`, `Why Switch`,
 *          `Trust & Compliance`, `Licensing`, `Docs`), a Light/Dark theme
 *          toggle, a `[Download Preview]` CTA, and a `< 768px` single-hamburger
 *          drawer (`#header-navigation-panel`).
 *       3. Semantic `<main id="main-content">` Landmark:
 *          Paired with a keyboard Skip-to-Main-Content link at the very top of
 *          `<body>` for screen-reader and keyboard-only evaluators.
 *       4. Authoritative Corporate `<footer>`:
 *          Anchors the company in Norfolk, Virginia, USA ("A RaggieSoft Media
 *          Enterprise"), surfaces dedicated `licensing@`, `security@`, and
 *          `support@` aliases, links directly to compiled VPAT 2.5 and AI
 *          specifications (`/llms.txt`, `/SKILL.md`), and includes the required
 *          sample-content Fictitious Entities notice in clean legal type.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };

/**
 * Strongly typed options passed by each page module into `renderBaseLayout`.
 */
export interface PageLayoutOptions {
  /** Clean route path starting with `/` (e.g. `'/'`, `'/why-switch'`, `'/404'`). */
  readonly routePath: string;
  /** Strictly `<= 60` characters (enforced at build time in `scripts/build.mjs`). */
  readonly seoTitle: string;
  /** Strictly `<= 155` characters (enforced at build time in `scripts/build.mjs`). */
  readonly seoDescription: string;
  /** Optional route-specific OpenGraph 1200x630 image URL (defaults to Suite OG art). */
  readonly ogImageUrl?: string;
  /** Descriptive alt text for the OpenGraph social preview card image. */
  readonly ogImageAlt?: string;
  /** Set `true` ONLY on `/404` so search engines do not index the error page. */
  readonly noIndex?: boolean;
  /** Inner semantic HTML markup placed inside `<main id="main-content">`. */
  readonly bodyHtml: string;
}

/**
 * Escapes `&`, `<`, `>`, and `"` so dynamic strings inside HTML attributes and
 * text nodes can never break HTML5 validity.
 */
export function escapeHtml(raw: string): string {
  return String(raw)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Required legal notice clarifying that fictional names used in Studio sample packs are works of fiction.
const SAMPLE_PACK_FICTITIOUS_NOTICE =
  'Sample Content Notice: Fictional personas, bands (including The Stardust Engine), universities (CPI, VDU, The Forgers, The Crucible), corporations (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire), transit agencies (BRT, CVTA), and events appearing in RaggieSoft Studio sample project templates are works of fiction. RaggieSoft Studio and RaggieSoft Media are unincorporated software and media imprints of Michael P. Ragsdale.';

/**
 * Primary top-level B2B navigation links tailored to engineering managers,
 * InfoSec reviewers, IT procurement leads, and evaluating developers.
 */
const TOP_NAV_ITEMS: readonly { readonly href: string; readonly label: string; readonly matchPrefix?: string }[] = [
  { href: '/#platform', label: 'Platform', matchPrefix: '/installer-studio' },
  { href: '/why-switch', label: 'Why Switch', matchPrefix: '/why-switch' },
  { href: '/trust', label: 'Trust & Compliance', matchPrefix: '/trust' },
  { href: '/licensing', label: 'Licensing', matchPrefix: '/licensing' },
  { href: '/docs', label: 'Docs', matchPrefix: '/docs' }
];

/**
 * Wraps page-level semantic HTML inside the standalone B2B `raggiesoftstudio.com` shell.
 */
export function renderBaseLayout(opts: PageLayoutOptions): string {
  const canonicalUrl =
    opts.routePath === '/'
      ? `${releaseData.siteOrigin}/`
      : `${releaseData.siteOrigin}${opts.routePath}`;
  const ogImg = opts.ogImageUrl ?? releaseData.flagship.suiteOgImageUrl;
  const ogAlt =
    opts.ogImageAlt ??
    'RaggieSoft Studio — Enterprise Windows Software Packaging, Accessibility Compliance, and Offline Documentation Platform.';
  const robotsContent = opts.noIndex ? 'noindex,follow' : 'index,follow,max-image-preview:large';

  // Build Schema.org JSON-LD (strictly comment-free JSON!) describing RaggieSoft Studio & Installer Studio.
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${releaseData.siteOrigin}/#organization`,
        name: releaseData.brandName,
        url: releaseData.siteOrigin,
        logo: releaseData.flagship.logoSvgUrl,
        email: releaseData.contacts.licensing,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Norfolk',
          addressRegion: 'VA',
          addressCountry: 'US'
        }
      },
      {
        '@type': 'SoftwareApplication',
        name: releaseData.flagship.name,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: releaseData.flagship.platforms,
        softwareVersion: releaseData.flagship.numericVersion,
        releaseNotes: `${releaseData.flagship.stage} (${releaseData.flagship.version})`,
        downloadUrl: releaseData.flagship.primaryDownload.url,
        publisher: {
          '@id': `${releaseData.siteOrigin}/#organization`
        },
        offers: {
          '@type': 'Offer',
          price: '0.00',
          priceCurrency: 'USD',
          description: 'Free Open Technical Preview evaluation ahead of v1.0 GA Visual Studio-style licensing.'
        }
      }
    ]
  });

  // Render desktop & mobile navigation items with `aria-current="page"` on active routes.
  const desktopNavHtml = TOP_NAV_ITEMS.map((item) => {
    const isCurrent =
      opts.routePath !== '/' &&
      item.matchPrefix &&
      opts.routePath.startsWith(item.matchPrefix);
    const ariaCurrent = isCurrent ? ' aria-current="page"' : '';
    const activeClasses = isCurrent
      ? 'text-blue-700 dark:text-sky-400 font-semibold'
      : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white font-medium';
    return `<li><a href="${item.href}"${ariaCurrent} class="px-3 py-2 rounded-md text-sm transition-colors ${activeClasses}">${escapeHtml(item.label)}</a></li>`;
  }).join('\n              ');

  const mobileNavHtml = TOP_NAV_ITEMS.map((item) => {
    const isCurrent =
      opts.routePath !== '/' &&
      item.matchPrefix &&
      opts.routePath.startsWith(item.matchPrefix);
    const ariaCurrent = isCurrent ? ' aria-current="page"' : '';
    const activeClasses = isCurrent
      ? 'bg-blue-50 dark:bg-slate-800/90 text-blue-700 dark:text-sky-400 font-semibold'
      : 'text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60 font-medium';
    return `<li><a href="${item.href}"${ariaCurrent} class="block px-3.5 py-2.5 rounded-lg text-base ${activeClasses}">${escapeHtml(item.label)}</a></li>`;
  }).join('\n            ');

  return `<!DOCTYPE html>
<html lang="en" class="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(opts.seoTitle)}</title>
  <meta name="description" content="${escapeHtml(opts.seoDescription)}" />
  <meta name="robots" content="${robotsContent}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="icon" type="image/svg+xml" href="${escapeHtml(releaseData.flagship.logoSvgUrl)}" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${escapeHtml(releaseData.brandName)}" />
  <meta property="og:title" content="${escapeHtml(opts.seoTitle)}" />
  <meta property="og:description" content="${escapeHtml(opts.seoDescription)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:image" content="${escapeHtml(ogImg)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${escapeHtml(ogAlt)}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(opts.seoTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(opts.seoDescription)}" />
  <meta name="twitter:image" content="${escapeHtml(ogImg)}" />
  <meta name="twitter:image:alt" content="${escapeHtml(ogAlt)}" />

  <link rel="stylesheet" href="/assets/studio.css" />
  <script type="application/ld+json">${jsonLd}</script>
  <script>
    (function(){
      try {
        var saved = localStorage.getItem('rs-studio-theme');
        var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (saved === 'dark' || (!saved && prefersDark)) {
          document.documentElement.classList.add('dark');
        }
      } catch (_e) {}
    })();
  </script>
</head>
<body class="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 selection:bg-blue-700 selection:text-white dark:selection:bg-sky-400 dark:selection:text-slate-950">
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <div id="studio-live-announcer" class="sr-only" aria-live="polite" aria-atomic="true"></div>

  <header class="sticky top-0 z-40 border-b border-slate-200/90 dark:border-slate-800/90 bg-white/95 dark:bg-slate-950/95 backdrop-blur">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="h-14 md:h-16 flex items-center justify-between gap-3">
        <a href="/" class="inline-flex items-center gap-2.5 shrink-0 group">
          <img
            src="${escapeHtml(releaseData.flagship.logoSvgUrl)}"
            alt=""
            width="28"
            height="28"
            class="w-7 h-7 shrink-0"
          />
          <span class="text-base sm:text-lg font-bold tracking-tight text-slate-950 dark:text-white">
            RaggieSoft <span class="text-blue-700 dark:text-sky-400">Studio</span>
          </span>
        </a>

        <nav aria-label="Primary Enterprise Navigation" class="hidden md:block">
          <ul class="flex items-center gap-1">
            ${desktopNavHtml}
          </ul>
        </nav>

        <div class="flex items-center gap-2">
          <button
            type="button"
            data-theme-toggle
            aria-pressed="false"
            aria-label="Switch color theme"
            class="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <svg class="w-5 h-5 block dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
            </svg>
            <svg class="w-5 h-5 hidden dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4"></circle>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
            </svg>
          </button>

          <a
            href="/#download"
            class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 shadow-xs transition-colors"
          >
            <span>Download Preview</span>
            <span class="text-xs font-mono opacity-90">(${escapeHtml(releaseData.flagship.version)})</span>
          </a>

          <button
            type="button"
            class="rs-mobile-header-toggle md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            data-rs-mobile-toggle
            aria-expanded="false"
            aria-controls="header-navigation-panel"
            aria-label="Open main navigation menu"
          >
            <svg class="rs-icon-bars w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
            <svg class="rs-icon-close w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div
      id="header-navigation-panel"
      data-rs-collapsible="true"
      class="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 pt-3 pb-5 shadow-lg"
    >
      <nav aria-label="Mobile Enterprise Navigation">
        <ul class="space-y-1">
          ${mobileNavHtml}
        </ul>
        <div class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <a
            href="/#download"
            class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950"
          >
            Download Installer Studio ${escapeHtml(releaseData.flagship.version)} Preview
          </a>
        </div>
      </nav>
    </div>
  </header>

  <main id="main-content" tabindex="-1" class="flex-1">
    ${opts.bodyHtml}
  </main>

  <footer class="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div class="flex items-center gap-2.5 mb-3">
            <img src="${escapeHtml(releaseData.flagship.logoSvgUrl)}" alt="" width="24" height="24" class="w-6 h-6" />
            <span class="font-bold text-slate-950 dark:text-white">RaggieSoft Studio</span>
          </div>
          <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Enterprise Software Delivery &amp; Accessibility Tooling.<br />
            ${escapeHtml(releaseData.location)}
          </p>
          <p class="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            ${escapeHtml(releaseData.corporateAttribution)}
          </p>
        </div>

        <div>
          <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">Platform &amp; Evaluation</h2>
          <ul class="space-y-2 text-sm">
            <li><a href="/installer-studio" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Installer Studio (${escapeHtml(releaseData.flagship.version)} Preview)</a></li>
            <li><a href="/#platform" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">8-Tool Platform Roadmap</a></li>
            <li><a href="/why-switch" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Executive &amp; Procurement Brief</a></li>
            <li><a href="/licensing" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Licensing &amp; Path to v1.0 GA</a></li>
          </ul>
        </div>

        <div>
          <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">Governance &amp; AI Specs</h2>
          <ul class="space-y-2 text-sm">
            <li><a href="/trust" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Trust, InfoSec &amp; Air-Gap Center</a></li>
            <li><a href="${escapeHtml(releaseData.flagship.vpatLocalPath)}" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Sample Compiled VPAT 2.5 Report</a></li>
            <li><a href="/docs" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">CLI, MSI &amp; Schema Documentation</a></li>
            <li><a href="/llms.txt" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Machine-Readable /llms.txt &amp; SKILL.md</a></li>
          </ul>
        </div>

        <div>
          <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">Enterprise Contacts</h2>
          <ul class="space-y-2 text-sm">
            <li>
              <span class="block text-xs text-slate-500 dark:text-slate-400">Commercial Licensing &amp; POs:</span>
              <a href="mailto:${escapeHtml(releaseData.contacts.licensing)}" class="font-mono text-xs text-blue-700 dark:text-sky-400 hover:underline">${escapeHtml(releaseData.contacts.licensing)}</a>
            </li>
            <li>
              <span class="block text-xs text-slate-500 dark:text-slate-400">InfoSec &amp; Vendor Risk:</span>
              <a href="mailto:${escapeHtml(releaseData.contacts.security)}" class="font-mono text-xs text-blue-700 dark:text-sky-400 hover:underline">${escapeHtml(releaseData.contacts.security)}</a>
            </li>
            <li>
              <span class="block text-xs text-slate-500 dark:text-slate-400">Engineering Evaluation Support:</span>
              <a href="mailto:${escapeHtml(releaseData.contacts.support)}" class="font-mono text-xs text-blue-700 dark:text-sky-400 hover:underline">${escapeHtml(releaseData.contacts.support)}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <p class="text-xs text-slate-600 dark:text-slate-400">
          Copyright &copy; 2026 Michael P. Ragsdale (d/b/a RaggieSoft Studio). All rights reserved. Governed by the <a href="/licensing" class="underline hover:text-blue-700 dark:hover:text-sky-400">RaggieSoft Studio Software License Terms</a>.
        </p>

        <a
          href="${escapeHtml(releaseData.flagship.vpatLocalPath)}"
          class="inline-flex items-center gap-2 self-start lg:self-auto px-3 py-1.5 rounded-full text-xs font-medium border border-emerald-700/30 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 hover:border-emerald-700 dark:hover:border-emerald-400 transition-colors"
        >
          <span class="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true"></span>
          <span>100% WCAG 2.2 AA Architecture &mdash; View Compiled VPAT 2.5</span>
        </a>
      </div>

      <p class="mt-6 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
        ${escapeHtml(SAMPLE_PACK_FICTITIOUS_NOTICE)}
      </p>
    </div>
  </footer>

  <script src="/scripts/studio-ui.js" defer></script>
</body>
</html>`;
}
