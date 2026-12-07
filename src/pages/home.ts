/**
 * ============================================================================
 * FILE: src/pages/home.ts
 * ROUTE: `/` (Homepage — RaggieSoft Studio Ecosystem Overview)
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   What is the job of the `raggiesoftstudio.com` homepage?
 *     Just as an office suite website introduces the entire suite ecosystem
 *     first—rather than pretending its word processor is the company's only
 *     application—the `raggiesoftstudio.com` homepage introduces **RaggieSoft
 *     Studio** as a unified 10-product desktop engineering and compliance
 *     ecosystem:
 *       1. Umbrella Ecosystem Hero:
 *          Introduces the RaggieSoft Studio product line as a whole alongside
 *          the 3D RaggieSoft Studio Suite collector's box and 8-obelisk
 *          suite emblem, framing our shared engineering charter: zero-telemetry
 *          native Windows x64/ARM64 workstations, plain-text Git manifests,
 *          and compile-time WCAG 2.2 AA / Section 508 VPAT 2.5 conformance.
 *       2. Co-Equal 8-Product Family Showcase:
 *          Gives every RaggieSoft Studio product (6 commercial enterprise tools
 *          across 3 pillars + 2 free MIT creator workstations) equal visual
 *          stature, 3D box art, interactive `<dialog>` previews, CLI/manifest
 *          badges, transparent release-stage indicators, and dedicated links to
 *          each product's own `/<slug>-studio` page.
 *       3. Cross-Suite Interoperability & Shared Architecture:
 *          Shows CTOs, Chief Accessibility Officers, InfoSec reviewers, and
 *          systems engineers how all 10 Studio tools share one UI shell, one
 *          scripting language (`RaggieScript`), one offline licensing standard,
 *          and seamless file-level interoperability.
 *       4. Dual-Audience Inspection Tabs & Suite Release Callout:
 *          Contrasts suite-wide VPAT 2.5 compliance coverage with consistent
 *          headless CI/CD CLI invocations across Studio compilers, while
 *          routing binary downloads cleanly to `/download` and `/installer-studio`.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import {
  getAllStudioProducts,
  getShippedStudioProducts,
  type StudioProductProfile
} from '../data/studio-catalog.js';
import { escapeHtml, type PageLayoutOptions } from '../layouts/BaseLayout.js';

/**
 * Renders a single co-equal Studio product card + its `<dialog>` lightbox modal
 * for the homepage product-family showcase.
 */
