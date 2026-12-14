/**
 * ============================================================================
 * FILE: src/pages/product-pages.ts
 * ROUTES: All 8 RaggieSoft Studio Product Pages
 *   - `/delivery-studio`      (`installwithoutlimits.com` 301 target)
 *   - `/help-studio`
 *   - `/accessibility-studio` (`a11y.raggiesoft.com` 301 target)
 *   - `/document-studio`
 *   - `/training-studio`
 *   - `/localization-studio`
 *   - `/publishing-studio`
 *   - `/audio-studio`
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   Why do all 10 RaggieSoft Studio products share one co-equal page builder?
 *     1. Equal Footing Across the Entire Ecosystem:
 *        Previously, `Installer Studio` acted like the entire website while
 *        the other nine RaggieSoft Studio products had tiny placeholder blurbs.
 *        Now, every product in the RaggieSoft Studio family—whether already
 *        offering Open Technical Preview downloads (`hasPublicDownload: true`)
 *        or in active development (`hasPublicDownload: false`)—renders with the
 *        exact same 5-section architectural depth:
 *          - Section 1 (`#overview`)        : Ecosystem family badge, 3D box art
 *            + emblem lightbox, problem statement, IDE/CLI strip, and CTAs.
 *          - Section 2 (`#capabilities`)    : Four concrete capability cards.
 *          - Section 3 (`#cli-and-manifest`): Headless CI/CD CLI command,
 *            plain-text project manifest sample, and `CC BY 4.0` schema links.
 *          - Section 4 (`#gallery`)         : Interactive `<dialog>` lightbox
 *            gallery of IDE screenshots, UI mockups, or product emblems.
 *          - Section 5 (`#distribution`)    : Signed binary & SHA-256 download
 *            table when `hasPublicDownload` is `true`, or a dignified release
 *            channel specification card while in active development.
 *          - Section 6 (`#ecosystem`)       : Concrete interoperability links
 *            showing how this tool connects with its sibling Studio tools.
 *     2. Zero Refactoring Required as Sibling Tools Launch:
 *        Because distribution tables are driven directly from `release.json`,
 *        launching any sibling Studio product in the future requires only
 *        adding its `productReleases[<slug>]` entry and setting
 *        `"hasPublicDownload": true`!
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import {
  getAllStudioProducts,
  type StudioProductProfile
} from '../data/studio-catalog.js';
import { escapeHtml, type PageLayoutOptions } from '../layouts/BaseLayout.js';

/**
 * Concise, <= 155-character SEO meta descriptions tailored to each of the 10
 * RaggieSoft Studio products so search engines index every product on its own
 * domain expertise.
 */
const PRODUCT_SEO_DESCRIPTIONS: Readonly<Record<string, string>> = {
  'delivery-studio':
    'RaggieSoft Delivery Studio: unified Windows x64/ARM64 MSI, Two-Stage Web EXE, Collector DVD Hub, Kiosk & App Shelf compiler with VPAT 2.5 output.',
  'accessibility-studio':
    'RaggieSoft Accessibility Studio: source-level HTML5, WAI-ARIA, CSS contrast, and WebVTT caption auditor with guided diffs and SARIF 2.1.0 CI/CD gates.',
  'document-studio':
    'RaggieSoft Document Studio: deterministically compile tagged ISO 14289-1 (PDF/UA-1) manuals and accessible AcroForm PDFs with Matterhorn verification.',
  'training-studio':
    'RaggieSoft Training Studio: compile bandwidth-resilient WCAG 2.2 AA SCORM 1.2, SCORM 2004, xAPI, and cmi5 compliance training from plain-text source.',
  'help-studio':
    'RaggieSoft Help Studio: rescue legacy CHM/WinHelp archives and compile sub-5ms offline Windows F1 documentation viewers and static web reference portals.',
  'localization-studio':
    'RaggieSoft Localization Studio: 100% local UI string and WebVTT caption localization with compile-time placeholder and Win32 &Key mnemonic validation.',
  'publishing-studio':
    'RaggieSoft Publishing Studio (Free MIT): compile accessible digital books, Story Crossroads branching narratives, and author-signed reader add-ons.',
  'audio-studio':
    'RaggieSoft Audio Studio (Free MIT): real-time waveform tap-to-sync WebVTT caption studio, <= 22 CPS accessibility gate, and ISO 3901 ISRC validator.'
};

