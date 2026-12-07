/**
 * ============================================================================
 * FILE: src/pages/docs-and-products.ts
 * ROUTES:
 *   - `/docs`     : Suite-Wide Developer CLI, RaggieScript & Open Schema Hub
 *   - `/download` : RaggieSoft Studio Release & Download Center
 *   - `/404`      : Genuine `noindex,follow` HTTP 404 Error Page
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   How are `/docs` and `/download` organized for the entire ecosystem?
 *     1. `/docs` (Suite-Wide Developer & AI Hub):
 *        Documents the shared CLI flags (`--validate`, `--diagnostics=json`,
 *        `--emit-vpat`, `--emit-ai-spec`, `--license-status`), the complete
 *        10-product compiler & manifest directory, cross-suite `RaggieScript`
 *        sandboxes, and **all 15 published `CC BY 4.0` EBNF & JSON Schema
 *        files** under `/schemas/v1/*`—instead of only documenting one tool!
 *     2. `/download` (RaggieSoft Studio Release & Download Center):
 *        Serves as the canonical distribution center for the whole product
 *        family:
 *          - Shipped Studio Products (`hasPublicDownload === true` — today,
 *            `RaggieSoft Installer Studio Open Technical Preview 1`) render
 *            immediate signed `x64` & `ARM64` downloads and SHA-256 hashes.
 *          - Standalone `MPL-2.0` Companion Utilities (`RaggieSoft Prism` &
 *            `RaggieSoft Capsule`) provide direct standalone setups.
 *          - Upcoming Studio Workstations (`hasPublicDownload === false` + the
 *            Unified Studio Suite) appear as co-equal release channels linking
 *            to their full product pages!
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import {
  PUBLISHED_STUDIO_SCHEMAS,
  getAllStudioProducts,
  getShippedStudioProducts,
  getUpcomingStudioProducts
} from '../data/studio-catalog.js';
import { escapeHtml, type PageLayoutOptions } from '../layouts/BaseLayout.js';

/**
 * Builds `/docs` — the suite-wide engineering, CLI, schema, and AI agent hub.
 */
