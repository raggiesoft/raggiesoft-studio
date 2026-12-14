/**
 * ============================================================================
 * FILE: src/layouts/BaseLayout.ts
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * STACK: Astro Static Architecture + Tailwind CSS v4 + Strict Semantic HTML5
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   What does `renderBaseLayout` produce?
 *     Every page on `raggiesoftstudio.com` wraps its content inside one shared,
 *     accessible, search-engine and AI-discoverable HTML5 document shell built
 *     around the **entire 8-product RaggieSoft Studio ecosystem** (rather than
 *     treating one single application as the whole brand):
 *       1. `<head>` SEO, OpenGraph, Twitter Card & Ecosystem Schema.org JSON-LD:
 *          Emits validated `<= 60` char `<title>` and `<= 155` char `<meta>`
 *          descriptions, canonical URLs, Light/Dark `theme-color` hints,
 *          machine-readable `/llms.txt` & `/llms-full.txt` alternate links,
 *          complete OpenGraph (`og:*`) + Twitter (`twitter:*`) social cards, and
 *          a route-aware Schema.org `@graph` modeling the umbrella
 *          **RaggieSoft Studio Suite** (`#studio-suite`) alongside all 10
 *          Studio member products (`hasPart` / `isPartOf`), companion `MPL-2.0`
 *          utilities, and `FAQPage` structured data.
 *       2. 100% B2B Brand-Isolated `<header>`:
 *          Provides crisp ecosystem navigation (`Products`, `Platform`,
 *          `Why Switch`, `Trust & Compliance`, `Licensing`, `Docs`, `About`),
 *          a 3-state (`Auto` default -> `Light` -> `Dark`) color-theme toggle
 *          in the desktop bar, a product-neutral `[Download Center]` CTA, and a
 *          `< 1024px` single-hamburger drawer (`#header-navigation-panel`)
 *          housing the mobile theme toggle and all 10 Studio products.
 *       3. Semantic `<main id="main-content">` Landmark:
 *          Paired with a keyboard Skip-to-Main-Content link at the very top of
 *          `<body>` for screen-reader and keyboard-only evaluators.
 *       4. Co-Equal 10-Product Ecosystem `<footer>`:
 *          Anchors the imprint in Norfolk, Virginia, USA ("An Unincorporated
 *          Personal Software Brand of Michael P. Ragsdale"), gives every one of
 *          the 10 RaggieSoft Studio products a direct link in the global footer,
 *          surfaces `info@raggiesoftstudio.com`, links to compiled VPAT 2.5 and
 *          AI specifications (`/llms.txt`, `/SKILL.md`), and renders the
 *          mandatory Fictitious Entities & Personal Brand Notice.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import {
  getAllStudioProducts,
  getShippedStudioProducts,
  type StudioProductProfile
} from '../data/studio-catalog.js';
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
 * Strongly typed options passed by each page module into `renderBaseLayout`.
 */
