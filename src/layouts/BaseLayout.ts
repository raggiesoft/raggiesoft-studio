/**
 * ============================================================================
 * FILE: src/layouts/BaseLayout.ts
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * STACK: Astro Static Architecture + Tailwind CSS v4 + Strict Semantic HTML5
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   What does `renderBaseLayout` produce?
 *     Every page on `raggiesoftstudio.com` shares one accessible, search-engine
 *     and AI-discoverable HTML5 document frame:
 *       1. `<head>` SEO, OpenGraph, Twitter Card & Rich Schema.org JSON-LD:
 *          Emits validated `<= 60` char `<title>` and `<= 155` char `<meta>`
 *          descriptions, canonical URLs, Light/Dark `theme-color` hints,
 *          machine-readable `/llms.txt` & `/llms-full.txt` alternate links,
 *          complete OpenGraph (`og:*`) + Twitter (`twitter:*`) cards pointing to
 *          our existing `1200x630` 3D retail box-art OG cards on CDN, and a
 *          route-aware Schema.org `@graph` (`WebSite`, `Brand`, `Person`,
 *          `BreadcrumbList`, `WebPage`, `SoftwareApplication` platform catalog,
 *          and `FAQPage` where applicable).
 *       2. 100% B2B Brand-Isolated `<header>`:
 *          Intentionally omits any consumer fiction, music, or personal links.
 *          Provides crisp enterprise navigation (`Platform`, `Why Switch`,
 *          `Trust & Compliance`, `Licensing`, `Docs`), a Light/Dark theme
 *          toggle, a `[Download Preview]` CTA, and a `< 768px` single-hamburger
 *          drawer (`#header-navigation-panel`).
 *       3. Semantic `<main id="main-content">` Landmark:
 *          Paired with a keyboard Skip-to-Main-Content link at the very top of
 *          `<body>` for screen-reader and keyboard-only evaluators.
 *       4. Authoritative `<footer>`:
 *          Anchors the imprint in Norfolk, Virginia, USA ("An Unincorporated
 *          Personal Software Brand of Michael P. Ragsdale"), surfaces
 *          `info@raggiesoftstudio.com`, links directly to compiled VPAT 2.5 and AI
 *          specifications (`/llms.txt`, `/SKILL.md`), and includes the required
 *          sample-content Fictitious Entities notice in clean legal type.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import {
  type InternalSidebarConfig,
  renderDesktopFlushSidebar,
  renderMobileDrawerSidebarSections
} from '../components/InternalSidebar.js';

/**
 * Structured Q&A entry used to generate Schema.org `FAQPage` JSON-LD on `/licensing`.
 */
export interface StructuredFaqItem {
  readonly question: string;
  readonly answer: string;
}

/**
 * Optional route-specific product metadata so individual `/<slug>-studio` routes
 * emit a dedicated primary `SoftwareApplication` JSON-LD entity.
 */
export interface RouteSoftwareEntity {
  readonly slug: string;
  readonly name: string;
  readonly status: string;
  readonly hasPublicDownload: boolean;
  readonly boxArtUrl: string;
  readonly previewImgUrl: string;
  readonly cliBinary: string;
  readonly manifestExt: string;
  readonly executiveSummary: string;
  readonly isFreeMitCreatorTool?: boolean;
}

/**
 * Strongly typed options passed by each page module into `renderBaseLayout`.
 */
