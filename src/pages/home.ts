/**
 * ============================================================================
 * FILE: src/pages/home.ts
 * ROUTE: `/` (Homepage — Executive + Evaluator Funnel)
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   What is the business job of the `raggiesoftstudio.com` homepage?
 *     In enterprise software ("Product-Led Enterprise Adoption"), two very
 *     different people visit the homepage before a tool enters CI/CD:
 *       1. The Evaluating Release/Systems Engineer: Wants an immediate,
 *          zero-registration, zero-telemetry download of our shipped flagship
 *          (**RaggieSoft Installer Studio v0.1.0 Open Technical Preview**),
 *          verified SHA-256 hashes, and proof of clean CLI + Git workflows.
 *       2. The VP of IT, Chief Accessibility Officer, InfoSec Lead, or
 *          Procurement Buyer: Wants to know in under 90 seconds what business
 *          risk this eliminates (automated Section 508 / WCAG 2.2 AA VPAT 2.5
 *          reports), whether it phones home (0 outbound calls), whether it
 *          causes vendor lock-in (human-readable plain-text schemas), and how
 *          v1.0 GA commercial licensing will be structured.
 *
 *   Strict Product Honesty Rule:
 *     - 80% of the homepage focuses on **RaggieSoft Installer Studio v0.1.0**
 *       (the ONLY product offering public downloadable binaries today).
 *     - The remaining 7 enterprise tools in the RaggieSoft Studio 3-Pillar
 *       vision are presented transparently lower on the page as **"In Active
 *       Development"** with their 3D retail box art and UI previews—never with
 *       premature download buttons.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import { escapeHtml, type PageLayoutOptions } from '../layouts/BaseLayout.js';

/**
 * Builds the complete semantic HTML body and SEO metadata for `/`.
 */