export function buildDocsPage(): PageLayoutOptions {
  const allProducts = getAllStudioProducts();

  const cliExamples = `# Shared CLI flags supported across RaggieSoft Studio headless compilers:
#   --validate            Verify manifest syntax, asset paths & WCAG/508 gates without packaging
#   --diagnostics=json    Emit structured JSON diagnostics (/schemas/v1/cli-diagnostics.schema.json)
#   --emit-vpat           Compile an ITI VPAT 2.5 INT HTML5 conformance report alongside output
#   --emit-ai-spec        Emit machine-readable CLI & manifest documentation for coding agents
#   --license-status      Verify offline NIST P-256 ECDSA .rswlic or Community Edition state

# Examples across the RaggieSoft Studio toolchain:
rsdeliver.exe project.rsdp --arch=x64 --universal --emit-web-bootstrapper --emit-vpat --diagnostics=json
a11y-studio-cli.exe portal.a11yproj --format=sarif --emit-vpat
rsdoc.exe manual.rsdoc --verify-matterhorn --emit-vpat
rstbuild.exe security-101.rstp --standard=scorm2004-4th --emit-vpat
rshbuild.exe workstation-help.rshp --emit-module --emit-web-portal --emit-vpat
rsloc.exe suite-strings.rsloc --verify-placeholders --verify-accelerators
msiprism.exe --build-msp Baseline.msi Upgraded.msi Patch.msp`;

  const compilerCardsHtml = allProducts
    .map(
      (p) => `
        <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2">
              <code class="text-xs font-mono font-bold text-blue-700 dark:text-sky-400">${escapeHtml(p.cliBinary)}</code>
              <span class="text-[11px] font-mono text-slate-500 dark:text-slate-400">${escapeHtml(p.manifestExt)}</span>
            </div>
            <h3 class="mt-2 text-sm font-bold text-slate-950 dark:text-white">
              <a href="${escapeHtml(p.route)}#cli-and-manifest" class="hover:text-blue-700 dark:hover:text-sky-400">${escapeHtml(p.name)}</a>
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              IDE: <code class="font-mono">${escapeHtml(p.ideBinary)}</code> &bull; Runtime: <code class="font-mono">${escapeHtml(p.runtimeBinaries.split(',')[0])}</code>
            </p>
          </div>
          <a href="${escapeHtml(p.route)}#cli-and-manifest" class="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
            <span>CLI &amp; Manifest Sample</span>
            <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
          </a>
        </article>`
    )
    .join('\n');

  const schemaCardsHtml = PUBLISHED_STUDIO_SCHEMAS.map(
    (sc) => `
      <a href="${escapeHtml(sc.path)}" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-600 dark:hover:border-sky-400 transition-colors flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">${escapeHtml(sc.format)}</span>
            <span class="text-[10px] font-sans font-medium text-slate-500 dark:text-slate-400">${escapeHtml(sc.productLabel)}</span>
          </div>
          <div class="font-mono text-xs font-bold text-blue-700 dark:text-sky-400 mt-1.5 break-all">${escapeHtml(sc.path)}</div>
          <div class="font-sans text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">${escapeHtml(sc.summary)}</div>
        </div>
      </a>`
  ).join('\n');

  const heroHtml = `
    <section class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
          <i class="ph-duotone ph-terminal-window text-sm" aria-hidden="true"></i>
          <span>Suite-Wide Engineering &amp; AI Agent Documentation Hub</span>
        </span>
        <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
          RaggieSoft Studio Compilers, RaggieScript &amp; Open Schemas
        </h1>
        <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Unified command-line conventions, capability-sandboxed <code class="font-mono text-sm">RaggieScript</code> (<code class="font-mono text-sm">.rssc</code>) profiles, and <code class="font-mono text-sm">CC BY 4.0</code> machine-readable EBNF &amp; JSON schemas across all eight <strong>RaggieSoft Studio</strong> toolchains.
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <a href="/llms.txt" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors">
            <i class="ph-bold ph-file-code" aria-hidden="true"></i>
            <span>/llms.txt (Suite Summary)</span>
          </a>
          <a href="/llms-full.txt" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <i class="ph-bold ph-file-text" aria-hidden="true"></i>
            <span>/llms-full.txt (Full Suite Spec)</span>
          </a>
          <a href="/SKILL.md" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <i class="ph-bold ph-robot" aria-hidden="true"></i>
            <span>/SKILL.md</span>
          </a>
          <a href="https://raggiescript.raggiesoft.dev" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span>RaggieScript (.rssc) Portal</span>
            <i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i>
          </a>
          <a href="https://raggiesoft.dev" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span>raggiesoft.dev</span>
            <i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>`;

  const innerDocsContent = `
    <section id="compiler-fleet" class="scroll-mt-24" aria-labelledby="compiler-fleet-heading">
      <div class="max-w-3xl mb-6">
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
          8-Product Toolchain Index
        </span>
        <h2 id="compiler-fleet-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
          Headless CI/CD Compilers &amp; Workstation Binaries Across Studio
        </h2>
        <p class="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          Select any Studio product below to inspect its domain-specific CLI invocation and plain-text project manifest:
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${compilerCardsHtml}
      </div>

      <div id="cli-workflows" class="scroll-mt-24 mt-10 rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 p-6 sm:p-8">
        <div class="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-800">
          <h3 class="text-base font-bold text-white">Cross-Suite Headless CI/CD CLI Conventions</h3>
          <button
            type="button"
            data-copy-text="${escapeHtml(cliExamples)}"
            class="px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 cursor-pointer"
          >
            <span data-copy-label>Copy Commands</span>
          </button>
        </div>
        <pre class="font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-200"><code>${escapeHtml(cliExamples)}</code></pre>
      </div>
    </section>

    <section id="raggiescript-sandboxes" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs" aria-labelledby="rssc-heading">
      <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
        Cross-Suite Scripting Language (MIT)
      </span>
      <h2 id="rssc-heading" class="mt-1.5 text-2xl font-bold text-slate-950 dark:text-white">
        Domain-Sandboxed RaggieScript (.rssc) Profiles
      </h2>
      <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Rather than forcing engineers to learn separate macro languages for installers, help topics, launchpads, and interactive publications, <strong>RaggieScript</strong> (<code class="font-mono text-xs">.rssc</code>) spans the RaggieSoft Studio ecosystem via compile-time <code class="font-mono text-xs">use &lt;domain&gt;;</code> capability sandboxes (<code class="font-mono text-xs">RSW702</code>):
      </p>
      <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <code class="font-mono font-bold text-blue-700 dark:text-sky-400">use delivery;</code>
          <p class="mt-1 text-slate-600 dark:text-slate-400">Unified wizard UI steps, Type 1 MSI Custom Actions (<code class="font-mono">msi.session.*</code>), launchpad/kiosk state checks, and LIFO <code class="font-mono">.rsw-rollback.jnl</code> undo journaling.</p>
        </div>
        <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <code class="font-mono font-bold text-blue-700 dark:text-sky-400">use help;</code>
          <p class="mt-1 text-slate-600 dark:text-slate-400">Deterministic topic filtering (<code class="font-mono">help.includeWhen</code>), search alias registration, and <code class="font-mono">F1</code> Context-ID routing.</p>
        </div>
        <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <code class="font-mono font-bold text-blue-700 dark:text-sky-400">use training;</code>
          <p class="mt-1 text-slate-600 dark:text-slate-400">Zero-network SCORM/xAPI assessment scoring, slide branching predicates, and checkpoint state validation.</p>
        </div>
        <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <code class="font-mono font-bold text-emerald-700 dark:text-emerald-400">use crossroads;</code>
          <p class="mt-1 text-slate-600 dark:text-slate-400">Zero-I/O interactive branching-narrative state predicates transpiled to zero-<code class="font-mono">eval()</code> ES2022.</p>
        </div>
      </div>
    </section>

    <section id="open-schemas" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 sm:p-8" aria-labelledby="schemas-heading">
      <div>
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          CC BY 4.0 Public Grammar Specifications (${PUBLISHED_STUDIO_SCHEMAS.length} Published Files)
        </span>
        <h2 id="schemas-heading" class="mt-1.5 text-2xl font-bold text-slate-950 dark:text-white mb-6">
          Published EBNF &amp; JSON Schemas (/schemas/v1/*)
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${schemaCardsHtml}
        </div>
      </div>
    </section>
  `;

  return {
    routePath: '/docs',
    breadcrumbLabel: 'Suite CLI & Schema Docs',
    seoTitle: 'Suite CLI, RaggieScript & Schema Docs | RaggieSoft Studio',
    seoDescription:
      'Technical documentation across all 8 RaggieSoft Studio compilers: headless CLI flags, RaggieScript sandboxes, 16 CC BY 4.0 schemas, and /llms.txt.',
    ogImageAlt: 'RaggieSoft Studio 8-Product Developer CLI, RaggieScript, and Open Schema Documentation Hub.',
    sidebar: {
      sectionLinks: [
        { id: 'compiler-fleet', label: '8-Product Compiler Index', icon: 'ph-duotone ph-cpu' },
        { id: 'cli-workflows', label: 'Shared Headless CLI Flags', icon: 'ph-duotone ph-terminal-window' },
        { id: 'raggiescript-sandboxes', label: 'RaggieScript (.rssc) Profiles', icon: 'ph-duotone ph-code' },
        { id: 'open-schemas', label: '16 CC BY 4.0 Schemas', icon: 'ph-duotone ph-brackets-curly' }
      ]
    },
    bodyHtml: `${heroHtml}<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">${innerDocsContent}</div>`
  };
}

