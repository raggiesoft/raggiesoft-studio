/**
 * ============================================================================
 * FILE: src/pages/products.ts
 * ROUTE: `/products` (Co-Equal 8-Product Catalog & Comparison Matrix)
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   Why does `raggiesoftstudio.com` have a dedicated `/products` page?
 *     When engineering leaders, procurement officers, or accessibility leads
 *     evaluate a multi-product software suite, they want one canonical catalog
 *     page where **every product in the RaggieSoft Studio family** is presented
 *     side by side on co-equal footing:
 *       1. Umbrella Suite Spotlight (`RaggieSoft Studio Suite` — how all 10
 *          tools install and update cleanly together when bundled).
 *       2. All 10 Individual Studio Products grouped across:
 *            - Pillar 01: Packaging & Zero-Infrastructure Delivery (3 tools)
 *            - Pillar 02: Compile-Time Accessibility & Document Compliance (2 tools)
 *            - Pillar 03: Workforce Training, Offline Help & Localization (3 tools)
 *            - Creator Ecosystem: Free MIT Digital Publishing & Audio IDEs (2 tools)
 *       3. Side-by-Side 10-Product Architectural Matrix comparing IDE binaries,
 *          headless CI/CD compilers, plain-text manifest formats, compliance
 *          outputs, licensing models, and current release availability.
 *       4. Standalone Open-Source (`MPL-2.0`) Companion Desktop Utilities
 *          (`RaggieSoft Prism` & `RaggieSoft Capsule`).
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import { getAllStudioProducts, type StudioProductProfile } from '../data/studio-catalog.js';
import { escapeHtml, type PageLayoutOptions } from '../layouts/BaseLayout.js';

/**
 * Renders a co-equal product card inside `/products`.
 */