export function buildHomePage(): PageLayoutOptions {
  const f = releaseData.flagship;

  // Render the 6 interactive Installer Studio screenshot cards + `<dialog>` modals.
  const screenshotCardsHtml = f.screenshots
    .map(
      (shot) => `
        <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs flex flex-col">
          <button
            type="button"
            data-open-dialog="dlg-${escapeHtml(shot.id)}"
            class="group relative block w-full text-left bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 cursor-pointer overflow-hidden"
            aria-label="Inspect full-size screenshot: ${escapeHtml(shot.title)}"
          >
            <img
              src="${escapeHtml(shot.url)}"
              alt="${escapeHtml(shot.alt)}"
              loading="lazy"
              class="w-full h-48 object-cover object-top group-hover:scale-[1.02] transition-transform"
            />
            <span class="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-950/85 text-white">
              Expand View
            </span>
          </button>
          <div class="p-4 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="text-sm font-semibold text-slate-950 dark:text-white">${escapeHtml(shot.title)}</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">${escapeHtml(shot.caption)}</p>
            </div>
          </div>
        </article>

        <dialog
          id="dlg-${escapeHtml(shot.id)}"
          class="studio-lightbox m-auto max-w-5xl w-[94vw] rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-0 shadow-2xl"
          aria-labelledby="dlg-title-${escapeHtml(shot.id)}"
        >
          <div class="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
            <h3 id="dlg-title-${escapeHtml(shot.id)}" class="text-base font-semibold text-slate-950 dark:text-white">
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

  // Render the 3-Pillar 8-Tool Platform Vision section (ONLY Installer Studio has downloads!).
  const pillarsHtml = releaseData.pillars
    .map((pillar) => {
      const toolsHtml = pillar.tools
        .map((tool) => {
          const isShipping = tool.hasPublicDownload;
          const statusBadge = isShipping
            ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-700/25 dark:border-emerald-500/30">
                 <span class="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true"></span>
                 Available Now (${escapeHtml(f.stage)})
               </span>`
            : `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300/80 dark:border-slate-700">
                 In Active Development
               </span>`;

          const actionFooter = isShipping
            ? `<div class="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
                 <a href="/download" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors">
                   <i class="ph-bold ph-download-simple" aria-hidden="true"></i>
                   <span>Download Open Preview</span>
                 </a>
                 <a href="/installer-studio" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                   <span>Product Brief</span>
                   <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
                 </a>
               </div>`
            : `<div class="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                 <span class="text-xs text-slate-500 dark:text-slate-400">In active development &mdash; no download yet</span>
                 <a
                   href="${escapeHtml(tool.route)}"
                   class="text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline"
                 >
                   Product Roadmap &amp; Specs &rarr;
                 </a>
               </div>`;

          return `
            <article class="rounded-2xl border ${isShipping ? 'border-blue-600/50 dark:border-sky-500/50 ring-1 ring-blue-600/20 dark:ring-sky-500/20' : 'border-slate-200 dark:border-slate-800'} bg-white dark:bg-slate-900 p-6 flex flex-col justify-between shadow-xs">
              <div>
                <div class="flex items-start justify-between gap-4 mb-4">
                  <button
                    type="button"
                    data-open-dialog="dlg-box-${escapeHtml(tool.slug)}"
                    class="shrink-0 w-20 h-24 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-1.5 flex items-center justify-center hover:border-blue-600 dark:hover:border-sky-400 transition-colors cursor-pointer"
                    aria-label="Inspect retail box and preview for ${escapeHtml(tool.name)}"
                  >
                    <img src="${escapeHtml(tool.boxArtUrl)}" alt="3D software box art for ${escapeHtml(tool.name)}" loading="lazy" class="max-w-full max-h-full object-contain" />
                  </button>
                  <div class="text-right">
                    ${statusBadge}
                  </div>
                </div>
                <h4 class="text-lg font-bold text-slate-950 dark:text-white">${escapeHtml(tool.name)}</h4>
                <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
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
                </div>
              </div>
            </dialog>`;
        })
        .join('\n');

      return `
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 p-6 sm:p-8">
          <div class="max-w-3xl mb-6">
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">${escapeHtml(pillar.number)}</span>
            <h3 class="mt-1 text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">${escapeHtml(pillar.title)}</h3>
            <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">${escapeHtml(pillar.executiveOutcome)}</p>
          </div>
          <div class="grid grid-cols-1 ${pillar.tools.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'} gap-6">
            ${toolsHtml}
          </div>
        </div>`;
    })
    .join('\n');

  // Render the primary download table rows for Installer Studio v0.1.0.
  const downloadRowsHtml = f.artifacts
    .slice(0, 6)
    .map(
      (art) => `
        <tr class="border-t border-slate-200 dark:border-slate-800">
          <td class="py-3.5 px-4">
            <div class="font-semibold text-sm text-slate-950 dark:text-white">${escapeHtml(art.role)}</div>
            <div class="font-mono text-xs text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(art.fileName)}</div>
          </td>
          <td class="py-3.5 px-4 text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">${escapeHtml(art.arch)}</td>
          <td class="py-3.5 px-4 text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">${escapeHtml(art.size)}</td>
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
              class="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:hover:bg-white dark:text-slate-950 transition-colors"
            >
              Download
            </a>
          </td>
        </tr>`
    )
    .join('\n');

  const sampleCliSnippet = `instbuild.exe app.rsip --arch=x64 --universal --emit-vpat --diagnostics=json`;

  const bodyHtml = `
    <section class="relative border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7">
            <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-700/25 dark:border-emerald-500/30 mb-6">
              <span class="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true"></span>
              <span>${escapeHtml(f.name)} &mdash; ${escapeHtml(f.stage)} Available Now</span>
            </div>

            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.12]">
              Modern Windows Software Packaging &amp; Built-In Accessibility Compliance&mdash;Without Legacy Bloat.
            </h1>

            <p class="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
              Give your engineers a fast, Git-native <code class="font-mono text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">x64</code> and <code class="font-mono text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">ARM64</code> build toolchain today&mdash;and give InfoSec, Legal, and Procurement deterministic, air-gap-ready installers with automated Section 508 &amp; WCAG 2.2 AA VPAT 2.5 reporting.
            </p>

            <div class="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href="/download"
                class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 shadow-sm transition-colors"
              >
                <i class="ph-bold ph-download-simple text-base" aria-hidden="true"></i>
                <span>Download ${escapeHtml(f.stage)}</span>
              </a>
              <a
                href="/why-switch"
                class="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <i class="ph-duotone ph-chart-line-up text-base" aria-hidden="true"></i>
                <span>Executive &amp; Procurement Brief</span>
                <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
              </a>
            </div>

            <div class="mt-5 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              <strong class="text-slate-900 dark:text-slate-200">Zero-Friction Engineering Evaluation:</strong> ${escapeHtml(f.platforms)} &bull; Azure Artifact Signed &bull; <a href="${escapeHtml(f.checksumsTxtUrl)}" class="underline hover:text-blue-700 dark:hover:text-sky-400">SHA-256 Verified</a> &bull; No account wall or outbound telemetry. Open Technical Preview builds are feature-active for sandbox evaluation, InfoSec review, and CI/CD prototyping ahead of <a href="/licensing" class="underline hover:text-blue-700 dark:hover:text-sky-400">v1.0 GA commercial licensing</a>.
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 shadow-sm">
              <div class="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span class="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-sky-400">Flagship Shipped Build</span>
                  <h2 class="text-base font-bold text-slate-950 dark:text-white">${escapeHtml(f.name)} &bull; ${escapeHtml(f.stage)}</h2>
                </div>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-200/80 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                  x64 + ARM64
                </span>
              </div>

              <div class="grid grid-cols-12 gap-4 items-center">
                <div class="col-span-5 flex justify-center">
                  <img
                    src="${escapeHtml(f.boxArtUrl)}"
                    alt="3D retail software box for RaggieSoft Installer Studio"
                    width="180"
                    height="220"
                    class="max-h-48 w-auto object-contain drop-shadow-md"
                  />
                </div>
                <div class="col-span-7 space-y-3 text-xs text-slate-700 dark:text-slate-300">
                  <div class="p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div class="font-semibold text-slate-950 dark:text-white">Compile-Time VPAT 2.5</div>
                    <p class="mt-0.5 text-slate-600 dark:text-slate-400">Emits audit-ready Section 508 &amp; WCAG 2.2 AA HTML5 reports on every build.</p>
                  </div>
                  <div class="p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div class="font-semibold text-slate-950 dark:text-white">100% Air-Gap Ready</div>
                    <p class="mt-0.5 text-slate-600 dark:text-slate-400">Static Win32 C++20 binaries. Zero cloud license checks or runtime bloat.</p>
                  </div>
                  <div class="p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div class="font-semibold text-slate-950 dark:text-white">Zero Lock-In Schemas</div>
                    <p class="mt-0.5 text-slate-600 dark:text-slate-400">Plain-text Git-diffable manifests with built-in AI coding guardrails.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <dl class="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <dt class="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Outbound Telemetry</dt>
            <dd class="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">0 Calls</dd>
            <p class="mt-1 text-xs text-slate-600 dark:text-slate-400">100% local workstation &amp; self-hosted CI execution</p>
          </div>
          <div>
            <dt class="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Accessibility Gate</dt>
            <dd class="mt-1 text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-400">VPAT 2.5</dd>
            <p class="mt-1 text-xs text-slate-600 dark:text-slate-400">Automated WCAG 2.2 AA &amp; Revised Section 508 output</p>
          </div>
          <div>
            <dt class="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Runtime Prerequisites</dt>
            <dd class="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">Zero</dd>
            <p class="mt-1 text-xs text-slate-600 dark:text-slate-400">Pure native Win32 binaries for clean enterprise SBOMs</p>
          </div>
          <div>
            <dt class="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Licensing Model</dt>
            <dd class="mt-1 text-2xl sm:text-3xl font-extrabold text-blue-700 dark:text-sky-400">Offline ECDSA</dd>
            <p class="mt-1 text-xs text-slate-600 dark:text-slate-400">Organization-scaled tiers with perpetual fallback</p>
          </div>
        </dl>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20" aria-labelledby="why-evaluate-heading">
      <div class="max-w-3xl">
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">Executive Decision Drivers</span>
        <h2 id="why-evaluate-heading" class="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
          Why Organizations Evaluate Modern Packaging Infrastructure
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-300">
          Entrenched 1990s&ndash;2010s packaging suites force engineering and procurement teams to accept expensive per-machine dongles, post-release accessibility consulting delays, and brittle CI/CD activation servers. RaggieSoft Studio eliminates all four structural bottlenecks from day one.
        </p>
      </div>

      <div class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs">
          <div class="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-600/25 flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-xl mb-4"><i class="ph-duotone ph-shield-check" aria-hidden="true"></i></div>
          <h3 class="text-lg font-bold text-slate-950 dark:text-white">Eliminate Post-Build VPAT Bottlenecks</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Stop stalling enterprise procurement cycles or paying external consultants thousands of dollars per release to audit installer UIs after code freeze. Keyboard navigation, screen-reader roles, contrast ratios, and HTML5 VPAT 2.5 reports are enforced and emitted at compile time.
          </p>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs">
          <div class="w-10 h-10 rounded-lg bg-blue-50 dark:bg-slate-800 border border-blue-600/25 flex items-center justify-center text-blue-700 dark:text-sky-400 text-xl mb-4"><i class="ph-duotone ph-lock-key" aria-hidden="true"></i></div>
          <h3 class="text-lg font-bold text-slate-950 dark:text-white">100% Air-Gapped CI/CD Execution</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            No cloud activation servers, hardware dongles, or outbound phone-home checks breaking locked-down GitHub Actions, Azure DevOps, or air-gapped defense/financial build runners. Commercial <code class="font-mono text-xs">.rswlic</code> keys verify offline in under a millisecond.
          </p>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs">
          <div class="w-10 h-10 rounded-lg bg-blue-50 dark:bg-slate-800 border border-blue-600/25 flex items-center justify-center text-blue-700 dark:text-sky-400 text-xl mb-4"><i class="ph-duotone ph-cpu" aria-hidden="true"></i></div>
          <h3 class="text-lg font-bold text-slate-950 dark:text-white">Zero Runtime Bloat &amp; Clean SBOMs</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Pure native Win32 C++20 executables across <code class="font-mono text-xs">x64</code> and <code class="font-mono text-xs">ARM64</code> with zero bundled third-party runtimes or embedded browser engines in customer setups&mdash;dramatically simplifying InfoSec endpoint reviews and SBOM audits.
          </p>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs">
          <div class="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-600/25 flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-xl mb-4"><i class="ph-duotone ph-file-code" aria-hidden="true"></i></div>
          <h3 class="text-lg font-bold text-slate-950 dark:text-white">Human-Readable, Zero-Lock-In Schemas</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Every project file is comment-preserving, Git-diffable plain text owned 100% by your organization forever&mdash;paired with open <code class="font-mono text-xs">llms.txt</code> and <code class="font-mono text-xs">SKILL.md</code> guardrails so internal enterprise AI coding assistants generate valid manifests on the first run.
          </p>
        </article>
      </div>
    </section>

    <section class="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50" aria-labelledby="pipeline-heading">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div class="max-w-3xl">
          <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">Deterministic Architecture</span>
          <h2 id="pipeline-heading" class="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            From Plain-Text Source Control to Audit-Ready Delivery
          </h2>
          <p class="mt-3 text-base text-slate-600 dark:text-slate-300">
            Customer source code, strings, and signing certificates remain 100% inside your network boundary at every stage.
          </p>
        </div>

        <ol class="mt-10 grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
          <li class="lg:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 flex flex-col justify-between">
            <div>
              <span class="text-xs font-mono font-semibold text-blue-700 dark:text-sky-400">Stage 1 &bull; Source Repository</span>
              <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">Plain-Text Git Manifest</h3>
              <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Human-readable <code class="font-mono">.rsip</code>, <code class="font-mono">.rsis</code>, and <code class="font-mono">.rssc</code> definitions reviewed in standard pull requests with zero opaque binary blobs.
              </p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-500 dark:text-slate-400">
              CC BY 4.0 Schemas &amp; AI Guardrails
            </div>
          </li>

          <li class="lg:col-span-1 flex items-center justify-center py-1 lg:py-0" aria-hidden="true">
            <svg class="w-6 h-6 text-slate-400 dark:text-slate-600 rotate-90 lg:rotate-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </li>

          <li class="lg:col-span-3 rounded-2xl border-2 border-blue-700/40 dark:border-sky-500/40 bg-white dark:bg-slate-950 p-6 flex flex-col justify-between shadow-xs">
            <div>
              <span class="text-xs font-mono font-semibold text-blue-700 dark:text-sky-400">Stage 2 &bull; 100% Local / Air-Gapped</span>
              <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">RaggieSoft Build Engine</h3>
              <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Visual IDE (<code class="font-mono">InstallerStudio.exe</code>) or headless CLI (<code class="font-mono">instbuild.exe</code>) validates ICE rules, WCAG 2.2 AA contrast, and Authenticode timestamps locally.
              </p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
              Zero Network Calls &bull; Offline ECDSA Key
            </div>
          </li>

          <li class="lg:col-span-1 flex items-center justify-center py-1 lg:py-0" aria-hidden="true">
            <svg class="w-6 h-6 text-slate-400 dark:text-slate-600 rotate-90 lg:rotate-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </li>

          <li class="lg:col-span-3 rounded-2xl border border-emerald-700/30 dark:border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/25 p-6 flex flex-col justify-between">
            <div>
              <span class="text-xs font-mono font-semibold text-emerald-800 dark:text-emerald-300">Stage 3 &bull; Dual Verified Artifacts</span>
              <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">Signed Installer + VPAT 2.5</h3>
              <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Outputs native <code class="font-mono">x64</code>/<code class="font-mono">ARM64</code> <code class="font-mono">.msi</code> and Universal <code class="font-mono">Setup.exe</code> alongside an audit-ready HTML5 Section 508 / WCAG 2.2 AA VPAT 2.5 report.
              </p>
            </div>
            <div class="mt-4 pt-3 border-t border-emerald-700/20 dark:border-emerald-500/20 text-[11px] font-mono text-emerald-800 dark:text-emerald-300">
              Royalty-Free Runtime Redistribution
            </div>
          </li>
        </ol>

        <div class="mt-14">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
            <h3 class="text-lg font-bold text-slate-950 dark:text-white">Interactive Dual-Audience Inspection</h3>
            <div
              role="tablist"
              aria-label="Preview compiled compliance report or developer CLI workflow"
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
                Executive &amp; Risk View (VPAT 2.5)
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
                Engineering View (CLI &amp; Git Manifest)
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
                  ITI VPAT 2.5 INT Edition &bull; Revised Section 508 + WCAG 2.2 AA + EN 301 549
                </span>
                <h4 class="text-xl font-bold text-slate-950 dark:text-white">
                  Hand Procurement an Audit-Ready Accessibility Conformance Report on Day One
                </h4>
                <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Passing <code class="font-mono text-xs">--emit-vpat</code> during your build verifies wizard contrast ratios (<code class="font-mono text-xs">&gt;= 4.5:1</code>), keyboard mnemonics, non-elevated screen-reader UI Automation trees, and Windows High-Contrast theme responsiveness&mdash;emitting a standalone, stakeholder-ready HTML5 conformance report alongside your signed installer.
                </p>
                <div class="pt-2 flex flex-wrap gap-3">
                  <a
                    href="${escapeHtml(f.vpatLocalPath)}"
                    class="inline-flex items-center px-4 py-2.5 rounded-lg text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 transition-colors"
                  >
                    Open Live Sample HTML5 VPAT 2.5 Report &rarr;
                  </a>
                  <a
                    href="/trust"
                    class="inline-flex items-center px-4 py-2.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    Review InfoSec &amp; Trust Architecture
                  </a>
                </div>
              </div>
              <div class="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-xs space-y-2.5">
                <div class="font-semibold text-slate-950 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  Compiled VPAT 2.5 Conformance Snapshot
                </div>
                <div class="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800/70">
                  <span class="text-slate-600 dark:text-slate-400">WCAG 2.2 Level A &amp; AA</span>
                  <span class="font-semibold text-emerald-700 dark:text-emerald-400">Supports (Compile-Verified)</span>
                </div>
                <div class="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800/70">
                  <span class="text-slate-600 dark:text-slate-400">Revised Section 508 (Ch. 5 Software)</span>
                  <span class="font-semibold text-emerald-700 dark:text-emerald-400">Supports (UIA + Keyboard)</span>
                </div>
                <div class="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800/70">
                  <span class="text-slate-600 dark:text-slate-400">OS Dark / Light / Contrast Themes</span>
                  <span class="font-semibold text-emerald-700 dark:text-emerald-400">Automatic Live Sync</span>
                </div>
                <div class="flex justify-between py-1">
                  <span class="text-slate-600 dark:text-slate-400">Audio Auto-Play Risk (1.4.2)</span>
                  <span class="font-semibold text-emerald-700 dark:text-emerald-400">Blocked by Default</span>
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
                <span class="text-xs font-mono text-sky-400">Headless CI/CD &amp; Plain-Text Git Workflow</span>
                <h4 class="text-base font-bold text-white">Deterministic Command-Line Compilation &amp; Readable Project Schema</h4>
              </div>
              <button
                type="button"
                data-copy-text="${escapeHtml(sampleCliSnippet)}"
                class="self-start sm:self-auto px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 cursor-pointer"
              >
                <span data-copy-label>Copy CLI Command</span>
              </button>
            </div>
            <pre class="font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-200"><code># 1. Headless CI/CD build (100% offline; emits x64/ARM64 Universal Setup.exe + HTML5 VPAT 2.5):
$ ${escapeHtml(sampleCliSnippet)}

# 2. Human-readable, Git-diffable project manifest (app.rsip):
[Package]
Name           = Contoso Enterprise Agent
Version        = 2.4.0
Manufacturer   = Contoso Corporation
UpgradeCode    = {8F4C2A10-9B3E-4D71-A211-524147474950}
Architecture   = $(ARCH)
Scope          = machine

[UI]
WizardLayout   = aerowizard
RespectOsTheme = true</code></pre>
          </div>
        </div>
      </div>
    </section>

    <section id="download" class="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20" aria-labelledby="download-heading">
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
        <div class="max-w-3xl">
          <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Direct Evaluation Binaries &bull; No Registration Required</span>
          <h2 id="download-heading" class="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            Download ${escapeHtml(f.name)} (${escapeHtml(f.stage)})
          </h2>
          <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Installer Studio is the first public release in the RaggieSoft Studio suite. Every binary below is cryptographically signed via ${escapeHtml(f.signingAuthority)}.
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <a
            href="${escapeHtml(f.checksumsTxtUrl)}"
            class="inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-mono font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            SHA256SUMS.txt
          </a>
          <a
            href="/licensing"
            class="inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Preview Terms &amp; v1.0 GA Licensing &rarr;
          </a>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <caption class="sr-only">Signed Windows 11 x64 and ARM64 Open Technical Preview downloads and SHA-256 checksums for RaggieSoft Installer Studio</caption>
            <thead>
              <tr class="bg-slate-100/80 dark:bg-slate-950/70 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <th scope="col" class="py-3 px-4">Distribution Artifact</th>
                <th scope="col" class="py-3 px-4">Target Silicon</th>
                <th scope="col" class="py-3 px-4">Size</th>
                <th scope="col" class="py-3 px-4">SHA-256 Digest</th>
                <th scope="col" class="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              ${downloadRowsHtml}
            </tbody>
          </table>
        </div>
      </div>

      <div class="mt-14">
        <div class="flex items-center justify-between gap-4 mb-6">
          <div>
            <h3 class="text-xl font-bold text-slate-950 dark:text-white">Visual IDE, Runtime Wizard &amp; SQL Inspector Captures</h3>
            <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">Select any capture to inspect full-resolution interface details.</p>
          </div>
          <a href="/installer-studio" class="text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline shrink-0">
            Full Installer Studio Tour &rarr;
          </a>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${screenshotCardsHtml}
        </div>
      </div>
    </section>

    <section id="platform" class="scroll-mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-16 lg:py-24" aria-labelledby="platform-roadmap-heading">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div class="lg:col-span-8">
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">Unified Delivery &amp; Digital Compliance Ecosystem</span>
            <h2 id="platform-roadmap-heading" class="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
              One Cohesive Enterprise Platform Roadmap &mdash; Replacing Fragmented Vendor Sprawl
            </h2>
            <p class="mt-3 text-base text-slate-600 dark:text-slate-300">
              <strong>RaggieSoft Installer Studio (${escapeHtml(f.stage)})</strong> is available for download today. Seven sibling enterprise tools are actively being engineered on the same zero-telemetry, VPAT-emitting architecture so corporate IT teams can consolidate software delivery, PDF/UA document compliance, and workforce training under one predictable vendor relationship.
            </p>
          </div>
          <div class="lg:col-span-4 flex justify-center lg:justify-end">
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 flex items-center gap-4 max-w-sm">
              <img src="${escapeHtml(f.suiteBoxArtUrl)}" alt="3D Collector's Box Art for the 8-tool RaggieSoft Studio Enterprise Suite" loading="lazy" class="w-20 h-24 object-contain shrink-0" />
              <div class="text-xs">
                <div class="font-bold text-slate-950 dark:text-white">RaggieSoft Studio Suite</div>
                <p class="mt-1 text-slate-600 dark:text-slate-400">8 enterprise tools organized across 3 operational pillars. <a href="/platform" class="underline font-semibold text-blue-700 dark:text-sky-400">Open full /platform page &rarr;</a></p>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-8">
          ${pillarsHtml}
        </div>
      </div>
    </section>
  `;

  return {
    routePath: '/',
    breadcrumbLabel: 'Platform Overview',
    seoTitle: 'RaggieSoft Studio | Enterprise Packaging & VPAT Platform',
    seoDescription:
      'Modern x64/ARM64 Windows software packaging with compile-time WCAG 2.2 AA & Section 508 VPAT 2.5 reporting. Download the Open Technical Preview.',
    ogImageUrl: f.suiteOgImageUrl,
    ogImageAlt: 'RaggieSoft Studio — Enterprise Windows Packaging, Accessibility Compliance, and Offline Documentation Suite.',
    includePlatformCatalogJsonLd: true,
    bodyHtml
  };
}