export interface PageLayoutOptions {
  /** Clean route path starting with `/` (e.g. `'/'`, `'/products'`, `'/404'`). */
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
  /** Include the complete 10-tool Studio `ItemList` catalog in JSON-LD. */
  readonly includePlatformCatalogJsonLd?: boolean;
  /** Route-specific Studio product profile when rendering `/<slug>-studio`. */
  readonly productProfile?: StudioProductProfile;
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
 * InfoSec reviewers, IT procurement leads, and evaluating developers across
 * the entire RaggieSoft Studio product line.
 */
const TOP_NAV_ITEMS: readonly {
  readonly href: string;
  readonly label: string;
  readonly icon: string;
  readonly matchPrefix?: string;
  readonly matchProductPages?: boolean;
}[] = [
  {
    href: '/products',
    label: 'Products',
    icon: 'ph-duotone ph-squares-four',
    matchPrefix: '/products',
    matchProductPages: true
  },
  {
    href: '/platform',
    label: 'Platform',
    icon: 'ph-duotone ph-stack',
    matchPrefix: '/platform'
  },
  {
    href: '/why-switch',
    label: 'Why Switch',
    icon: 'ph-duotone ph-chart-line-up',
    matchPrefix: '/why-switch'
  },
  {
    href: '/trust',
    label: 'Trust & Compliance',
    icon: 'ph-duotone ph-shield-check',
    matchPrefix: '/trust'
  },
  {
    href: '/licensing',
    label: 'Licensing',
    icon: 'ph-duotone ph-scales',
    matchPrefix: '/licensing'
  },
  {
    href: '/docs',
    label: 'Docs',
    icon: 'ph-duotone ph-terminal-window',
    matchPrefix: '/docs'
  },
  {
    href: '/about',
    label: 'About',
    icon: 'ph-duotone ph-info',
    matchPrefix: '/about'
  }
];

/**
 * Builds a `SoftwareApplication` JSON-LD node for any Studio product in the
 * 10-tool family—automatically attaching live download & SHA-256 `Offer`
 * metadata whenever `prod.hasPublicDownload` is `true`!
 */
function buildProductJsonLdNode(prod: StudioProductProfile, origin: string): Record<string, unknown> {
  const canonicalProdUrl = `${origin}${prod.route}`;
  const baseNode: Record<string, unknown> = {
    '@type': 'SoftwareApplication',
    '@id': `${canonicalProdUrl}#software`,
    name: prod.name,
    applicationCategory: 'DeveloperApplication',
    applicationSubCategory: `${prod.pillarTitle} (${prod.cliBinary})`,
    operatingSystem: releaseData.suite.platforms,
    processorRequirements: 'x64 (AMD64) or ARM64',
    url: canonicalProdUrl,
    image: prod.boxArtUrl,
    description: prod.executiveSummary,
    featureList: prod.capabilities.map((c) => `${c.title}: ${c.description}`),
    license:
      prod.categoryKind === 'creator-mit'
        ? 'https://opensource.org/licenses/MIT'
        : `${origin}/licensing`,
    isPartOf: { '@id': `${origin}/#studio-suite` },
    author: { '@id': `${origin}/#author` },
    publisher: { '@id': `${origin}/#author` },
    brand: { '@id': `${origin}/#brand` }
  };

  // If this product currently has a public release in `release.json`, attach its binary details!
  if (prod.hasPublicDownload && prod.releaseInfo) {
    const r = prod.releaseInfo;
    return {
      ...baseNode,
      alternateName: `${prod.name} — ${r.stage}`,
      softwareVersion: r.numericVersion,
      datePublished: r.releaseDate,
      dateModified: r.releaseDate,
      downloadUrl: r.primaryDownload.url,
      fileSize: r.primaryDownload.size,
      screenshot: r.screenshots.map((s) => s.url),
      releaseNotes: `${r.stage} (${r.releaseDate}) — ${prod.tagline}.`,
      offers: {
        '@type': 'Offer',
        name: `${r.stage} Non-Production Evaluation`,
        price: '0.00',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: `${origin}/download#${prod.slug}`,
        description:
          'Free pre-1.0 Open Technical Preview evaluation under Common Paper Software License Agreement v1.1 across developer workstations, InfoSec sandboxes, and non-production CI/CD branches.'
      }
    };
  }

  return {
    ...baseNode,
    screenshot: prod.previewImgUrl,
    releaseNotes: `${prod.status} — Headless CLI: ${prod.cliBinary} (${prod.manifestExt}).`
  };
}

/**
 * Builds the Schema.org `application/ld+json` `@graph` for any route on
 * `raggiesoftstudio.com`—modeling the **RaggieSoft Studio Suite** as the
 * umbrella ecosystem and all 10 Studio products as co-equal members.
 */
function buildRouteJsonLdGraph(
  opts: PageLayoutOptions,
  canonicalUrl: string,
  ogImg: string
): string {
  const origin = releaseData.siteOrigin;
  const s = releaseData.suite;
  const allProducts = getAllStudioProducts();
  const shippedProducts = getShippedStudioProducts();

  // Umbrella RaggieSoft Studio Suite ecosystem node (`hasPart` -> all 10 products).
  const suiteSoftwareNode: Record<string, unknown> = {
    '@type': 'SoftwareApplication',
    '@id': `${origin}/#studio-suite`,
    name: s.name,
    alternateName: 'RaggieSoft Studio Ecosystem',
    applicationCategory: 'DeveloperApplication',
    applicationSubCategory:
      'Enterprise Software Packaging, Compile-Time WCAG 2.2 AA / Section 508 Compliance, PDF/UA-1, SCORM Training, Offline F1 Help & Localization Suite',
    operatingSystem: s.platforms,
    processorRequirements: 'x64 (AMD64) or ARM64',
    url: `${origin}/`,
    image: s.suiteBoxArtUrl,
    license: `${origin}/licensing`,
    description:
      'Integrated 8-product Windows software delivery, compile-time WCAG 2.2 AA & Section 508 VPAT 2.5 accessibility compliance, PDF/UA-1 document, SCORM/xAPI training, offline F1 help, localization, and digital publishing ecosystem.',
    hasPart: allProducts.map((p) => ({
      '@type': 'SoftwareApplication',
      '@id': `${origin}${p.route}#software`,
      name: p.name,
      url: `${origin}${p.route}`
    })),
    author: { '@id': `${origin}/#author` },
    publisher: { '@id': `${origin}/#author` },
    brand: { '@id': `${origin}/#brand` }
  };

  // MPL-2.0 open-source companion utility nodes (RaggieSoft Prism & RaggieSoft Capsule).
  const companionNodes = releaseData.companionUtilities.map((util) => ({
    '@type': 'SoftwareApplication',
    '@id': `${origin}/download#${util.slug}`,
    name: util.name,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: s.platforms,
    softwareVersion: util.version.replace(/^v/, ''),
    downloadUrl: util.primaryUrl,
    fileSize: util.primarySize,
    isAccessibleForFree: true,
    license: 'https://www.mozilla.org/en-US/MPL/2.0/',
    description: util.summary,
    url: `${origin}/download#${util.slug}`,
    author: { '@id': `${origin}/#author` },
    brand: { '@id': `${origin}/#brand` }
  }));

  // Build route-aware BreadcrumbList (3 levels for `/<slug>-studio` product pages!).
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
      : opts.productProfile
        ? [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'RaggieSoft Studio',
              item: `${origin}/`
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Products',
              item: `${origin}/products`
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: opts.productProfile.name,
              item: canonicalUrl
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
      logo: s.logoSvgUrl,
      image: s.suiteOgImageUrl,
      slogan: s.tagline,
      description:
        'Unincorporated enterprise software engineering brand of Michael P. Ragsdale building the 8-product RaggieSoft Studio ecosystem for Windows software delivery, WCAG 2.2 AA / Section 508 VPAT 2.5 compliance, PDF/UA-1 documents, SCORM/xAPI training, offline F1 help, localization, and digital publishing.'
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: `${origin}/`,
      name: releaseData.brandName,
      inLanguage: 'en-US',
      description:
        'Unified 8-product Windows software delivery, compile-time WCAG 2.2 AA & Section 508 VPAT 2.5 accessibility compliance, and air-gapped developer workstation ecosystem.',
      publisher: { '@id': `${origin}/#author` },
      brand: { '@id': `${origin}/#brand` }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems
    }
  ];