function renderCatalogProductCard(prod: StudioProductProfile): string {
  const isShipping = prod.hasPublicDownload;
  const badgeHtml = isShipping
    ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-700/25">
         <i class="ph-fill ph-check-circle text-emerald-600 dark:text-emerald-400" aria-hidden="true"></i>
         <span>${escapeHtml(prod.shortBadge)} &bull; Available Now</span>
       </span>`
    : prod.categoryKind === 'creator-mit'
      ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-sky-50 dark:bg-slate-800 text-blue-800 dark:text-sky-300 border border-blue-600/25">
           <i class="ph-duotone ph-code" aria-hidden="true"></i>
           <span>Coming Soon &bull; Free MIT</span>
         </span>`
      : prod.slug === 'delivery-studio'
        ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-slate-800 text-blue-800 dark:text-sky-300 border border-blue-600/25">
             <i class="ph-duotone ph-package" aria-hidden="true"></i>
             <span>Flagship &bull; Coming Soon</span>
           </span>`
        : `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300/80 dark:border-slate-700">
             <i class="ph-duotone ph-wrench" aria-hidden="true"></i>
             <span>Coming Soon</span>
           </span>`;

  return `
    <article class="rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-600/50 dark:hover:border-sky-400/50 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between shadow-xs transition-colors">
      <div>
        <div class="flex items-start justify-between gap-3 mb-4">
          <a href="${escapeHtml(prod.route)}" class="shrink-0" aria-label="View ${escapeHtml(prod.name)} product page">
            <img src="${escapeHtml(prod.boxArtUrl)}" alt="3D software box art for ${escapeHtml(prod.name)}" width="68" height="84" loading="lazy" class="w-16 h-20 object-contain" />
          </a>
          <div class="text-right">
            ${badgeHtml}
            <div class="mt-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
              ${escapeHtml(prod.ideBinary)} &bull; ${escapeHtml(prod.cliBinary)}
            </div>
          </div>
        </div>

        <h3 class="text-lg font-bold text-slate-950 dark:text-white">
          <a href="${escapeHtml(prod.route)}" class="hover:text-blue-700 dark:hover:text-sky-400">${escapeHtml(prod.name)}</a>
        </h3>
        <p class="mt-1 text-xs font-semibold text-blue-700 dark:text-sky-400">${escapeHtml(prod.tagline)}</p>
        <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${escapeHtml(prod.executiveSummary)}</p>
      </div>

      <div class="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <span class="text-xs font-mono text-slate-500 dark:text-slate-400">Schema: ${escapeHtml(prod.manifestExt)}</span>
        <div class="flex flex-wrap items-center gap-2">
          ${
            isShipping
              ? `<a href="/download#${escapeHtml(prod.slug)}" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 transition-colors">
                   <i class="ph-bold ph-download-simple" aria-hidden="true"></i>
                   <span>Download</span>
                 </a>`
              : ''
          }
          <a href="${escapeHtml(prod.route)}" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors">
            <span>Product Page</span>
            <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </article>`;
}

/**
 * Builds `/products` — the complete RaggieSoft Studio 10-Product Directory & Matrix.
 */
export function buildProductsDirectoryPage(): PageLayoutOptions {
  const s = releaseData.suite;
  const allProducts = getAllStudioProducts();

  const pillarSectionsHtml = releaseData.pillars
    .map((pillar) => {
      const secId = `line-${pillar.id}`;
      const tools = allProducts.filter((p) => p.pillarId === pillar.id);
      const cardsHtml = tools.map((t) => renderCatalogProductCard(t)).join('\n');

      return `
        <section id="${escapeHtml(secId)}" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 p-6 sm:p-8" aria-labelledby="${escapeHtml(secId)}-heading">
          <div class="max-w-3xl mb-6">
            <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
              <i class="ph-duotone ph-stack" aria-hidden="true"></i>
              <span>${escapeHtml(pillar.number)} &bull; Commercial Enterprise Line</span>
            </span>
            <h2 id="${escapeHtml(secId)}-heading" class="mt-1 text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">${escapeHtml(pillar.title)}</h2>
            <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">${escapeHtml(pillar.executiveOutcome)}</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${cardsHtml}
          </div>
        </section>`;
    })
    .join('\n');

  const creatorTools = allProducts.filter((p) => p.categoryKind === 'creator-mit');
  const creatorCardsHtml = creatorTools.map((t) => renderCatalogProductCard(t)).join('\n');

  // Build the 10-row side-by-side comparison matrix so evaluators see every tool as an equal peer.
  const matrixRowsHtml = allProducts
    .map(
      (p) => `
        <tr class="border-t border-slate-200 dark:border-slate-800">
          <th scope="row" class="py-3.5 px-4 font-semibold text-sm text-slate-950 dark:text-white whitespace-nowrap">
            <a href="${escapeHtml(p.route)}" class="inline-flex items-center gap-2 hover:text-blue-700 dark:hover:text-sky-400">
              <i class="${escapeHtml(p.icon)} text-base text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
              <span>${escapeHtml(p.shortName)}</span>
            </a>
          </th>
          <td class="py-3.5 px-4 text-xs font-mono text-slate-700 dark:text-slate-300">
            <div>${escapeHtml(p.ideBinary)}</div>
            <div class="text-slate-500 dark:text-slate-400">${escapeHtml(p.cliBinary)}</div>
          </td>
          <td class="py-3.5 px-4 text-xs font-mono text-slate-700 dark:text-slate-300">${escapeHtml(p.manifestExt)}</td>
          <td class="py-3.5 px-4 text-xs text-emerald-800 dark:text-emerald-300 font-medium">${escapeHtml(p.complianceOutput)}</td>
          <td class="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-400">${p.categoryKind === 'creator-mit' ? 'Free MIT' : 'Common Paper SLA v1.1'}</td>
          <td class="py-3.5 px-4 text-xs whitespace-nowrap">
            ${
              p.hasPublicDownload
                ? `<a href="/download#${escapeHtml(p.slug)}" class="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">${escapeHtml(p.shortBadge)} (Download)</a>`
                : `<a href="${escapeHtml(p.route)}" class="font-medium text-blue-700 dark:text-sky-400 hover:underline">Coming Soon (Specs &rarr;)</a>`
            }
          </td>
        </tr>`
    )
    .join('\n');

  const companionCardsHtml = releaseData.companionUtilities
    .map(
      (util) => `
        <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2">
              <code class="text-xs font-mono font-bold text-blue-700 dark:text-sky-400">${escapeHtml(util.binary)}</code>
              <span class="px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-700/25">${escapeHtml(util.license)}</span>
            </div>
            <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">${escapeHtml(util.name)} (${escapeHtml(util.version)})</h3>
            <p class="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">${escapeHtml(util.summary)}</p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <span class="text-[11px] font-mono text-slate-500 dark:text-slate-400">Available Now &bull; x64 &amp; ARM64</span>
            <a href="/download#${escapeHtml(util.slug)}" class="text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">Download Standalone &rarr;</a>
          </div>
        </article>`
    )
    .join('\n');

  const heroHtml = `
    <section id="overview" class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-8">
          <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
            <i class="ph-duotone ph-squares-four text-sm" aria-hidden="true"></i>
            <span>Complete Product Line &bull; 8 Native Workstations &amp; Compilers</span>
          </span>
          <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
            RaggieSoft Studio Product Directory
          </h1>
          <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Every RaggieSoft Studio workstation is engineered as a standalone native Windows <code class="font-mono text-sm">x64</code> and <code class="font-mono text-sm">ARM64</code> IDE + headless CI/CD compiler AND as a modular workload inside the unified <strong>${escapeHtml(s.name)}</strong>.
          </p>
        </div>
        <div class="lg:col-span-4 flex justify-center lg:justify-end">
          <img src="${escapeHtml(s.suiteBoxArtUrl)}" alt="3D Collector's Box Art for the 8-product RaggieSoft Studio Suite" width="160" height="200" class="max-h-48 w-auto object-contain drop-shadow-md" />
        </div>
      </div>
    </section>`;

  const innerContent = `
    <section id="suite-bundle" class="scroll-mt-24 rounded-2xl border-2 border-blue-700/35 dark:border-sky-500/35 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs" aria-labelledby="suite-bundle-heading">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-5 mb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">Umbrella Workload Installer &bull; Single Installed-Apps Entry</span>
          <h2 id="suite-bundle-heading" class="mt-1 text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">${escapeHtml(s.name)}</h2>
        </div>
        <span class="self-start md:self-auto px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700">
          Upcoming Unified Suite Chainer
        </span>
      </div>
      <p class="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
        As sibling RaggieSoft Studio products launch alongside flagship <a href="/delivery-studio" class="underline font-semibold text-blue-700 dark:text-sky-400">Delivery Studio</a>, organizations can deploy any individual tool on its own OR install multiple Studio workloads through one unified <strong>RaggieSoft Studio Suite</strong> bootstrapper—featuring monotonic dual-bar suite progress, shared <code class="font-mono text-xs">HKLM\\Software\\RaggieSoft\\HelpModules</code> offline <code class="font-mono text-xs">F1</code> search, and a single clean maintenance entry in Windows <em>Installed apps</em>.
      </p>
    </section>

    ${pillarSectionsHtml}

    <section id="line-creator" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 p-6 sm:p-8" aria-labelledby="line-creator-heading">
      <div class="max-w-3xl mb-6">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          <i class="ph-duotone ph-book-open-text" aria-hidden="true"></i>
          <span>Creator Ecosystem &bull; 100% Free MIT License</span>
        </span>
        <h2 id="line-creator-heading" class="mt-1 text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
          Open-Source Digital Publishing &amp; Synchronized Audio Workstations
        </h2>
        <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Co-equal members of the 8-tool RaggieSoft Studio family licensed free forever under the MIT License for authors, academic presses, podcasters, and musicians.
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${creatorCardsHtml}
      </div>
    </section>

    <section id="comparison-matrix" class="scroll-mt-24" aria-labelledby="matrix-heading">
      <div class="max-w-3xl mb-6">
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">Technical Fleet Summary</span>
        <h2 id="matrix-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
          8-Product IDE, CLI, Schema &amp; Compliance Matrix
        </h2>
      </div>
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <caption class="sr-only">Side-by-side comparison of all 8 RaggieSoft Studio products, binaries, schemas, compliance outputs, and release status</caption>
            <thead>
              <tr class="bg-slate-100/90 dark:bg-slate-950/80 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <th scope="col" class="py-3 px-4">Product</th>
                <th scope="col" class="py-3 px-4">IDE &amp; Headless CLI</th>
                <th scope="col" class="py-3 px-4">Plain-Text Schema</th>
                <th scope="col" class="py-3 px-4">Compliance Output</th>
                <th scope="col" class="py-3 px-4">License</th>
                <th scope="col" class="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              ${matrixRowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="companion-utilities" class="scroll-mt-24" aria-labelledby="companion-heading">
      <div class="max-w-3xl mb-6">
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Mozilla Public License 2.0 (MPL-2.0)</span>
        <h2 id="companion-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
          Free Standalone Companion Desktop Utilities
        </h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Shipped both inside Delivery Studio and as standalone open-source Windows <code class="font-mono text-xs">x64</code> &amp; <code class="font-mono text-xs">ARM64</code> tools:
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${companionCardsHtml}
      </div>
    </section>
  `;

  return {
    routePath: '/products',
    breadcrumbLabel: 'All 8 Studio Products',
    seoTitle: 'All 8 Products & Suite Matrix | RaggieSoft Studio',
    seoDescription:
      'Compare all 8 RaggieSoft Studio products across unified software delivery, WCAG 2.2 AA & PDF/UA-1 compliance, SCORM training, F1 help, and L10n.',
    ogImageUrl: s.suiteOgImageUrl,
    ogImageAlt: 'Directory and comparison matrix of all 8 RaggieSoft Studio products.',
    includePlatformCatalogJsonLd: true,
    sidebar: {
      sectionLinks: [
        { id: 'overview', label: 'Directory Overview', icon: 'ph-duotone ph-squares-four' },
        { id: 'suite-bundle', label: 'Unified Studio Suite', icon: 'ph-duotone ph-package' },
        { id: 'line-delivery', label: 'Pillar 01: Delivery & F1 Help', icon: 'ph-duotone ph-rocket-launch' },
        { id: 'line-compliance', label: 'Pillar 02: WCAG & PDF/UA-1', icon: 'ph-duotone ph-shield-check' },
        { id: 'line-enablement', label: 'Pillar 03: Training & L10n', icon: 'ph-duotone ph-graduation-cap' },
        { id: 'line-creator', label: 'Free MIT Creator IDEs', icon: 'ph-duotone ph-book-open-text' },
        { id: 'comparison-matrix', label: '8-Product Spec Matrix', icon: 'ph-duotone ph-table' },
        { id: 'companion-utilities', label: 'MPL-2.0 Companion Tools', icon: 'ph-duotone ph-cube' }
      ]
    },
    bodyHtml: `${heroHtml}<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">${innerContent}</div>`
  };
}