/**
 * Renders the `#distribution` section for a Studio product:
 *   - When `prod.hasPublicDownload && prod.releaseInfo` is present, renders the
 *     complete signed binary & SHA-256 verification table (plus companion
 *     `MPL-2.0` utilities when viewing `installer-studio`).
 *   - Otherwise, renders a clean, first-class Release Channel & Target Platform
 *     specification card without treating the product as a footnote.
 */
function renderProductDistributionSection(prod: StudioProductProfile): string {
  if (prod.hasPublicDownload && prod.releaseInfo) {
    const r = prod.releaseInfo;
    const artifactRows = r.artifacts
      .map(
        (art) => `
          <tr class="border-t border-slate-200 dark:border-slate-800">
            <td class="py-3.5 px-4">
              <div class="font-semibold text-sm text-slate-950 dark:text-white">${escapeHtml(art.role)}</div>
              <div class="font-mono text-xs text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(art.fileName)}</div>
            </td>
            <td class="py-3.5 px-4 text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">${escapeHtml(art.arch)} (${escapeHtml(art.size)})</td>
            <td class="py-3.5 px-4">
              <div class="flex items-center gap-2">
                <code class="text-[11px] font-mono text-slate-600 dark:text-slate-400">${escapeHtml(art.sha256.slice(0, 16))}&hellip;</code>
                <button
                  type="button"
                  data-copy-text="${escapeHtml(art.sha256)}"
                  class="px-2 py-1 rounded text-[11px] font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  aria-label="Copy full SHA-256 checksum for ${escapeHtml(art.fileName)}"
                >
                  <span data-copy-label>Copy SHA-256</span>
                </button>
              </div>
            </td>
            <td class="py-3.5 px-4 text-right whitespace-nowrap">
              <a
                href="${escapeHtml(art.url)}"
                class="inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors"
              >
                Download
              </a>
            </td>
          </tr>`
      )
      .join('\n');

    const companionNote =
      prod.slug === 'delivery-studio'
        ? `<div class="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
             <div class="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
               <strong class="text-slate-950 dark:text-white">Bundled &amp; Standalone Open-Source Companion Tools (MPL-2.0):</strong>
               Delivery Studio includes <strong>RaggieSoft Prism</strong> (<code class="font-mono">msiprism.exe</code> 64-bit MSI SQL editor &amp; Two-MSI &rarr; <code class="font-mono">.MSP</code> Patch Builder) and <strong>RaggieSoft Capsule</strong> (<code class="font-mono">rswsfx.exe</code> LZMS self-extractor), also available as standalone downloads in the Studio Download Center.
             </div>
             <a href="/download#companion-utilities" class="shrink-0 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
               Standalone MPL-2.0 Utilities &rarr;
             </a>
           </div>`
        : '';

    return `
      <section id="distribution" class="scroll-mt-24" aria-labelledby="dist-heading">
        <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Signed Public Release &bull; ${escapeHtml(r.stage)} (${escapeHtml(r.version)})
            </span>
            <h2 id="dist-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
              Download ${escapeHtml(prod.name)} Binaries &amp; SHA-256 Checksums
            </h2>
            <p class="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Signed via ${escapeHtml(r.signingAuthority)}. Zero registration walls and zero outbound telemetry.
            </p>
          </div>
          <div class="flex flex-wrap gap-2.5 shrink-0">
            <a href="${escapeHtml(r.checksumsTxtUrl)}" class="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
              SHA256SUMS.txt
            </a>
            <a href="${escapeHtml(r.vpatLocalPath)}" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-emerald-700/35 dark:border-emerald-500/35 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300">
              HTML5 VPAT 2.5 Report
            </a>
          </div>
        </div>

        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <caption class="sr-only">Signed Windows 11 x64 and ARM64 downloads and SHA-256 checksums for ${escapeHtml(prod.name)}</caption>
              <thead>
                <tr class="bg-slate-100/90 dark:bg-slate-950/80 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  <th scope="col" class="py-3 px-4">Distribution Artifact</th>
                  <th scope="col" class="py-3 px-4">Target Silicon</th>
                  <th scope="col" class="py-3 px-4">SHA-256 Digest</th>
                  <th scope="col" class="py-3 px-4 text-right">Download</th>
                </tr>
              </thead>
              <tbody>
                ${artifactRows}
              </tbody>
            </table>
          </div>
        </div>
        ${companionNote}
      </section>`;
  }

  return `
    <section id="distribution" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs" aria-labelledby="dist-heading">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 mb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
            Release Distribution Channel &bull; ${escapeHtml(prod.status)}
          </span>
          <h2 id="dist-heading" class="mt-1 text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
            Coming Soon &mdash; Release Packaging &amp; Governance Specification
          </h2>
        </div>
        <span class="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-slate-800 text-blue-800 dark:text-sky-300 border border-blue-600/25 dark:border-sky-500/30">
          Coming Soon
        </span>
      </div>

      <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <strong>${escapeHtml(prod.name)}</strong> is actively engineered on our suite-wide static <code class="font-mono text-xs">/MT</code> Win32 C++20 standard. Upon reaching Open Technical Preview, signed <code class="font-mono text-xs">x64</code>, <code class="font-mono text-xs">ARM64</code>, Universal Web, Air-Gapped Offline, and silent <code class="font-mono text-xs">.msi</code> installers—together with <code class="font-mono text-xs">SHA256SUMS.txt</code> and a compiler-emitted HTML5 VPAT 2.5 report—will publish directly to this page and <a href="/download" class="underline font-semibold text-blue-700 dark:text-sky-400">/download</a>.
      </p>

      <dl class="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs">
        <div>
          <dt class="text-slate-500 dark:text-slate-400">Target Silicon &amp; Install Path</dt>
          <dd class="mt-1 font-semibold text-slate-950 dark:text-white">${escapeHtml(releaseData.suite.platforms)}</dd>
          <dd class="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">Program Files\\RaggieSoft\\RaggieSoft Studio\\</dd>
        </div>
        <div>
          <dt class="text-slate-500 dark:text-slate-400">Workstation &amp; CI/CD Binaries</dt>
          <dd class="mt-1 font-mono font-semibold text-slate-950 dark:text-white">${escapeHtml(prod.ideBinary)} &amp; ${escapeHtml(prod.cliBinary)}</dd>
          <dd class="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">Zero outbound network telemetry</dd>
        </div>
        <div>
          <dt class="text-slate-500 dark:text-slate-400">Licensing Governance</dt>
          <dd class="mt-1 font-semibold text-slate-950 dark:text-white">${escapeHtml(prod.licenseSummary)}</dd>
          <dd class="mt-0.5"><a href="${escapeHtml(prod.licenseUrl)}" class="text-[11px] font-semibold text-blue-700 dark:text-sky-400 hover:underline">Review Suite Licensing &rarr;</a></dd>
        </div>
      </dl>

      <div class="mt-6 flex flex-wrap gap-3">
        <a
          href="mailto:${escapeHtml(releaseData.contacts.licensing)}?subject=${encodeURIComponent(prod.name + ' Preview Milestone Inquiry')}"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors"
        >
          <i class="ph-bold ph-envelope-simple" aria-hidden="true"></i>
          <span>Request Preview Milestone Briefing</span>
        </a>
        <a
          href="/download"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <i class="ph-duotone ph-download-simple" aria-hidden="true"></i>
          <span>View Currently Released Studio Tools</span>
        </a>
      </div>
    </section>`;
}