  // Determine the primary entity of the current WebPage:
  // - Individual product pages (`/installer-studio`, `/document-studio`, etc.) -> that product!
  // - Suite-level pages (`/`, `/products`, `/platform`, `/download`) -> `#studio-suite`!
  let mainEntityRef: Record<string, string> | undefined;
  if (opts.productProfile) {
    mainEntityRef = { '@id': `${canonicalUrl}#software` };
  } else if (
    opts.routePath === '/' ||
    opts.routePath === '/products' ||
    opts.routePath === '/platform' ||
    opts.routePath === '/download'
  ) {
    mainEntityRef = { '@id': `${origin}/#studio-suite` };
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

  // Include the umbrella Studio Suite node + shipped releases + MPL-2.0 companion tools on indexable pages.
  if (!opts.noIndex) {
    graph.push(suiteSoftwareNode, ...companionNodes);
    for (const shipped of shippedProducts) {
      if (!opts.productProfile || opts.productProfile.slug !== shipped.slug) {
        graph.push(buildProductJsonLdNode(shipped, origin));
      }
    }
  }

  // On any `/<slug>-studio` product route, emit that product's primary SoftwareApplication node.
  if (opts.productProfile) {
    graph.push(buildProductJsonLdNode(opts.productProfile, origin));
  }

  // On `/`, `/products`, `/platform`, and `/download`, emit the complete 8-tool Studio ItemList!
  if (opts.includePlatformCatalogJsonLd) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${origin}/#platform-catalog`,
      name: 'RaggieSoft Studio 8-Product Ecosystem Catalog',
      description:
        'Complete 8-product RaggieSoft Studio software family: 6 commercial enterprise delivery, compliance, documentation, training, and localization workstations plus 2 free MIT creator workstations.',
      numberOfItems: allProducts.length,
      itemListElement: allProducts.map((tool, index) => ({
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
  const ogImg = opts.ogImageUrl ?? releaseData.suite.suiteOgImageUrl;
  const ogImgMime = ogImg.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg';
  const ogAlt =
    opts.ogImageAlt ??
    'RaggieSoft Studio — 8-Product Enterprise Windows Software Delivery, Accessibility Compliance, and Offline Documentation Ecosystem.';
  const robotsContent = opts.noIndex
    ? 'noindex,follow'
    : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';

  const jsonLd = buildRouteJsonLdGraph(opts, canonicalUrl, ogImg);
  const allProducts = getAllStudioProducts();
  const isProductRoute = Boolean(opts.productProfile);

  // Split the 8 Studio products evenly (4 + 4) across two footer columns so
  // every product in the RaggieSoft Studio ecosystem gets co-equal footer links!
  const firstFiveProducts = allProducts.slice(0, 4);
  const secondFiveProducts = allProducts.slice(4, 8);

  // Render desktop & mobile navigation items with Phosphor icons and `aria-current="page"` on active routes.
  const desktopNavHtml = TOP_NAV_ITEMS.map((item) => {
    const isPrefixMatch =
      opts.routePath !== '/' &&
      Boolean(item.matchPrefix && opts.routePath.startsWith(item.matchPrefix));
    const isHighlighted = isPrefixMatch || Boolean(item.matchProductPages && isProductRoute);
    const ariaCurrent = opts.routePath === item.href ? ' aria-current="page"' : '';
    const activeClasses = isHighlighted
      ? 'bg-blue-50/90 dark:bg-slate-800/90 text-blue-700 dark:text-sky-400 font-semibold'
      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-950 dark:hover:text-white font-medium';
    return `<li class="shrink-0"><a href="${item.href}"${ariaCurrent} class="inline-flex items-center gap-1.5 px-2 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm whitespace-nowrap transition-colors ${activeClasses}"><i class="${item.icon} hidden xl:inline-block text-base text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true"></i><span>${escapeHtml(item.label)}</span></a></li>`;
  }).join('\n              ');

  const mobileNavHtml = TOP_NAV_ITEMS.map((item) => {
    const isPrefixMatch =
      opts.routePath !== '/' &&
      Boolean(item.matchPrefix && opts.routePath.startsWith(item.matchPrefix));
    const isHighlighted = isPrefixMatch || Boolean(item.matchProductPages && isProductRoute);
    const ariaCurrent = opts.routePath === item.href ? ' aria-current="page"' : '';
    const activeClasses = isHighlighted
      ? 'bg-blue-50 dark:bg-slate-800/90 text-blue-700 dark:text-sky-400 font-semibold'
      : 'text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60 font-medium';
    return `<li><a href="${item.href}"${ariaCurrent} class="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm ${activeClasses}"><i class="${item.icon} text-lg text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true"></i><span>${escapeHtml(item.label)}</span></a></li>`;
  }).join('\n            ');

  const hasSidebar = Boolean(opts.sidebar);
  const desktopSidebarHtml = opts.sidebar
    ? renderDesktopFlushSidebar(opts.routePath, opts.sidebar)
    : '';
  // Always include the 10-product family inside the mobile hamburger drawer, even on `/`!
  const mobileSidebarDrawerHtml = renderMobileDrawerSidebarSections(opts.routePath, opts.sidebar);
  // Always use the full-width header container across `/` and internal pages
  // so the top navigation bar has identical breathing room to `/trust` and
  // never jumps horizontally when moving between routes!
  const headerContainerClass = 'w-full px-4 sm:px-6 lg:px-6';

  const renderFooterProductLinks = (items: readonly StudioProductProfile[]): string =>
    items
      .map((p) => {
        const suffix = p.hasPublicDownload
          ? ' (Preview 1)'
          : p.categoryKind === 'creator-mit'
            ? ' (MIT)'
            : '';
        return `<li><a href="${escapeHtml(p.route)}" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">${escapeHtml(p.shortName)}${escapeHtml(suffix)}</a></li>`;
      })
      .join('\n            ');

  return `<!DOCTYPE html>
<html lang="en" data-theme="auto" class="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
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
  <link rel="icon" type="image/svg+xml" href="${escapeHtml(releaseData.suite.logoSvgUrl)}" />
  <link rel="manifest" href="/site.webmanifest" />
  <link rel="alternate" type="text/plain" title="RaggieSoft Studio Ecosystem Summary (llms.txt)" href="${escapeHtml(releaseData.siteOrigin)}/llms.txt" />
  <link rel="alternate" type="text/plain" title="RaggieSoft Studio Complete Suite CLI &amp; Schema Spec (llms-full.txt)" href="${escapeHtml(releaseData.siteOrigin)}/llms-full.txt" />

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:site_name" content="${escapeHtml(releaseData.brandName)}" />
  <meta property="og:logo" content="https://assets.raggiesoft.com/raggiesoft-studio/logo/raggiesoft-studio-logo.png" />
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
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-P9RG9JVYB6"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    (function () {
      var cfg = {};
      var socialEvt = null;
      try {
        var u = new URL(window.location.href);
        var sp = u.searchParams;
        var ref = (document.referrer || '').toLowerCase();
        var fbSrc = ref.indexOf('instagram.com') !== -1 ? 'instagram' : (ref.indexOf('threads.net') !== -1 ? 'threads' : 'facebook');
        var clickMap = [['fbclid', fbSrc, 'social'], ['mibextid', 'facebook', 'social'], ['sfnsn', 'facebook', 'social'], ['fb_source', 'facebook', 'social'], ['fb_ref', 'facebook', 'social'], ['igshid', 'instagram', 'social'], ['igsh', 'instagram', 'social'], ['ttclid', 'tiktok', 'social'], ['li_fat_id', 'linkedin', 'social'], ['twclid', 'x', 'social'], ['rdt_cid', 'reddit', 'social'], ['msclkid', 'bing', 'cpc']];
        for (var i = 0; i < clickMap.length; i++) {
          if (sp.has(clickMap[i][0])) {
            if (!sp.has('utm_source')) cfg.campaign_source = clickMap[i][1];
            if (!sp.has('utm_medium')) cfg.campaign_medium = clickMap[i][2];
            if (!sp.has('utm_campaign')) cfg.campaign_name = clickMap[i][1] + '_share';
            socialEvt = { social_network: clickMap[i][1], click_id_param: clickMap[i][0], landing_path: u.pathname || '/' };
            break;
          }
        }
        var noiseKeys = ['fbclid', 'mibextid', 'sfnsn', 'fb_action_ids', 'fb_action_types', 'fb_source', 'fb_ref', 'igshid', 'igsh', 'ttclid', 'li_fat_id', 'twclid', 'rdt_cid', 'msclkid'];
        var stripped = false;
        for (var j = 0; j < noiseKeys.length; j++) { if (sp.has(noiseKeys[j])) { sp.delete(noiseKeys[j]); stripped = true; } }
        if (stripped) {
          var cleanQuery = sp.toString();
          var cleanRel = u.pathname + (cleanQuery ? '?' + cleanQuery : '') + u.hash;
          cfg.page_location = u.origin + cleanRel;
          var cleanBar = function () { try { if (window.history && typeof window.history.replaceState === 'function') window.history.replaceState(window.history.state, '', cleanRel); } catch (e2) {} };
          if (document.readyState === 'complete') cleanBar(); else window.addEventListener('load', cleanBar, { once: true });
        }
      } catch (e) {}
      gtag('config', 'G-P9RG9JVYB6', cfg);
      if (socialEvt) gtag('event', 'social_click_arrival', socialEvt);
    })();
  </script>
  <script>
    (function(){
      try {
        var saved = localStorage.getItem('rs-studio-theme');
        var mode = (saved === 'light' || saved === 'dark') ? saved : 'auto';
        document.documentElement.setAttribute('data-theme', mode);
      } catch (_e) {
        document.documentElement.setAttribute('data-theme', 'auto');
      }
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
            src="${escapeHtml(releaseData.suite.logoSvgUrl)}"
            alt=""
            width="28"
            height="28"
            class="w-7 h-7 shrink-0"
          />
          <span class="text-base sm:text-lg font-bold tracking-tight whitespace-nowrap text-slate-950 dark:text-white">
            RaggieSoft <span class="text-blue-700 dark:text-sky-400">Studio</span>
          </span>
        </a>

        <nav aria-label="Primary Enterprise Navigation" class="hidden lg:block shrink-0">
          <ul class="flex items-center gap-0.5 whitespace-nowrap">
            ${desktopNavHtml}
          </ul>
        </nav>

        <div class="flex items-center gap-2 shrink-0">
          <button
            type="button"
            data-theme-toggle
            aria-label="Color theme: Auto (follows system). Activate to switch to Light mode."
            class="hidden lg:inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900 text-xs font-semibold whitespace-nowrap shrink-0 text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <i class="ph-duotone ph-desktop text-base text-blue-700 dark:text-sky-400 shrink-0 rs-theme-icon-auto" aria-hidden="true"></i>
            <i class="ph-duotone ph-sun-dim text-base text-amber-600 shrink-0 rs-theme-icon-light" aria-hidden="true"></i>
            <i class="ph-duotone ph-moon text-base text-sky-400 shrink-0 rs-theme-icon-dark" aria-hidden="true"></i>
            <span data-theme-label>Auto</span>
          </button>

          <a
            href="/download"
            class="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 shadow-xs transition-colors"
          >
            <i class="ph-bold ph-download-simple text-base shrink-0" aria-hidden="true"></i>
            <span>Download Center</span>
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
        <div class="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            data-theme-toggle
            data-theme-mobile="true"
            aria-label="Color theme: Auto (follows system). Activate to switch to Light mode."
            class="w-full min-h-11 flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-200/80 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <span class="inline-flex items-center gap-2.5">
              <i class="ph-duotone ph-desktop text-lg text-blue-700 dark:text-sky-400 rs-theme-icon-auto" aria-hidden="true"></i>
              <i class="ph-duotone ph-sun-dim text-lg text-amber-600 rs-theme-icon-light" aria-hidden="true"></i>
              <i class="ph-duotone ph-moon text-lg text-sky-400 rs-theme-icon-dark" aria-hidden="true"></i>
              <span data-theme-label>Theme: Auto (System)</span>
            </span>
            <span class="text-[11px] font-mono font-normal text-slate-500 dark:text-slate-400">Auto &bull; Light &bull; Dark</span>
          </button>
        </div>
        ${mobileSidebarDrawerHtml}
        <div class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <a
            href="/download"
            class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950"
          >
            <i class="ph-bold ph-download-simple text-base" aria-hidden="true"></i>
            <span>Studio Download &amp; Release Center</span>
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
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-200 dark:border-slate-800">
            <div class="lg:col-span-3">
              <div class="flex items-center gap-2.5 mb-3">
                <img src="${escapeHtml(releaseData.suite.logoSvgUrl)}" alt="" width="24" height="24" class="w-6 h-6" />
                <span class="font-bold text-slate-950 dark:text-white">RaggieSoft Studio</span>
              </div>
              <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                8-Product Desktop Delivery, Accessibility &amp; Documentation Ecosystem.<br />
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

            <div class="lg:col-span-3">
              <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">Delivery &amp; Compliance Line</h2>
              <ul class="space-y-2 text-sm">
                ${renderFooterProductLinks(firstFiveProducts)}
                <li class="pt-1"><a href="/products" class="font-semibold text-blue-700 dark:text-sky-400 hover:underline">Compare All 8 Products &rarr;</a></li>
              </ul>
            </div>

            <div class="lg:col-span-3">
              <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">Enablement &amp; Creator Line</h2>
              <ul class="space-y-2 text-sm">
                ${renderFooterProductLinks(secondFiveProducts)}
                <li class="pt-1"><a href="/platform" class="font-semibold text-blue-700 dark:text-sky-400 hover:underline">Shared Suite Architecture &rarr;</a></li>
              </ul>
            </div>

            <div class="lg:col-span-3">
              <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">Suite Governance &amp; Contact</h2>
              <ul class="space-y-2 text-sm mb-4">
                <li><a href="/download" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Suite Download &amp; Release Center</a></li>
                <li><a href="/why-switch" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Executive &amp; Procurement Brief</a></li>
                <li><a href="/trust" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Trust, InfoSec &amp; VPAT 2.5 Center</a></li>
                <li><a href="/licensing" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">Suite Licensing &amp; Path to v1.0 GA</a></li>
                <li><a href="/docs" class="text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-sky-400">CLI, Schemas &amp; /llms.txt Docs</a></li>
              </ul>
              <a
                href="mailto:${escapeHtml(releaseData.contacts.licensing)}"
                class="inline-flex items-center font-mono text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline"
              >
                ${escapeHtml(releaseData.contacts.licensing)}
              </a>
              <p class="mt-1.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                Email correspondence, licensing &amp; technical support are offered in English (US / <code class="font-mono">en-US</code>) only.
              </p>
            </div>
          </div>

          <div class="pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <p class="text-xs text-slate-600 dark:text-slate-400">
              Copyright &copy; 2026 Michael P. Ragsdale. All rights reserved. RaggieSoft, RaggieSoft Studio, and RaggieSoft Media are personal brand names of Michael P. Ragsdale. Commercial Studio tools are governed by the <a href="/licensing" class="underline hover:text-blue-700 dark:hover:text-sky-400">Common Paper Software License Agreement v1.1</a> (with <code class="font-mono">MIT</code> creator IDEs, <code class="font-mono">MPL-2.0</code> utilities &amp; <code class="font-mono">CC BY 4.0</code> schemas).
            </p>

            <a
              href="${escapeHtml(releaseData.suite.sampleVpatLocalPath)}"
              class="inline-flex items-center gap-2 self-start lg:self-auto px-3 py-1.5 rounded-full text-xs font-medium border border-emerald-700/30 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 hover:border-emerald-700 dark:hover:border-emerald-400 transition-colors"
            >
              <span class="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true"></span>
              <span>100% WCAG 2.2 AA Ecosystem &mdash; View Sample VPAT 2.5</span>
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