/**
 * Builds `/download` — the Ecosystem Release & Download Center covering all 10
 * RaggieSoft Studio products, the Unified Suite, and MPL-2.0 companion tools.
 */
export function buildDownloadCenterPage(): PageLayoutOptions {
  const s = releaseData.suite;
  const shippedTools = getShippedStudioProducts();
  const upcomingTools = getUpcomingStudioProducts();

  const shippedSectionsHtml = shippedTools
    .map((prod) => {
      const r = prod.releaseInfo!;
      const artifactRows = r.artifacts
        .map(
          (art) => `
            <tr class="border-t border-slate-200 dark:border-slate-800">
              <td class="py-3.5 px-4">
                <div class="font-semibold text-sm text-slate-950 dark:text-white">${escapeHtml(art.role)}</div>
                <div class="font-mono text-xs text-slate-500 dark:text-slate-400">${escapeHtml(art.fileName)}</div>
              </td>
              <td class="py-3.5 px-4 text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">${escapeHtml(art.arch)} (${escapeHtml(art.size)})</td>
              <td class="py-3.5 px-4">
                <div class="flex items-center gap-2">
                  <code class="text-[11px] font-mono text-slate-600 dark:text-slate-400">${escapeHtml(art.sha256.slice(0, 18))}&hellip;</code>
                  <button
                    type="button"
                    data-copy-text="${escapeHtml(art.sha256)}"
                    class="px-2 py-1 rounded text-[11px] font-medium border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    aria-label="Copy SHA-256 digest for ${escapeHtml(art.fileName)}"
                  >
                    <span data-copy-label>Copy SHA-256</span>
                  </button>
                </div>
              </td>
              <td class="py-3.5 px-4 text-right whitespace-nowrap">
                <a href="${escapeHtml(art.url)}" class="inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950">
                  Download
                </a>
              </td>
            </tr>`
        )
        .join('\n');

      return `
        <div id="${escapeHtml(prod.slug)}" class="scroll-mt-24 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div class="flex items-center gap-4">
              <img src="${escapeHtml(prod.boxArtUrl)}" alt="" width="48" height="60" class="w-12 h-15 object-contain shrink-0" />
              <div>
                <span class="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">${escapeHtml(r.stage)} &bull; ${escapeHtml(r.version)}</span>
                <h3 class="text-xl font-bold text-slate-950 dark:text-white">
                  <a href="${escapeHtml(prod.route)}" class="hover:text-blue-700 dark:hover:text-sky-400">${escapeHtml(prod.name)}</a>
                </h3>
              </div>
            </div>
            <div class="flex flex-wrap gap-2">
              <a href="${escapeHtml(prod.route)}" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
                Product Overview &rarr;
              </a>
              <a href="${escapeHtml(r.checksumsTxtUrl)}" class="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
                SHA256SUMS.txt
              </a>
            </div>
          </div>

          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <caption class="sr-only">Signed Windows 11 x64 and ARM64 downloads for ${escapeHtml(prod.name)}</caption>
                <thead>
                  <tr class="bg-slate-100/90 dark:bg-slate-950/80 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    <th scope="col" class="py-3 px-4">Artifact &amp; Role</th>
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
        </div>`;
    })
    .join('\n');

  const companionHtml = releaseData.companionUtilities
    .map(
      (util) => `
        <article id="${escapeHtml(util.slug)}" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between shadow-xs">
          <div>
            <div class="flex items-center justify-between gap-2">
              <code class="text-xs font-mono font-bold text-blue-700 dark:text-sky-400">${escapeHtml(util.binary)}</code>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-700/25">${escapeHtml(util.license)}</span>
            </div>
            <h3 class="mt-2 text-lg font-bold text-slate-950 dark:text-white">${escapeHtml(util.name)} (${escapeHtml(util.version)})</h3>
            <p class="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">${escapeHtml(util.summary)}</p>
          </div>
          <div class="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-2.5">
            <a href="${escapeHtml(util.primaryUrl)}" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950">
              <i class="ph-bold ph-download-simple" aria-hidden="true"></i>
              <span>Web Setup (${escapeHtml(util.primarySize)})</span>
            </a>
            <a href="${escapeHtml(util.offlineUrl)}" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
              <span>Offline Setup (${escapeHtml(util.offlineSize)})</span>
            </a>
            <a href="${escapeHtml(util.checksumsUrl)}" class="inline-flex items-center px-3 py-2 rounded-lg text-xs font-mono border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
              SHA256SUMS.txt
            </a>
          </div>
        </article>`
    )
    .join('\n');

  const upcomingSlots = upcomingTools
    .map(
      (t) => `
        <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center justify-between gap-4">
          <div class="flex items-center gap-3.5">
            <img src="${escapeHtml(t.boxArtUrl)}" alt="" width="40" height="48" loading="lazy" class="w-10 h-12 object-contain shrink-0" />
            <div>
              <h3 class="text-sm font-bold text-slate-950 dark:text-white">
                <a href="${escapeHtml(t.route)}" class="hover:text-blue-700 dark:hover:text-sky-400">${escapeHtml(t.name)}</a>
              </h3>
              <p class="text-xs text-slate-500 dark:text-slate-400">
                ${escapeHtml(t.cliBinary)} &bull; ${t.categoryKind === 'creator-mit' ? 'Coming Soon (Free MIT)' : 'Coming Soon'}
              </p>
            </div>
          </div>
          <a href="${escapeHtml(t.route)}" class="shrink-0 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
            Specs &rarr;
          </a>
        </article>`
    )
    .join('\n');

  const dlHero = `
    <section class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          <i class="ph-duotone ph-download-simple text-sm" aria-hidden="true"></i>
          <span>RaggieSoft Studio Ecosystem Distribution Hub</span>
        </span>
        <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
          Studio Release &amp; Download Center
        </h1>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-300 max-w-3xl">
          Central distribution ledger for the eight-product <strong>RaggieSoft Studio</strong> family and open-source companion utilities. Only products that have completed signed public release promotion expose download links below; sibling Studio workstations join this ledger automatically as each enters Open Technical Preview.
        </p>
      </div>
    </section>`;

  const availableWorkstationHtml =
    shippedTools.length > 0
      ? shippedSectionsHtml
      : `<div class="rounded-2xl border border-blue-600/30 dark:border-sky-500/30 bg-white dark:bg-slate-900 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 shadow-xs">
           <div class="space-y-1.5">
             <span class="text-xs font-mono font-semibold text-blue-700 dark:text-sky-400">Flagship Consolidation Milestone &bull; Coming Soon</span>
             <h3 class="text-lg font-bold text-slate-950 dark:text-white">RaggieSoft Delivery Studio &mdash; Coming Soon</h3>
             <p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
               <strong>Installer Studio</strong>, <strong>Launcher Studio</strong>, and <strong>Showcase Studio</strong> are folding into one unified flagship workstation: <strong>RaggieSoft Delivery Studio</strong> (combining MSI packaging, two-stage <code class="font-mono">.ico</code>-only web bootstrappers, Collector DVD launchpads, kiosks, and static-CDN app shelves). Previous standalone Installer Studio preview binaries have been retired while Delivery Studio completes integration; our open-source <code class="font-mono">MPL-2.0</code> companion tools below remain available immediately.
             </p>
           </div>
           <a href="/delivery-studio" class="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950">
             <span>Explore Delivery Studio</span>
             <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
           </a>
         </div>`;

  const dlContent = `
    <section id="available-releases" class="scroll-mt-24 space-y-8" aria-labelledby="avail-heading">
      <div>
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Active Public Previews &bull; Signed Windows 11 x64 &amp; ARM64
        </span>
        <h2 id="avail-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
          Available Studio Workstation Releases
        </h2>
      </div>
      ${availableWorkstationHtml}
    </section>

    <section id="companion-utilities" class="scroll-mt-24" aria-labelledby="comp-heading">
      <div class="mb-6">
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
          Free &amp; Open Source (MPL-2.0)
        </span>
        <h2 id="comp-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
          Standalone Companion Desktop Utilities
        </h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${companionHtml}
      </div>
    </section>

    <section id="upcoming-channels" class="scroll-mt-24" aria-labelledby="upcoming-heading">
      <div class="mb-6">
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          In Active Engineering &bull; Binaries Not Yet Released
        </span>
        <h2 id="upcoming-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
          Upcoming RaggieSoft Studio Workstation &amp; Suite Channels
        </h2>
      </div>

      <div class="mb-4 rounded-xl border border-blue-600/30 dark:border-sky-500/30 bg-blue-50/40 dark:bg-slate-900 p-4 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3.5">
          <img src="${escapeHtml(s.suiteBoxArtUrl)}" alt="" width="40" height="48" loading="lazy" class="w-10 h-12 object-contain shrink-0" />
          <div>
            <h3 class="text-sm font-bold text-slate-950 dark:text-white">${escapeHtml(s.name)}</h3>
            <p class="text-xs text-slate-600 dark:text-slate-400">Unified multi-workload chainer installing multiple Studio products under one Installed-Apps entry</p>
          </div>
        </div>
        <a href="/products#suite-bundle" class="shrink-0 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
          Suite Details &rarr;
        </a>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${upcomingSlots}
      </div>
    </section>
  `;

  return {
    routePath: '/download',
    breadcrumbLabel: 'Download Center',
    seoTitle: 'Suite Release & Download Center | RaggieSoft Studio',
    seoDescription:
      'Download signed Windows 11 x64 and ARM64 Open Technical Preview binaries, MPL-2.0 utilities, and VPAT 2.5 reports across RaggieSoft Studio.',
    ogImageUrl: s.suiteOgImageUrl,
    ogImageAlt: 'RaggieSoft Studio Ecosystem Release and Download Distribution Center.',
    includePlatformCatalogJsonLd: true,
    sidebar: {
      sectionLinks: [
        { id: 'available-releases', label: 'Available Studio Releases', icon: 'ph-duotone ph-download-simple' },
        { id: 'companion-utilities', label: 'MPL-2.0 Companion Utilities', icon: 'ph-duotone ph-cube' },
        { id: 'upcoming-channels', label: 'Upcoming Studio Channels', icon: 'ph-duotone ph-squares-four' }
      ]
    },
    bodyHtml: `${dlHero}<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">${dlContent}</div>`
  };
}

/**
 * Builds `/404` (`dist/404.html`, marked `noindex,follow` for Nginx `error_page 404 /404.html`).
 */
export function buildNotFoundPage(): PageLayoutOptions {
  const bodyHtml = `
    <section class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
      <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
        HTTP 404 &bull; Resource Not Found
      </span>
      <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
        The requested RaggieSoft Studio page could not be found.
      </h1>
      <p class="mt-3 text-base text-slate-600 dark:text-slate-300">
        Explore all eight products in the RaggieSoft Studio ecosystem, visit the Download Center, or inspect our procurement and compliance documentation below.
      </p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a href="/" class="px-5 py-2.5 rounded-xl text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950">
          Studio Ecosystem Home
        </a>
        <a href="/products" class="px-5 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
          All 8 Products
        </a>
        <a href="/download" class="px-5 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
          Download Center
        </a>
        <a href="/licensing" class="px-5 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
          Licensing
        </a>
      </div>
    </section>
  `;

  return {
    routePath: '/404',
    seoTitle: 'Page Not Found (404) | RaggieSoft Studio',
    seoDescription: 'Requested page not found on RaggieSoft Studio.',
    noIndex: true,
    bodyHtml
  };
}