/**
 * Builds all 10 RaggieSoft Studio `/<slug>-studio` product pages using one
 * identical, co-equal architectural layout!
 */
export function buildProductPages(): readonly PageLayoutOptions[] {
  const allProducts = getAllStudioProducts();

  return allProducts.map((prod) => {
    const isShipping = Boolean(prod.hasPublicDownload && prod.releaseInfo);
    const r = prod.releaseInfo;

    const statusPillHtml = isShipping && r
      ? `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-700/25">
           <i class="ph-fill ph-check-circle text-emerald-600 dark:text-emerald-400" aria-hidden="true"></i>
           <span>${escapeHtml(r.stage)} &bull; Available Now</span>
         </span>`
      : prod.categoryKind === 'creator-mit'
        ? `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 dark:bg-slate-900 text-blue-800 dark:text-sky-300 border border-blue-600/25">
             <i class="ph-duotone ph-code" aria-hidden="true"></i>
             <span>Coming Soon &bull; 100% Free MIT License</span>
           </span>`
        : prod.slug === 'delivery-studio'
          ? `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-slate-900 text-blue-800 dark:text-sky-300 border border-blue-600/25">
               <i class="ph-duotone ph-package" aria-hidden="true"></i>
               <span>Coming Soon &bull; Unifying Installer, Launcher &amp; Showcase Studio</span>
             </span>`
          : `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700">
               <i class="ph-duotone ph-wrench" aria-hidden="true"></i>
               <span>Coming Soon &bull; In Active Development</span>
             </span>`;

    const heroCtasHtml =
      isShipping && r
        ? `<div class="mt-7 flex flex-wrap gap-3">
             <a href="${escapeHtml(r.primaryDownload.url)}" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors">
               <i class="ph-bold ph-download-simple" aria-hidden="true"></i>
               <span>Download Universal Setup (${escapeHtml(r.primaryDownload.size)})</span>
             </a>
             <a href="${escapeHtml(r.offlineUniversalDownload.url)}" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
               <i class="ph-duotone ph-hard-drives" aria-hidden="true"></i>
               <span>Air-Gapped Offline (${escapeHtml(r.offlineUniversalDownload.size)})</span>
             </a>
             <a href="#distribution" class="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
               <span>All MSI &amp; SHA-256</span>
               <i class="ph-bold ph-arrow-down" aria-hidden="true"></i>
             </a>
           </div>`
        : `<div class="mt-7 flex flex-wrap gap-3">
             <a href="#cli-and-manifest" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors">
               <i class="ph-duotone ph-terminal-window" aria-hidden="true"></i>
               <span>Inspect CLI &amp; Manifest Spec</span>
             </a>
             <a href="#ecosystem" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
               <i class="ph-duotone ph-git-merge" aria-hidden="true"></i>
               <span>Suite Interoperability</span>
             </a>
             <a href="mailto:${escapeHtml(releaseData.contacts.licensing)}?subject=${encodeURIComponent(prod.name + ' Preview Briefing')}" class="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
               <span>Milestone Inquiry</span>
               <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
             </a>
           </div>`;

    const capabilityCardsHtml = prod.capabilities
      .map(
        (cap) => `
          <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
            <div class="w-10 h-10 rounded-lg bg-blue-50 dark:bg-slate-800 border border-blue-600/25 flex items-center justify-center text-blue-700 dark:text-sky-400 text-xl mb-4">
              <i class="${escapeHtml(cap.icon)}" aria-hidden="true"></i>
            </div>
            <h3 class="text-base font-bold text-slate-950 dark:text-white">${escapeHtml(cap.title)}</h3>
            <p class="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">${escapeHtml(cap.description)}</p>
          </article>`
      )
      .join('\n');

    const combinedCodeBlock = `# Headless CI/CD compilation & compliance verification:
$ ${prod.cliSampleCommand}

# Plain-text, Git-diffable project manifest (${prod.manifestFileName}):
${prod.manifestSnippet}`;

    const schemaBadgesHtml = prod.schemaLinks
      .map(
        (schemaPath) =>
          `<a href="${escapeHtml(schemaPath)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-blue-700 dark:text-sky-400 hover:border-blue-600 dark:hover:border-sky-400 transition-colors"><i class="ph-duotone ph-brackets-curly" aria-hidden="true"></i><span>${escapeHtml(schemaPath)}</span></a>`
      )
      .join('\n            ');

    const galleryCardsHtml = prod.visualGallery
      .map(
        (shot) => `
          <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs flex flex-col">
            <button
              type="button"
              data-open-dialog="dlg-${escapeHtml(prod.slug)}-${escapeHtml(shot.id)}"
              class="group relative block w-full text-left bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 cursor-pointer overflow-hidden"
              aria-label="Inspect full-size visual: ${escapeHtml(shot.title)}"
            >
              <img
                src="${escapeHtml(shot.url)}"
                alt="${escapeHtml(shot.alt)}"
                loading="lazy"
                class="w-full h-52 object-cover object-top group-hover:scale-[1.02] transition-transform"
              />
              <span class="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-950/85 text-white">
                Expand View
              </span>
            </button>
            <div class="p-4 flex-1">
              <h3 class="text-sm font-bold text-slate-950 dark:text-white">${escapeHtml(shot.title)}</h3>
              <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">${escapeHtml(shot.caption)}</p>
            </div>
          </article>

          <dialog
            id="dlg-${escapeHtml(prod.slug)}-${escapeHtml(shot.id)}"
            class="studio-lightbox m-auto max-w-5xl w-[94vw] rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-0 shadow-2xl"
            aria-labelledby="dlg-title-${escapeHtml(prod.slug)}-${escapeHtml(shot.id)}"
          >
            <div class="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <h3 id="dlg-title-${escapeHtml(prod.slug)}-${escapeHtml(shot.id)}" class="text-base font-semibold text-slate-950 dark:text-white">
                ${escapeHtml(shot.title)}
              </h3>
              <button
                type="button"
                data-close-dialog
                class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Close (Esc)
              </button>
            </div>
            <div class="p-5 bg-slate-100 dark:bg-slate-950">
              <img src="${escapeHtml(shot.url)}" alt="${escapeHtml(shot.alt)}" class="w-full h-auto max-h-[72vh] object-contain mx-auto rounded-lg" />
            </div>
            <div class="px-5 py-3.5 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
              ${escapeHtml(shot.caption)}
            </div>
          </dialog>`
      )
      .join('\n');

    const connectionsHtml = prod.ecosystemConnections
      .map(
        (conn) => `
          <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 flex flex-col justify-between">
            <div>
              <div class="text-xs font-mono font-semibold text-blue-700 dark:text-sky-400">
                ${escapeHtml(prod.shortName)} &harr; ${escapeHtml(conn.targetName)}
              </div>
              <p class="mt-2 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                ${escapeHtml(conn.workflow)}
              </p>
            </div>
            <a href="${escapeHtml(conn.targetRoute)}" class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
              <span>Explore ${escapeHtml(conn.targetName)}</span>
              <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
            </a>
          </article>`
      )
      .join('\n');

    const distributionHtml = renderProductDistributionSection(prod);

    const productionShowcaseHtml =
      prod.slug === 'delivery-studio'
        ? `
      <section id="production-showcase" class="scroll-mt-24 rounded-2xl border border-blue-600/30 dark:border-sky-500/30 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs" aria-labelledby="showcase-heading">
        <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-5 mb-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
              Production Reference Deployment &bull; Powered by RaggieSoft Delivery Studio v0.1.0
            </span>
            <h2 id="showcase-heading" class="mt-1 text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
              Live Reference Application: Lexic&ograve;n Valdaur&agrave;n
            </h2>
          </div>
          <a
            href="https://valdaura.raggiesoft.com/learn"
            class="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors shrink-0"
          >
            <span>Inspect Live Deployment (valdaura.raggiesoft.com)</span>
            <i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i>
          </a>
        </div>

        <div class="rounded-xl border border-amber-600/30 dark:border-amber-500/30 bg-amber-50/80 dark:bg-amber-950/30 p-4 mb-6 text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200" role="note" aria-label="Fictional worldbuilding context disclosure">
          <strong class="text-slate-950 dark:text-white">Fictional Worldbuilding Context:</strong>
          <em>Republica de Valdaura</em>, the <em>Institut Nacion&agrave;ld de la Lengua Valdaurana</em>, and the novel <em>The Keys to Pieralta</em> (<em>Ocean View Archives</em>) are <strong>works of fiction</strong> created by Michael P. Ragsdale (not a real-world sovereign state or government agency). <strong>Lexic&ograve;n Valdaur&agrave;n</strong> is a real, Microsoft Azure Artifact&ndash;signed Windows 11 (<code class="font-mono text-xs">x64</code> &amp; <code class="font-mono text-xs">ARM64</code>) <code class="font-mono text-xs">.NET 11</code> desktop dictionary and morphology suite packaged and delivered in production by <strong>RaggieSoft Delivery Studio v0.1.0</strong>.
        </div>

        <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mb-6">
          Engineered specifically to put Windows Installer (<code class="font-mono text-xs">msi.dll</code>), <code class="font-mono text-xs">RsWebStub.exe</code>, and <code class="font-mono text-xs">SetupWizard.exe</code> through demanding enterprise scenarios, <strong>Lexic&ograve;n Valdaur&agrave;n</strong> exercises four core Delivery Studio capabilities from a single plain-text <code class="font-mono text-xs">.rsdp</code> manifest:
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <h3 class="font-bold text-slate-950 dark:text-white flex items-center gap-2">
              <i class="ph-duotone ph-cloud-arrow-down text-blue-700 dark:text-sky-400 text-base" aria-hidden="true"></i>
              <span>Tiny ~386 KB Web EXE + Air-Gapped .NET 11 Offline EXE</span>
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Uses <code class="font-mono">Distribution = download</code> alongside <code class="font-mono">OfflineDistribution = embedded</code> on <code class="font-mono">[Prerequisite.DotNet11]</code> so online users download a ~386 KB Stage 1 bootstrapper while air-gapped workstations receive a self-contained Universal Offline EXE embedding Microsoft&rsquo;s signed <code class="font-mono">x64</code> and <code class="font-mono">ARM64</code> <code class="font-mono">.NET 11.0 Desktop Runtime</code> installers.
            </p>
          </article>

          <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <h3 class="font-bold text-slate-950 dark:text-white flex items-center gap-2">
              <i class="ph-duotone ph-translate text-blue-700 dark:text-sky-400 text-base" aria-hidden="true"></i>
              <span>9-Language Multilingual Setup (.rslang + App Handoff)</span>
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Auto-detects Windows display locales across American, British, and Canadian English, German, European and Qu&eacute;bec French, Czech, Classical Roman Latin, and constructed Valdaur&agrave;n (<code class="font-mono">x-valdauran</code>), persisting <code class="font-mono">UI_LANGUAGE</code> and passing <code class="font-mono">--lang=</code> on first launch.
            </p>
          </article>

          <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <h3 class="font-bold text-slate-950 dark:text-white flex items-center gap-2">
              <i class="ph-duotone ph-tree-structure text-blue-700 dark:text-sky-400 text-base" aria-hidden="true"></i>
              <span>14-Feature, 3-Level msi.dll Install-on-Demand Tree</span>
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Installs core <code class="font-mono">x-valdauran</code> and <code class="font-mono">en-US</code> packs locally while advertising 7 additional dictionary packs, spoken prosody cues, and a <strong>RaggieSoft Help Studio</strong> offline <code class="font-mono">F1</code> handbook (<code class="font-mono">SourceCache = programdata</code>) for live non-elevated <code class="font-mono">MsiConfigureFeatureW</code> materialization.
            </p>
          </article>

          <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <h3 class="font-bold text-slate-950 dark:text-white flex items-center gap-2">
              <i class="ph-duotone ph-shield-check text-blue-700 dark:text-sky-400 text-base" aria-hidden="true"></i>
              <span>RaggieScript MSI Custom Actions &amp; Bundled RsUpdate.exe</span>
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Executes type-checked <code class="font-mono">use delivery;</code> custom actions inside the MSI transaction via <code class="font-mono">RsscMsiCa.dll</code> and bundles a white-labeled <code class="font-mono">LexiconValdauranUpdater.exe</code> verifying static-CDN <code class="font-mono">release-manifest.json</code> SHA-256 feeds.
            </p>
          </article>
        </div>
      </section>`
        : '';

    const heroHtml = `
      <section id="overview" class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-8">
            <div class="flex flex-wrap items-center gap-2.5 mb-4">
              <a href="/products" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-50 dark:bg-slate-900 text-blue-800 dark:text-sky-300 border border-blue-600/25 hover:border-blue-600 dark:hover:border-sky-400 transition-colors">
                <i class="ph-duotone ph-squares-four" aria-hidden="true"></i>
                <span>RaggieSoft Studio &bull; ${escapeHtml(prod.pillarNumber)}</span>
              </a>
              ${statusPillHtml}
            </div>

            <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
              ${escapeHtml(prod.name)}
            </h1>
            <p class="mt-1.5 text-sm sm:text-base font-semibold text-blue-700 dark:text-sky-400">
              ${escapeHtml(prod.tagline)}
            </p>
            <p class="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              ${escapeHtml(prod.problemSolved)}
            </p>

            <div class="mt-5 flex flex-wrap gap-2 text-xs font-mono text-slate-600 dark:text-slate-300">
              <span class="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">IDE: ${escapeHtml(prod.ideBinary)}</span>
              <span class="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">CLI: ${escapeHtml(prod.cliBinary)}</span>
              <span class="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">Schema: ${escapeHtml(prod.manifestExt)}</span>
            </div>

            ${heroCtasHtml}
          </div>

          <div class="lg:col-span-4 flex justify-center">
            <button
              type="button"
              data-open-dialog="dlg-hero-art-${escapeHtml(prod.slug)}"
              class="group rounded-2xl p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-sky-400 transition-colors cursor-pointer"
              aria-label="Inspect 3D retail box and master emblem for ${escapeHtml(prod.name)}"
            >
              <img
                src="${escapeHtml(prod.boxArtUrl)}"
                alt="3D retail software box for ${escapeHtml(prod.name)}"
                class="max-h-64 w-auto object-contain drop-shadow-lg group-hover:scale-[1.02] transition-transform"
              />
              <span class="mt-3 block text-center text-[11px] font-mono text-slate-500 dark:text-slate-400">
                Inspect Box &amp; Emblem
              </span>
            </button>

            <dialog
              id="dlg-hero-art-${escapeHtml(prod.slug)}"
              class="studio-lightbox m-auto max-w-4xl w-[94vw] rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-0 shadow-2xl"
              aria-labelledby="dlg-hero-art-title-${escapeHtml(prod.slug)}"
            >
              <div class="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span class="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-sky-400">RaggieSoft Studio Product Identity</span>
                  <h2 id="dlg-hero-art-title-${escapeHtml(prod.slug)}" class="text-base font-bold text-slate-950 dark:text-white">${escapeHtml(prod.name)}</h2>
                </div>
                <button
                  type="button"
                  data-close-dialog
                  class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Close (Esc)
                </button>
              </div>
              <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 dark:bg-slate-950 items-center">
                <div class="flex justify-center">
                  <img src="${escapeHtml(prod.boxArtUrl)}" alt="3D retail box art for ${escapeHtml(prod.name)}" class="max-h-72 w-auto object-contain" />
                </div>
                <div class="flex justify-center">
                  <img src="${escapeHtml(prod.keyartUrl)}" alt="1:1 master studio emblem for ${escapeHtml(prod.name)}" class="max-h-72 w-auto object-contain rounded-xl border border-slate-200 dark:border-slate-800" />
                </div>
              </div>
            </dialog>
          </div>
        </div>
      </section>`;

    const innerContent = `
      <section id="capabilities" class="scroll-mt-24" aria-labelledby="cap-heading">
        <div class="max-w-3xl mb-6">
          <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
            Workstation &amp; Compiler Capabilities
          </span>
          <h2 id="cap-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
            What ${escapeHtml(prod.shortName)} Engineers &amp; Validates
          </h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${capabilityCardsHtml}
        </div>
      </section>

      <section id="cli-and-manifest" class="scroll-mt-24" aria-labelledby="cli-heading">
        <div class="max-w-3xl mb-5">
          <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
            Git-Native Plain-Text Workflow
          </span>
          <h2 id="cli-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
            Headless CI/CD CLI &amp; Project Manifest Preview
          </h2>
          <p class="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Like every tool in the RaggieSoft Studio family, ${escapeHtml(prod.shortName)} keeps 100% of project configuration in human-readable, comment-preserving UTF-8 plain text:
          </p>
        </div>

        <div class="rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 p-6 sm:p-8">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 mb-4 border-b border-slate-800">
            <div class="text-xs font-mono text-sky-400">
              ${escapeHtml(prod.cliBinary)} &bull; ${escapeHtml(prod.manifestFileName)}
            </div>
            <button
              type="button"
              data-copy-text="${escapeHtml(combinedCodeBlock)}"
              class="self-start sm:self-auto px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 cursor-pointer"
            >
              <span data-copy-label>Copy Snippet</span>
            </button>
          </div>
          <pre class="font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-200"><code>${escapeHtml(combinedCodeBlock)}</code></pre>
        </div>

        <div class="mt-4 flex flex-wrap items-center gap-2.5">
          <span class="text-xs font-semibold text-slate-600 dark:text-slate-400">Published CC BY 4.0 Schemas:</span>
          ${schemaBadgesHtml}
        </div>
      </section>

      <section id="gallery" class="scroll-mt-24" aria-labelledby="gallery-heading">
        <div class="mb-6">
          <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
            Visual Inspection
          </span>
          <h2 id="gallery-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
            ${isShipping ? 'Workstation IDE, Runtime Wizard &amp; Inspector Captures' : 'Architecture Preview &amp; Studio Identity'}
          </h2>
        </div>
        <div class="grid grid-cols-1 ${prod.visualGallery.length === 1 ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-2'} gap-6">
          ${galleryCardsHtml}
        </div>
      </section>

      ${distributionHtml}

      ${productionShowcaseHtml}

      <section id="ecosystem" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs" aria-labelledby="eco-heading">
        <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Part of the RaggieSoft Studio Ecosystem
            </span>
            <h2 id="eco-heading" class="mt-1 text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
              How ${escapeHtml(prod.shortName)} Connects with Sibling Studio Tools
            </h2>
          </div>
          <a href="/products" class="shrink-0 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
            View All 8 Studio Products &rarr;
          </a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${connectionsHtml}
        </div>
      </section>
    `;

    const seoTitle = `${prod.shortName} | RaggieSoft Studio`;
    const seoDescription =
      PRODUCT_SEO_DESCRIPTIONS[prod.slug] ?? prod.executiveSummary.slice(0, 152);

    return {
      routePath: prod.route,
      breadcrumbLabel: prod.name,
      seoTitle,
      seoDescription,
      ogImageUrl: prod.ogImageUrl,
      ogImageAlt: `${prod.name} — Part of the 8-Product RaggieSoft Studio Ecosystem (${prod.cliBinary}, ${prod.manifestExt}).`,
      productProfile: prod,
      sidebar: {
        sectionLinks: [
          { id: 'overview', label: 'Product Overview', icon: prod.icon },
          { id: 'capabilities', label: 'Core Capabilities', icon: 'ph-duotone ph-cpu' },
          { id: 'cli-and-manifest', label: 'CLI & Manifest Schema', icon: 'ph-duotone ph-terminal-window' },
          { id: 'gallery', label: 'Visual Gallery', icon: 'ph-duotone ph-images' },
          {
            id: 'distribution',
            label: isShipping ? 'Downloads & SHA-256' : 'Release Specification',
            icon: isShipping ? 'ph-duotone ph-download-simple' : 'ph-duotone ph-package'
          },
          ...(prod.slug === 'delivery-studio'
            ? [
                {
                  id: 'production-showcase',
                  label: 'Live Reference Case Study',
                  icon: 'ph-duotone ph-globe-hemisphere-west'
                }
              ]
            : []),
          { id: 'ecosystem', label: 'Suite Interoperability', icon: 'ph-duotone ph-git-merge' }
        ]
      },
      bodyHtml: `${heroHtml}<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">${innerContent}</div>`
    };
  });
}