export interface PageLayoutOptions {
  /** Clean route path starting with `/` (e.g. `'/'`, `'/why-switch'`, `'/404'`). */
  readonly routePath: string;
  /** Short breadcrumb label for Schema.org `BreadcrumbList` (defaults to `seoTitle`). */
  readonly breadcrumbLabel?: string;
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
  /** Marks `/about` so Schema.org JSON-LD emits `AboutPage`. */
  readonly isAboutPage?: boolean;
  /** Include the complete 10-tool Studio `ItemList` catalog in JSON-LD (`true` on `/` & `/download`). */
  readonly includePlatformCatalogJsonLd?: boolean;
  /** Route-specific Studio product entity for `/installer-studio` and sibling product routes. */
  readonly productEntity?: RouteSoftwareEntity;
  /** Optional FAQ items rendered as Schema.org `FAQPage` structured data. */
  readonly faqItems?: readonly StructuredFaqItem[];
  /** Optional flush-left desktop sidebar + mobile hamburger drawer sections (`< 1024px`). */
  readonly sidebar?: InternalSidebarConfig;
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
  'Fictitious Entities & Personal Brand Notice: Fictional personas, bands (including The Stardust Engine), universities (CPI, VDU, The Forgers, The Crucible), corporations (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire), transit agencies (BRT, CVTA), and events appearing in RaggieSoft Studio sample project templates are works of fiction. In real life, RaggieSoft, RaggieSoft Home, RaggieSoft Studio, and RaggieSoft Media are unincorporated personal brand names of Michael P. Ragsdale—not registered corporations, LLCs, or trade-name filings.';

/**
 * Primary top-level B2B navigation links tailored to engineering managers,
 * InfoSec reviewers, IT procurement leads, and evaluating developers.
 */
const TOP_NAV_ITEMS: readonly {
  readonly href: string;
  readonly label: string;
  readonly icon: string;
  readonly matchPrefix?: string;
}[] = [
  { href: '/platform', label: 'Platform', icon: 'ph-duotone ph-squares-four', matchPrefix: '/platform' },
  { href: '/why-switch', label: 'Why Switch', icon: 'ph-duotone ph-chart-line-up', matchPrefix: '/why-switch' },
  { href: '/trust', label: 'Trust & Compliance', icon: 'ph-duotone ph-shield-check', matchPrefix: '/trust' },
  { href: '/licensing', label: 'Licensing', icon: 'ph-duotone ph-scales', matchPrefix: '/licensing' },
  { href: '/docs', label: 'Docs', icon: 'ph-duotone ph-terminal-window', matchPrefix: '/docs' },
  { href: '/about', label: 'About', icon: 'ph-duotone ph-info', matchPrefix: '/about' }
];

/**
 * Builds the Schema.org `application/ld+json` `@graph` for any route on
 * `raggiesoftstudio.com`—giving Google, Bing, and AI search engines crystal-clear
 * structured data about our shipped Open Technical Preview, our MPL-2.0 utilities,
 * and our 10-tool Studio roadmap while strictly honoring individual-author attribution.
 */
function buildRouteJsonLdGraph(
  opts: PageLayoutOptions,
  canonicalUrl: string,
  ogImg: string
): string {
  const origin = releaseData.siteOrigin;
  const f = releaseData.flagship;

  // Core Flagship SoftwareApplication node (RaggieSoft Installer Studio — Open Technical Preview 1).
  const flagshipAppNode = {
    '@type': 'SoftwareApplication',
    '@id': `${origin}/installer-studio#software`,
    name: f.name,
    alternateName: `${f.name} — ${f.stage}`,
    applicationCategory: 'DeveloperApplication',
    applicationSubCategory: 'Windows Software Packaging, MSI & Accessibility Compliance Toolchain',
    operatingSystem: f.platforms,
    processorRequirements: 'x64 (AMD64) or ARM64',
    softwareVersion: f.numericVersion,
    releaseNotes: `${f.stage} (${f.releaseDate}) — Native x64 & ARM64 Win32 C++20 IDE, headless CLI, 11 accessible Wizard Styles, automated HTML5 VPAT 2.5 output, RaggieSoft Prism (MPL-2.0), and RaggieSoft Capsule (MPL-2.0).`,
    datePublished: f.releaseDate,
    dateModified: f.releaseDate,
    url: `${origin}/installer-studio`,
    downloadUrl: f.primaryDownload.url,
    fileSize: f.primaryDownload.size,
    image: f.boxArtUrl,
    screenshot: f.screenshots.map((s) => s.url),
    license: `${origin}/licensing`,
    featureList: [
      'Zero-dependency static /MT Win32 C++20 native x64 and ARM64 executables',
      'Plain-text Git-diffable .rsip, .rsis, and .rssc manifests with lossless comment preservation',
      'Compile-time WCAG 2.2 Level AA & Revised Section 508 HTML5 VPAT 2.5 conformance generation (--emit-vpat)',
      'Live-switchable Workstation Classic, Fluent Compact (Ctrl+P), and Tabbed Ribbon UI modes',
      '11 accessible customer Wizard Styles with OS Dark Mode, Light Mode, and High-Contrast theme sync',
      'Multi-Product Unified Suites (.rsis), Verified Host-Aware Add-On Packs, and Type 1 RaggieScript MSI Custom Actions',
      'Bundled MPL-2.0 open-source RaggieSoft Prism 64-bit MSI SQL editor / Two-MSI .MSP Patch Builder and RaggieSoft Capsule LZMS self-extractor',
      'Zero outbound telemetry and offline NIST P-256 ECDSA (.rswlic) license verification'
    ],
    author: { '@id': `${origin}/#author` },
    publisher: { '@id': `${origin}/#author` },
    brand: { '@id': `${origin}/#brand` },
    offers: {
      '@type': 'Offer',
      name: `${f.stage} Non-Production Evaluation`,
      price: '0.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${origin}/download`,
      description:
        'Free Open Technical Preview evaluation under Common Paper Software License Agreement v1.1 across developer workstations, InfoSec sandboxes, and non-production CI/CD branches.'
    }
  };

  // MPL-2.0 open-source companion utility nodes (RaggieSoft Prism & RaggieSoft Capsule).
  const prismNode = {
    '@type': 'SoftwareApplication',
    '@id': `${origin}/installer-studio#prism`,
    name: 'RaggieSoft Prism',
    applicationCategory: 'DeveloperApplication',
    applicationSubCategory: '64-Bit Windows Installer SQL Editor & Two-MSI .MSP Patch Builder',
    operatingSystem: f.platforms,
    softwareVersion: f.numericVersion,
    isAccessibleForFree: true,
    license: 'https://www.mozilla.org/en-US/MPL/2.0/',
    url: `${origin}/docs`,
    author: { '@id': `${origin}/#author` },
    brand: { '@id': `${origin}/#brand` }
  };

  const capsuleNode = {
    '@type': 'SoftwareApplication',
    '@id': `${origin}/installer-studio#capsule`,
    name: 'RaggieSoft Capsule',
    applicationCategory: 'DeveloperApplication',
    applicationSubCategory: 'LZMS Self-Extracting Archive Builder & %TEMP% Setup Wrapper',
    operatingSystem: f.platforms,
    softwareVersion: f.numericVersion,
    isAccessibleForFree: true,
    license: 'https://www.mozilla.org/en-US/MPL/2.0/',
    url: `${origin}/docs`,
    author: { '@id': `${origin}/#author` },
    brand: { '@id': `${origin}/#brand` }
  };

  const breadcrumbItems =
    opts.routePath === '/'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'RaggieSoft Studio',
            item: `${origin}/`
          }
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'RaggieSoft Studio',
            item: `${origin}/`
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: opts.breadcrumbLabel ?? opts.seoTitle.split('|')[0].trim(),
            item: canonicalUrl
          }
        ];

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Person',
      '@id': `${origin}/#author`,
      name: 'Michael P. Ragsdale',
      url: 'https://michaelpragsdale.com',
      email: releaseData.contacts.licensing,
      jobTitle: 'Systems & Accessibility Software Engineer',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Norfolk',
        addressRegion: 'VA',
        addressCountry: 'US'
      },
      sameAs: [
        'https://michaelpragsdale.com',
        'https://raggiesoft.dev',
        'https://raggiesoft.com',
        'https://github.com/raggiesoft'
      ]
    },
    {
      '@type': 'Brand',
      '@id': `${origin}/#brand`,
      name: releaseData.brandName,
      url: `${origin}/`,
      logo: f.logoSvgUrl,
      image: f.suiteOgImageUrl,
      slogan: 'Install Without Limits — Deterministic Windows Packaging & Compile-Time Accessibility Compliance',
      description:
        'Unincorporated enterprise software engineering brand of Michael P. Ragsdale building zero-telemetry, air-gap-ready Windows packaging, WCAG 2.2 AA / Section 508 VPAT 2.5 compliance, PDF/UA-1 document, SCORM/xAPI training, offline F1 help, and localization tools.'
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: `${origin}/`,
      name: releaseData.brandName,
      inLanguage: 'en-US',
      description:
        'Enterprise Windows software packaging, compile-time WCAG 2.2 AA & Section 508 VPAT 2.5 accessibility compliance, and air-gapped developer tooling.',
      publisher: { '@id': `${origin}/#author` },
      brand: { '@id': `${origin}/#brand` }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems
    }
  ];

  // Determine the primary entity of the current WebPage.
  let mainEntityRef: Record<string, string> | undefined;
  if (opts.routePath === '/' || opts.routePath === '/download' || opts.routePath === '/installer-studio') {
    mainEntityRef = { '@id': `${origin}/installer-studio#software` };
  } else if (opts.productEntity && !opts.productEntity.hasPublicDownload) {
    mainEntityRef = { '@id': `${canonicalUrl}#software` };
  }

  const webPageType =
    opts.faqItems && opts.faqItems.length > 0
      ? ['WebPage', 'FAQPage']
      : opts.isAboutPage
        ? ['WebPage', 'AboutPage']
        : 'WebPage';

  const webPageNode: Record<string, unknown> = {
    '@type': webPageType,
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: opts.seoTitle,
    description: opts.seoDescription,
    inLanguage: 'en-US',
    isPartOf: { '@id': `${origin}/#website` },
    about: { '@id': `${origin}/#brand` },
    breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: ogImg,
      width: 1200,
      height: 630
    }
  };
  if (mainEntityRef) {
    webPageNode.mainEntity = mainEntityRef;
  }
  if (opts.faqItems && opts.faqItems.length > 0) {
    webPageNode.mainEntity = opts.faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }));
  }
  graph.push(webPageNode);

  // Include flagship Installer Studio + MPL-2.0 companion tools on core pages.
  if (!opts.noIndex) {
    graph.push(flagshipAppNode, prismNode, capsuleNode);
  }

  // On sibling product pages (`/accessibility-studio`, `/help-studio`, etc.), emit a dedicated SoftwareApplication node.
  if (opts.productEntity && !opts.productEntity.hasPublicDownload) {
    const p = opts.productEntity;
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${canonicalUrl}#software`,
      name: p.name,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: f.platforms,
      url: canonicalUrl,
      image: p.boxArtUrl,
      screenshot: p.previewImgUrl,
      description: p.executiveSummary,
      releaseNotes: `${p.status} — Planned headless CLI: ${p.cliBinary} (${p.manifestExt}).`,
      license: p.isFreeMitCreatorTool ? 'https://opensource.org/licenses/MIT' : `${origin}/licensing`,
      author: { '@id': `${origin}/#author` },
      brand: { '@id': `${origin}/#brand` }
    });
  }

  // On `/` and `/download`, emit the complete 10-tool Studio platform ItemList so search engines understand the full suite roadmap!
  if (opts.includePlatformCatalogJsonLd) {
    const allTools = [
      ...releaseData.pillars.flatMap((pillar) => pillar.tools),
      ...releaseData.creatorReservedProducts
    ];
    graph.push({
      '@type': 'ItemList',
      '@id': `${origin}/#platform-catalog`,
      name: 'RaggieSoft Studio Enterprise & Creator Tool Suite',
      description:
        'Complete 10-tool RaggieSoft Studio product line: 8 enterprise delivery, accessibility compliance, documentation, training, and localization tools plus 2 free MIT digital publishing tools.',
      numberOfItems: allTools.length,
      itemListElement: allTools.map((tool, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${origin}${tool.route}`,
        name: tool.name,
        description: `${tool.status}: ${tool.executiveSummary}`
      }))
    });
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph
  });
}

/**
 * Wraps page-level semantic HTML inside the standalone B2B `raggiesoftstudio.com` shell.
 */
export function renderBaseLayout(opts: PageLayoutOptions): string {
  const canonicalUrl =
    opts.routePath === '/'
      ? `${releaseData.siteOrigin}/`
      : `${releaseData.siteOrigin}${opts.routePath}`;
  const ogImg = opts.ogImageUrl ?? releaseData.flagship.suiteOgImageUrl;
  const ogImgMime = ogImg.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg';
  const ogAlt =
    opts.ogImageAlt ??
    'RaggieSoft Studio — Enterprise Windows Software Packaging, Accessibility Compliance, and Offline Documentation Platform.';
  const robotsContent = opts.noIndex
    ? 'noindex,follow'
    : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';

  const jsonLd = buildRouteJsonLdGraph(opts, canonicalUrl, ogImg);

  // Render desktop & mobile navigation items with Phosphor icons and `aria-current="page"` on active routes.
  const desktopNavHtml = TOP_NAV_ITEMS.map((item) => {
    const isCurrent =
      opts.routePath !== '/' &&
      item.matchPrefix &&
      opts.routePath.startsWith(item.matchPrefix);
    const ariaCurrent = isCurrent ? ' aria-current="page"' : '';
    const activeClasses = isCurrent
      ? 'bg-blue-50/90 dark:bg-slate-800/90 text-blue-700 dark:text-sky-400 font-semibold'
      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-950 dark:hover:text-white font-medium';
    return `<li><a href="${item.href}"${ariaCurrent} class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm transition-colors ${activeClasses}"><i class="${item.icon} text-base text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true"></i><span>${escapeHtml(item.label)}</span></a></li>`;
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
    return `<li><a href="${item.href}"${ariaCurrent} class="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm ${activeClasses}"><i class="${item.icon} text-lg text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true"></i><span>${escapeHtml(item.label)}</span></a></li>`;
  }).join('\n            ');

  const hasSidebar = Boolean(opts.sidebar);
  const desktopSidebarHtml = opts.sidebar
    ? renderDesktopFlushSidebar(opts.routePath, opts.sidebar)
    : '';
  const mobileSidebarDrawerHtml = opts.sidebar
    ? renderMobileDrawerSidebarSections(opts.routePath, opts.sidebar)
    : '';
  const headerContainerClass = hasSidebar
    ? 'w-full px-4 sm:px-6 lg:px-6'
    : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';

  return `<!DOCTYPE html>
<html lang="en" class="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(opts.seoTitle)}</title>
  <meta name="description" content="${escapeHtml(opts.seoDescription)}" />
  <meta name="author" content="Michael P. Ragsdale" />
  <meta name="application-name" content="${escapeHtml(releaseData.brandName)}" />
  <meta name="robots" content="${robotsContent}" />
  <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f8fafc" />
  <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#020617" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="icon" type="image/svg+xml" href="${escapeHtml(releaseData.flagship.logoSvgUrl)}" />
  <link rel="manifest" href="/site.webmanifest" />
  <link rel="alternate" type="text/plain" title="RaggieSoft Studio Platform Summary (llms.txt)" href="${escapeHtml(releaseData.siteOrigin)}/llms.txt" />
  <link rel="alternate" type="text/plain" title="RaggieSoft Installer Studio Complete AI Spec (llms-full.txt)" href="${escapeHtml(releaseData.siteOrigin)}/llms-full.txt" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:site_name" content="${escapeHtml(releaseData.brandName)}" />
  <meta property="og:title" content="${escapeHtml(opts.seoTitle)}" />
  <meta property="og:description" content="${escapeHtml(opts.seoDescription)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:image" content="${escapeHtml(ogImg)}" />
  <meta property="og:image:secure_url" content="${escapeHtml(ogImg)}" />
  <meta property="og:image:type" content="${ogImgMime}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${escapeHtml(ogAlt)}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:domain" content="raggiesoftstudio.com" />
  <meta name="twitter:url" content="${escapeHtml(canonicalUrl)}" />
  <meta name="twitter:title" content="${escapeHtml(opts.seoTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(opts.seoDescription)}" />
  <meta name="twitter:image" content="${escapeHtml(ogImg)}" />
  <meta name="twitter:image:alt" content="${escapeHtml(ogAlt)}" />

  <link rel="stylesheet" href="https://assets.raggiesoft.com/fonts/phosphor/phosphor.min.css" />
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
    <div class="${headerContainerClass}">
      <div class="h-14 lg:h-16 flex items-center justify-between gap-3">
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

        <nav aria-label="Primary Enterprise Navigation" class="hidden lg:block">
          <ul class="flex items-center gap-0.5">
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
            <i class="ph-duotone ph-moon-stars text-lg block dark:hidden" aria-hidden="true"></i>
            <i class="ph-duotone ph-sun-dim text-lg hidden dark:block" aria-hidden="true"></i>
          </button>

          <a
            href="/download"
            class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 shadow-xs transition-colors"
          >
            <i class="ph-bold ph-download-simple text-base" aria-hidden="true"></i>
            <span>Download Open Preview</span>
          </a>

          <button
            type="button"
            class="rs-mobile-header-toggle lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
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
      class="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 pt-3 pb-5 shadow-lg"
    >
      <nav aria-label="Mobile Enterprise Navigation">
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-1">
          ${mobileNavHtml}
        </ul>
        ${mobileSidebarDrawerHtml}
        <div class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <a
            href="/download"
            class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950"
          >
            <i class="ph-bold ph-download-simple text-base" aria-hidden="true"></i>
            <span>Download Installer Studio (${escapeHtml(releaseData.flagship.stage)})</span>
          </a>
        </div>
      </nav>
    </div>
  </header>

  <div class="${hasSidebar ? 'studio-shell-layout' : 'flex-1 flex flex-col'}">
    ${desktopSidebarHtml}
    <div class="${hasSidebar ? 'studio-shell-main' : 'flex-1 flex flex-col'}">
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
            An Unincorporated Personal Software Brand of <a href="https://michaelpragsdale.com" class="underline hover:text-blue-700 dark:hover:text-sky-400">Michael P. Ragsdale</a>
          </p>
          <div class="mt-3 flex flex-wrap items-center gap-3 text-xs font-medium">
            <a href="/about" class="inline-flex items-center gap-1 text-blue-700 dark:text-sky-400 hover:underline">
              <i class="ph-duotone ph-info" aria-hidden="true"></i>
              <span>About Studio</span>
            </a>
            <a href="https://raggiesoft.dev" class="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">
              <i class="ph-duotone ph-code" aria-hidden="true"></i>
              <span>raggiesoft.dev</span>
            </a>
            <a href="https://raggiesoft.com" class="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">
              <i class="ph-duotone ph-globe" aria-hidden="true"></i>
              <span>raggiesoft.com</span>
            </a>
          </div>
        </div>

        <div>
          <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">Platform &amp; Evaluation</h2>
          <ul class="space-y-2 text-sm">
            <li><a href="/installer-studio" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Installer Studio (${escapeHtml(releaseData.flagship.stage)})</a></li>
            <li><a href="/download" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Suite Download Center</a></li>
            <li><a href="/platform" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">8-Tool Platform Roadmap</a></li>
            <li><a href="/why-switch" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Executive &amp; Procurement Brief</a></li>
            <li><a href="/licensing" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Licensing &amp; Path to v1.0 GA</a></li>
            <li><a href="/about" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">About &amp; Principal Architect</a></li>
          </ul>
        </div>

        <div>
          <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">Governance &amp; Ecosystem</h2>
          <ul class="space-y-2 text-sm">
            <li><a href="/trust" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Trust, InfoSec &amp; Air-Gap Center</a></li>
            <li><a href="${escapeHtml(releaseData.flagship.vpatLocalPath)}" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Sample Compiled VPAT 2.5 Report</a></li>
            <li><a href="/docs" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">CLI, Prism &amp; Schema Documentation</a></li>
            <li><a href="/llms.txt" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Machine-Readable /llms.txt &amp; SKILL.md</a></li>
            <li><a href="https://raggiesoft.dev" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Open-Source Compilers (raggiesoft.dev)</a></li>
            <li><a href="https://michaelpragsdale.com" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Architect Portfolio (michaelpragsdale.com)</a></li>
          </ul>
        </div>

        <div>
          <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">Enterprise Contact</h2>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-2.5">
            Commercial licensing, W-9 / PO onboarding, InfoSec &amp; VRM questionnaires, and evaluation support:
          </p>
          <a
            href="mailto:${escapeHtml(releaseData.contacts.licensing)}"
            class="inline-flex items-center font-mono text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline"
          >
            ${escapeHtml(releaseData.contacts.licensing)}
          </a>
        </div>
      </div>

      <div class="pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <p class="text-xs text-slate-600 dark:text-slate-400">
          Copyright &copy; 2026 Michael P. Ragsdale. All rights reserved. RaggieSoft, RaggieSoft Studio, and RaggieSoft Media are personal brand names of Michael P. Ragsdale. Governed by the <a href="/licensing" class="underline hover:text-blue-700 dark:hover:text-sky-400">Common Paper Software License Agreement v1.1</a> (with <code class="font-mono">MPL-2.0</code> companion tools &amp; <code class="font-mono">CC BY 4.0</code> schemas).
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
    </div>
  </div>

  <script src="/scripts/studio-ui.js" defer></script>
</body>
</html>`;
}