function renderEcosystemProductCard(tool: StudioProductProfile): string {
  const isShipping = tool.hasPublicDownload;

  const statusBadge = isShipping
    ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-700/25 dark:border-emerald-500/30">
         <span class="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true"></span>
         <span>${escapeHtml(tool.shortBadge)} &bull; Available</span>
       </span>`
    : tool.categoryKind === 'creator-mit'
      ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-sky-50 dark:bg-slate-800 text-blue-800 dark:text-sky-300 border border-blue-600/25 dark:border-sky-500/30">
           <span>Coming Soon &bull; Free MIT</span>
         </span>`
      : tool.slug === 'delivery-studio'
        ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-slate-800 text-blue-800 dark:text-sky-300 border border-blue-600/25 dark:border-sky-500/30">
             <span>Flagship &bull; Coming Soon</span>
           </span>`
        : `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300/80 dark:border-slate-700">
             <span>Coming Soon</span>
           </span>`;

  // Every product gets its own primary `Explore <ShortName>` CTA; shipped tools
  // additionally surface a clean secondary `Download` button.
  const actionFooter = `
    <div class="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
      <a
        href="${escapeHtml(tool.route)}"
        class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:hover:bg-white dark:text-slate-950 transition-colors"
      >
        <span>Explore ${escapeHtml(tool.shortName)}</span>
        <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
      </a>
      ${
        isShipping
          ? `<a
               href="/download#${escapeHtml(tool.slug)}"
               class="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold border border-emerald-700/35 dark:border-emerald-500/35 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/70 transition-colors"
             >
               <i class="ph-bold ph-download-simple" aria-hidden="true"></i>
               <span>Download</span>
             </a>`
          : `<span class="text-[11px] font-mono text-slate-500 dark:text-slate-400">${escapeHtml(tool.cliBinary)}</span>`
      }
    </div>`;

  return `
    <article class="rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-600/50 dark:hover:border-sky-400/50 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between shadow-xs transition-colors">
      <div>
        <div class="flex items-start justify-between gap-3 mb-4">
          <button
            type="button"
            data-open-dialog="dlg-box-${escapeHtml(tool.slug)}"
            class="shrink-0 w-20 h-24 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-1.5 flex items-center justify-center hover:border-blue-600 dark:hover:border-sky-400 transition-colors cursor-pointer"
            aria-label="Inspect 3D retail box and visual preview for ${escapeHtml(tool.name)}"
          >
            <img src="${escapeHtml(tool.boxArtUrl)}" alt="3D software box art for ${escapeHtml(tool.name)}" loading="lazy" class="max-w-full max-h-full object-contain" />
          </button>
          <div class="text-right">
            ${statusBadge}
            <div class="mt-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
              ${escapeHtml(tool.manifestExt)}
            </div>
          </div>
        </div>
        <h4 class="text-lg font-bold text-slate-950 dark:text-white">
          <a href="${escapeHtml(tool.route)}" class="hover:text-blue-700 dark:hover:text-sky-400">${escapeHtml(tool.name)}</a>
        </h4>
        <p class="mt-1 text-xs font-semibold text-blue-700 dark:text-sky-400">
          ${escapeHtml(tool.tagline)}
        </p>
        <p class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          ${escapeHtml(tool.executiveSummary)}
        </p>
      </div>
      ${actionFooter}
    </article>

    <dialog
      id="dlg-box-${escapeHtml(tool.slug)}"
      class="studio-lightbox m-auto max-w-4xl w-[94vw] rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-0 shadow-2xl"
      aria-labelledby="dlg-box-title-${escapeHtml(tool.slug)}"
    >
      <div class="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span class="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-sky-400">${escapeHtml(tool.status)}</span>
          <h4 id="dlg-box-title-${escapeHtml(tool.slug)}" class="text-base font-bold text-slate-950 dark:text-white">${escapeHtml(tool.name)}</h4>
        </div>
        <button
          type="button"
          data-close-dialog
          class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          Close (Esc)
        </button>
      </div>
      <div class="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50 dark:bg-slate-950 items-center">
        <div class="flex justify-center">
          <img src="${escapeHtml(tool.boxArtUrl)}" alt="3D box art for ${escapeHtml(tool.name)}" class="max-h-64 w-auto object-contain" />
        </div>
        <div class="md:col-span-2">
          <img src="${escapeHtml(tool.previewImgUrl)}" alt="${escapeHtml(tool.previewAlt)}" class="w-full max-h-72 object-contain rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900" />
          <p class="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">${escapeHtml(tool.executiveSummary)}</p>
          <div class="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <span class="text-xs font-mono text-slate-500 dark:text-slate-400">${escapeHtml(tool.ideBinary)} &bull; ${escapeHtml(tool.cliBinary)}</span>
            <a href="${escapeHtml(tool.route)}" class="text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">Open Full ${escapeHtml(tool.shortName)} Page &rarr;</a>
          </div>
        </div>
      </div>
    </dialog>`;
}

/**
 * Builds the complete semantic HTML body and SEO metadata for `/` (Umbrella Ecosystem Homepage).
 */
export function buildHomePage(): PageLayoutOptions {
  const s = releaseData.suite;
  const allProducts = getAllStudioProducts();
  const shippedProducts = getShippedStudioProducts();
  const rolloutStatusHtml =
    shippedProducts.length > 0
      ? `Today, <a href="${escapeHtml(shippedProducts[0].route)}" class="underline font-semibold text-blue-700 dark:text-sky-400">${escapeHtml(shippedProducts.map((p) => `${p.name} (${p.shortBadge})`).join(', '))}</a> and our open-source <code class="font-mono">MPL-2.0</code> utilities are live for immediate sandbox download, while sibling Studio workstations advance toward their Open Technical Previews.`
      : `Led by flagship <a href="/delivery-studio" class="underline font-semibold text-blue-700 dark:text-sky-400">RaggieSoft Delivery Studio</a> (<strong>Coming Soon</strong> &mdash; folding Installer Studio, Launcher Studio, and Showcase Studio into one unified workstation) alongside our live <code class="font-mono">MPL-2.0</code> companion utilities (<a href="/download#companion-utilities" class="underline font-semibold text-blue-700 dark:text-sky-400">Prism &amp; Capsule</a>), all eight Studio workstations are engineered on one native C++20 standard.`;

  // Group the 8 Enterprise products by Pillar, plus the 2 Free MIT Creator Workstations.
  const pillarsHtml = releaseData.pillars
    .map((pillar) => {
      const pillarTools = allProducts.filter((p) => p.pillarId === pillar.id);
      const cardsHtml = pillarTools.map((t) => renderEcosystemProductCard(t)).join('\n');

      return `
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 p-6 sm:p-8">
          <div class="max-w-3xl mb-6">
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">${escapeHtml(pillar.number)}</span>
            <h3 class="mt-1 text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">${escapeHtml(pillar.title)}</h3>
            <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">${escapeHtml(pillar.executiveOutcome)}</p>
          </div>
          <div class="grid grid-cols-1 ${pillarTools.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'} gap-6">
            ${cardsHtml}
          </div>
        </div>`;
    })
    .join('\n');

  const creatorTools = allProducts.filter((p) => p.categoryKind === 'creator-mit');
  const creatorCardsHtml = creatorTools.map((t) => renderEcosystemProductCard(t)).join('\n');

  // Suite-wide headless CI/CD CLI example illustrating how every Studio tool follows one consistent grammar.
  const suiteCliSnippet = `# 1. Audit web templates & caption tracks at source level (SARIF 2.1.0 + VPAT):
a11y-studio-cli.exe portal.a11yproj --format=sarif --emit-vpat

# 2. Verify localized UI placeholders, Win32 &Key mnemonics & <= 22 CPS captions:
rsloc.exe suite-strings.rsloc --verify-placeholders --verify-accelerators

# 3. Compile tagged ISO 14289-1 (PDF/UA-1) manuals & offline F1 help modules:
rsdoc.exe admin-guide.rsdoc --verify-matterhorn --emit-vpat
rshbuild.exe workstation-help.rshp --emit-module --emit-vpat

# 4. Package native x64 & ARM64 MSI + Two-Stage Web EXE + VPAT 2.5 report:
rsdeliver.exe app.rsdp --arch=x64 --universal --emit-web-bootstrapper --emit-vpat --diagnostics=json`;

  const bodyHtml = `
    <section class="relative border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7">
            <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-50 dark:bg-slate-900 text-blue-800 dark:text-sky-300 border border-blue-600/25 dark:border-sky-500/30 mb-6">
              <i class="ph-duotone ph-squares-four text-sm" aria-hidden="true"></i>
              <span>The RaggieSoft Studio Ecosystem &bull; 8 Integrated Windows Toolchains</span>
            </div>

            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.12]">
              One Deterministic Software Delivery, Accessibility &amp; Documentation Ecosystem.
            </h1>

            <p class="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
              <strong>RaggieSoft Studio</strong> is a cohesive family of eight native Windows <code class="font-mono text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">x64</code> and <code class="font-mono text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">ARM64</code> workstations and headless CI/CD compilers&mdash;uniting software delivery &amp; launchpads, source-level WCAG 2.2 AA auditing, tagged <code class="font-mono text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">PDF/UA-1</code> documents, <code class="font-mono text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">SCORM</code> compliance training, offline <code class="font-mono text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">F1</code> help, local-first localization, and digital publishing.
            </p>

            <div class="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5">
              <a
                href="/products"
                class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 shadow-sm transition-colors"
              >
                <i class="ph-duotone ph-squares-four text-base" aria-hidden="true"></i>
                <span>Explore All 8 Products</span>
              </a>
              <a
                href="/download"
                class="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <i class="ph-bold ph-download-simple text-base" aria-hidden="true"></i>
                <span>Release &amp; Download Center</span>
              </a>
              <a
                href="/why-switch"
                class="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <span>Executive Brief</span>
                <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
              </a>
            </div>

            <div class="mt-5 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              <strong class="text-slate-900 dark:text-slate-200">Ecosystem Rollout Status:</strong> Every RaggieSoft Studio product owns a co-equal place in the <code class="font-mono">4 &times; 2</code> pillar architecture below. ${rolloutStatusHtml}
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 shadow-sm">
              <div class="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span class="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-sky-400">Unified Desktop &amp; CI/CD Ecosystem</span>
                  <h2 class="text-base font-bold text-slate-950 dark:text-white">${escapeHtml(s.name)}</h2>
                </div>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-200/80 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                  x64 + ARM64
                </span>
              </div>

              <div class="grid grid-cols-12 gap-4 items-center">
                <div class="col-span-5 flex justify-center">
                  <button
                    type="button"
                    data-open-dialog="dlg-suite-emblem"
                    class="group rounded-xl p-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-sky-400 transition-colors cursor-pointer"
                    aria-label="Inspect RaggieSoft Studio Suite collector box and 8-tool master keyart"
                  >
                    <img
                      src="${escapeHtml(s.suiteBoxArtUrl)}"
                      alt="3D retail collector box for the 8-product RaggieSoft Studio Suite"
                      width="180"
                      height="220"
                      class="max-h-48 w-auto object-contain drop-shadow-md group-hover:scale-[1.02] transition-transform"
                    />
                  </button>
                </div>
                <div class="col-span-7 space-y-3 text-xs text-slate-700 dark:text-slate-300">
                  <div class="p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div class="font-semibold text-slate-950 dark:text-white">6 Enterprise B2B Workstations</div>
                    <p class="mt-0.5 text-slate-600 dark:text-slate-400">Unified Delivery, Offline F1 Help, WCAG Auditing, PDF/UA-1, SCORM &amp; L10n.</p>
                  </div>
                  <div class="p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div class="font-semibold text-slate-950 dark:text-white">2 Free MIT Creator IDEs</div>
                    <p class="mt-0.5 text-slate-600 dark:text-slate-400">Digital Book Publishing &amp; Waveform WebVTT Audio Mastering.</p>
                  </div>
                  <div class="p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div class="font-semibold text-slate-950 dark:text-white">One Shared C++20 Charter</div>
                    <p class="mt-0.5 text-slate-600 dark:text-slate-400">Plain-text Git files, zero telemetry, offline ECDSA keys &amp; Auto-VPAT 2.5.</p>
                  </div>
                </div>
              </div>
            </div>

            <dialog
              id="dlg-suite-emblem"
              class="studio-lightbox m-auto max-w-4xl w-[94vw] rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-0 shadow-2xl"
              aria-labelledby="dlg-suite-emblem-title"
            >
              <div class="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span class="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-sky-400">8-Product Ecosystem Architecture</span>
                  <h3 id="dlg-suite-emblem-title" class="text-base font-bold text-slate-950 dark:text-white">${escapeHtml(s.name)}</h3>
                </div>
                <button
                  type="button"
                  data-close-dialog
                  class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Close (Esc)
                </button>
              </div>
              <div class="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50 dark:bg-slate-950 items-center">
                <div class="flex justify-center">
                  <img src="${escapeHtml(s.suiteBoxArtUrl)}" alt="3D collector box for RaggieSoft Studio Suite" class="max-h-64 w-auto object-contain" />
                </div>
                <div class="md:col-span-2">
                  <img src="${escapeHtml(s.suiteKeyartUrl)}" alt="RaggieSoft Studio Suite master emblem showing eight jewel-toned crystalline obelisks converging into a central brass armillary sphere" class="w-full max-h-72 object-contain rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950" />
                  <p class="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    Eight specialized desktop workstations and headless CI/CD compilers sharing one static <code class="font-mono text-xs">/MT</code> Win32 C++20 foundation, one 3-mode Switchable UI Shell, and cross-suite <code class="font-mono text-xs">RaggieScript</code> automation.
                  </p>
                </div>
              </div>
            </dialog>
          </div>
        </div>

        <dl class="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <dt class="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Studio Product Line</dt>
            <dd class="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">8 Tools</dd>
            <p class="mt-1 text-xs text-slate-600 dark:text-slate-400">6 commercial B2B tools + 2 free MIT creator IDEs</p>
          </div>
          <div>
            <dt class="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Outbound Telemetry</dt>
            <dd class="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">0 Calls</dd>
            <p class="mt-1 text-xs text-slate-600 dark:text-slate-400">100% local workstation &amp; air-gapped CI execution</p>
          </div>
          <div>
            <dt class="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Compliance Standard</dt>
            <dd class="mt-1 text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-400">VPAT 2.5</dd>
            <p class="mt-1 text-xs text-slate-600 dark:text-slate-400">Compile-time WCAG 2.2 AA &amp; Revised Section 508 gates</p>
          </div>
          <div>
            <dt class="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Project Schemas</dt>
            <dd class="mt-1 text-2xl sm:text-3xl font-extrabold text-blue-700 dark:text-sky-400">Plain Text</dd>
            <p class="mt-1 text-xs text-slate-600 dark:text-slate-400">Git-diffable UTF-8 manifests &amp; CC BY 4.0 grammars</p>
          </div>
        </dl>
      </div>
    </section>

    <section id="product-family" class="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24" aria-labelledby="product-family-heading">
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
        <div class="max-w-3xl">
          <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">Co-Equal Ecosystem Architecture</span>
          <h2 id="product-family-heading" class="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Meet the Complete RaggieSoft Studio Line of Products
          </h2>
          <p class="mt-3 text-base text-slate-600 dark:text-slate-300">
            Each product in the RaggieSoft Studio family solves a distinct release, compliance, documentation, or publishing bottleneck on its own&mdash;and snaps together seamlessly when deployed across an entire engineering organization.
          </p>
        </div>
        <a
          href="/products"
          class="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
        >
          <i class="ph-duotone ph-table text-base" aria-hidden="true"></i>
          <span>Side-by-Side 8-Product Matrix &rarr;</span>
        </a>
      </div>

      <div class="space-y-8">
        ${pillarsHtml}

        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 p-6 sm:p-8">
          <div class="max-w-3xl mb-6">
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Open Creator Ecosystem &bull; 100% Free MIT License</span>
            <h3 class="mt-1 text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">Digital Book Publishing &amp; Synchronized Audio Workstations</h3>
            <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Built on the exact same native C++20 engine, visual canvas, and WCAG 2.2 AA compliance validators&mdash;published free forever under the MIT License for independent presses, technical authors, and audio producers.
            </p>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            ${creatorCardsHtml}
          </div>
        </div>
      </div>
    </section>

    <section class="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50" aria-labelledby="ecosystem-dna-heading">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div class="max-w-3xl">
          <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">Why an Integrated Suite Matters</span>
          <h2 id="ecosystem-dna-heading" class="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Shared Engineering DNA Across Every RaggieSoft Studio Product
          </h2>
          <p class="mt-3 text-base text-slate-600 dark:text-slate-300">
            Most organizations stitch together five or six incompatible legacy vendors across MSI packaging, manual PDF tag repair, post-build accessibility audits, e-learning exports, help authoring, and cloud translation. RaggieSoft Studio unifies the entire pipeline on four shared architectural guarantees:
          </p>
        </div>

        <div class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 sm:p-7">
            <div class="w-10 h-10 rounded-lg bg-blue-50 dark:bg-slate-800 border border-blue-600/25 flex items-center justify-center text-blue-700 dark:text-sky-400 text-xl mb-4"><i class="ph-duotone ph-app-window" aria-hidden="true"></i></div>
            <h3 class="text-lg font-bold text-slate-950 dark:text-white">One Convertible UI Shell &amp; Static C++20 Standard</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every Studio IDE standardizes on zero-dependency static <code class="font-mono text-xs">/MT</code> Win32 C++20 across <code class="font-mono text-xs">x64</code> and <code class="font-mono text-xs">ARM64</code> and shares our 3-mode Switchable UI Shell (<em>Workstation Classic</em>, <em>Fluent Compact <code class="font-mono text-xs">Ctrl+P</code></em>, and <em>Tabbed Ribbon</em>) with instant cross-suite preference sync.
            </p>
          </article>

          <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 sm:p-7">
            <div class="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-600/25 flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-xl mb-4"><i class="ph-duotone ph-shield-check" aria-hidden="true"></i></div>
            <h3 class="text-lg font-bold text-slate-950 dark:text-white">Compile-Time WCAG 2.2 AA &amp; Automated VPAT 2.5</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Accessibility is never bolted on after code freeze. Whether compiling a Windows setup wizard, a <code class="font-mono text-xs">PDF/UA-1</code> manual, a <code class="font-mono text-xs">SCORM</code> course, an offline <code class="font-mono text-xs">F1</code> viewer, or localized <code class="font-mono text-xs">.vtt</code> captions, each Studio compiler enforces compliance gates and emits HTML5 VPAT 2.5 reports.
            </p>
          </article>

          <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 sm:p-7">
            <div class="w-10 h-10 rounded-lg bg-blue-50 dark:bg-slate-800 border border-blue-600/25 flex items-center justify-center text-blue-700 dark:text-sky-400 text-xl mb-4"><i class="ph-duotone ph-git-merge" aria-hidden="true"></i></div>
            <h3 class="text-lg font-bold text-slate-950 dark:text-white">Native Cross-Tool File Interoperability</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <strong>Localization Studio</strong> audits <code class="font-mono text-xs">.rsdp</code> delivery tables and <code class="font-mono text-xs">.rstp</code> training decks; <strong>Help Studio</strong> compiles <code class="font-mono text-xs">.rshm.json</code> F1 manuals bundled by <strong>Delivery Studio</strong>; <strong>Document Studio</strong> builds <code class="font-mono text-xs">PDF/UA-1</code> guides; and <strong>RaggieScript</strong> (<code class="font-mono text-xs">.rssc</code>) spans the suite.
            </p>
          </article>

          <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 sm:p-7">
            <div class="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-600/25 flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-xl mb-4"><i class="ph-duotone ph-lock-key" aria-hidden="true"></i></div>
            <h3 class="text-lg font-bold text-slate-950 dark:text-white">Air-Gapped CI/CD &amp; Zero Vendor Lock-In</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every project file across all eight tools is human-readable, comment-preserving UTF-8 plain text backed by public <code class="font-mono text-xs">CC BY 4.0</code> grammars and offline NIST P-256 ECDSA (<code class="font-mono text-xs">.rswlic</code>) certificates that verify in under 0.2ms with zero network calls.
            </p>
          </article>
        </div>

        <div class="mt-14">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
            <h3 class="text-lg font-bold text-slate-950 dark:text-white">Inspect the Ecosystem from Both Sides</h3>
            <div
              role="tablist"
              aria-label="Switch between Executive Compliance Coverage and Cross-Suite Engineering CLI"
              class="inline-flex p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 self-start"
            >
              <button
                type="button"
                role="tab"
                id="tab-exec-vpat"
                aria-selected="true"
                aria-controls="panel-exec-vpat"
                tabindex="0"
                class="px-4 py-2 rounded-lg text-xs font-semibold aria-selected:bg-white dark:aria-selected:bg-slate-950 aria-selected:text-slate-950 dark:aria-selected:text-white aria-selected:shadow-xs text-slate-700 dark:text-slate-300 cursor-pointer transition-colors"
              >
                Executive &amp; Compliance Coverage
              </button>
              <button
                type="button"
                role="tab"
                id="tab-eng-cli"
                aria-selected="false"
                aria-controls="panel-eng-cli"
                tabindex="-1"
                class="px-4 py-2 rounded-lg text-xs font-semibold aria-selected:bg-white dark:aria-selected:bg-slate-950 aria-selected:text-slate-950 dark:aria-selected:text-white aria-selected:shadow-xs text-slate-700 dark:text-slate-300 cursor-pointer transition-colors"
              >
                Cross-Suite Headless CI/CD CLI
              </button>
            </div>
          </div>

          <div
            id="panel-exec-vpat"
            role="tabpanel"
            aria-labelledby="tab-exec-vpat"
            class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-6 sm:p-8"
          >
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div class="lg:col-span-7 space-y-3">
                <span class="inline-block px-2.5 py-1 rounded text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                  ITI VPAT 2.5 INT &bull; Revised Section 508 + WCAG 2.2 AA + ISO 14289-1 (PDF/UA-1)
                </span>
                <h4 class="text-xl font-bold text-slate-950 dark:text-white">
                  End-to-End Digital Compliance Across Every Artifact Your Team Ships
                </h4>
                <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Instead of auditing only your marketing website while leaving desktop installers, PDF manuals, SCORM training decks, and localized captions exposed to procurement holds, RaggieSoft Studio builds deterministic compliance verification into every stage of delivery.
                </p>
                <div class="pt-2 flex flex-wrap gap-3">
                  <a
                    href="${escapeHtml(s.sampleVpatLocalPath)}"
                    class="inline-flex items-center px-4 py-2.5 rounded-lg text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 transition-colors"
                  >
                    Inspect Sample Compiled VPAT 2.5 &rarr;
                  </a>
                  <a
                    href="/platform"
                    class="inline-flex items-center px-4 py-2.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Explore Shared Suite Architecture
                  </a>
                </div>
              </div>
              <div class="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-xs space-y-2.5">
                <div class="font-semibold text-slate-950 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  Suite-Wide Compile-Time Conformance Matrix
                </div>
                <div class="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800/70">
                  <span class="text-slate-600 dark:text-slate-400">Installers, Hubs &amp; Launchpads</span>
                  <span class="font-semibold text-emerald-700 dark:text-emerald-400">UIA + Contrast + VPAT 2.5</span>
                </div>
                <div class="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800/70">
                  <span class="text-slate-600 dark:text-slate-400">Web Portals &amp; Caption Tracks</span>
                  <span class="font-semibold text-emerald-700 dark:text-emerald-400">SARIF 2.1.0 + &le; 22 CPS</span>
                </div>
                <div class="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800/70">
                  <span class="text-slate-600 dark:text-slate-400">Enterprise Manuals &amp; Forms</span>
                  <span class="font-semibold text-emerald-700 dark:text-emerald-400">PDF/UA-1 + Matterhorn</span>
                </div>
                <div class="flex justify-between py-1">
                  <span class="text-slate-600 dark:text-slate-400">SCORM, F1 Help &amp; Localization</span>
                  <span class="font-semibold text-emerald-700 dark:text-emerald-400">Keyboard + &amp;Key Mnemonics</span>
                </div>
              </div>
            </div>
          </div>

          <div
            id="panel-eng-cli"
            role="tabpanel"
            aria-labelledby="tab-eng-cli"
            hidden
            class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 p-6 sm:p-8"
          >
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 mb-4 border-b border-slate-800">
              <div>
                <span class="text-xs font-mono text-sky-400">Unified Headless CI/CD Pipeline</span>
                <h4 class="text-base font-bold text-white">Predictable Flags, Exit Codes &amp; JSON Diagnostics Across Studio Compilers</h4>
              </div>
              <button
                type="button"
                data-copy-text="${escapeHtml(suiteCliSnippet)}"
                class="self-start sm:self-auto px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 cursor-pointer"
              >
                <span data-copy-label>Copy Pipeline Commands</span>
              </button>
            </div>
            <pre class="font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-200"><code>${escapeHtml(suiteCliSnippet)}</code></pre>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20" aria-labelledby="evaluate-cta-heading">
      <div class="rounded-2xl border-2 border-blue-700/35 dark:border-sky-500/35 bg-white dark:bg-slate-900 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
        <div class="lg:col-span-8">
          <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Zero-Registration Technical Evaluation &bull; Common Paper SLA v1.1
          </span>
          <h2 id="evaluate-cta-heading" class="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Evaluate Shipped Studio Previews Today &amp; Track the Full Suite Rollout
          </h2>
          <p class="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Visit the <strong>RaggieSoft Studio Release &amp; Download Center</strong> for Azure Artifact Signed <code class="font-mono text-xs">x64</code> and <code class="font-mono text-xs">ARM64</code> releases and open-source <code class="font-mono text-xs">MPL-2.0</code> utilities, or explore flagship <a href="/delivery-studio" class="underline font-semibold text-blue-700 dark:text-sky-400">RaggieSoft Delivery Studio</a> and every sibling Studio workstation&rsquo;s architecture and manifest specifications.
          </p>
        </div>
        <div class="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
          <a
            href="/download"
            class="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors"
          >
            <i class="ph-bold ph-download-simple" aria-hidden="true"></i>
            <span>Open Studio Download Center</span>
          </a>
          <a
            href="/licensing"
            class="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <span>Suite Licensing &amp; v1.0 GA Roadmap</span>
            <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>
  `;

  return {
    routePath: '/',
    breadcrumbLabel: 'Ecosystem Overview',
    seoTitle: 'RaggieSoft Studio | 8-Tool Delivery & Compliance Suite',
    seoDescription:
      'Explore RaggieSoft Studio: 8 native x64/ARM64 Windows tools for software delivery, WCAG 2.2 AA & PDF/UA compliance, SCORM training, F1 help, and L10n.',
    ogImageUrl: s.suiteOgImageUrl,
    ogImageAlt:
      'RaggieSoft Studio — 8-Product Enterprise Windows Software Delivery, Accessibility Compliance, and Offline Documentation Ecosystem.',
    includePlatformCatalogJsonLd: true,
    bodyHtml
  };
}
