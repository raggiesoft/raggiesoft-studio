/**
 * ============================================================================
 * FILE: src/pages/docs-and-products.ts
 * ROUTES:
 *   - `/docs`                 : Developer, CLI, Schema & AI Agent Hub
 *   - `/download`             : Canonical Suite Download Center (Installer Studio
 *                               v0.1.0 live; reserved slots for sibling products)
 *   - `/installer-studio`     : Flagship Product Hub (`installwithoutlimits.com` 301)
 *   - `/launcher-studio`      : Product Roadmap Slot (In Active Development)
 *   - `/showcase-studio`      : Product Roadmap Slot (In Active Development)
 *   - `/accessibility-studio` : Product Roadmap Slot (`a11y.raggiesoft.com` 301)
 *   - `/document-studio`      : Product Roadmap Slot (In Active Development)
 *   - `/training-studio`      : Product Roadmap Slot (In Active Development)
 *   - `/help-studio`          : Product Roadmap Slot (In Active Development)
 *   - `/localization-studio`  : Product Roadmap Slot (In Active Development)
 *   - `/publishing-studio`    : Product Roadmap Slot (In Active Development)
 *   - `/audio-studio`         : Product Roadmap Slot (In Active Development)
 *   - `/404`                  : Genuine `noindex,follow` HTTP 404 Error Page
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   Why do we pre-provision every RaggieSoft Studio product URL slug today?
 *     1. Permanent URL Stability: Every product in the RaggieSoft Studio suite
 *        already owns its canonical URL slug (`/installer-studio`,
 *        `/accessibility-studio`, `/document-studio`, `/training-studio`,
 *        `/help-studio`, `/localization-studio`, `/launcher-studio`,
 *        `/showcase-studio`, `/publishing-studio`, and `/audio-studio`).
 *     2. Strict Binary Gating: Today, ONLY `Installer Studio` (`v0.1.0`) has
 *        `"hasPublicDownload": true` in `src/data/release.json`. Every other
 *        product slug renders its 3D retail box art, preview screenshot/keyart,
 *        and architectural overview with an explicit "In Active Development —
 *        Binaries Not Yet Released" status card. When any sibling product is
 *        ready for public release, updating `src/data/release.json` lights up
 *        its download table automatically without changing a single URL!
 *     3. Technical Depth Without Cluttering Executive Pages: `/docs` houses
 *        `instbuild.exe` CLI switches, `SetupWizard.exe`, `msiprism.exe`,
 *        `RaggieSoftHelp.exe`, `MsiSetExternalUIRecord` architecture, EBNF/JSON
 *        grammar links (`/schemas/v1/*`), `/llms.txt`, `/llms-full.txt`, and
 *        `/SKILL.md` in one dedicated developer portal.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import { renderWithInternalSidebar } from '../components/InternalSidebar.js';
import { escapeHtml, type PageLayoutOptions } from '../layouts/BaseLayout.js';

interface StudioProductItem {
  readonly slug: string;
  readonly name: string;
  readonly status: string;
  readonly hasPublicDownload: boolean;
  readonly route: string;
  readonly ogImageUrl: string;
  readonly boxArtUrl: string;
  readonly previewImgUrl: string;
  readonly previewAlt: string;
  readonly cliBinary: string;
  readonly manifestExt: string;
  readonly executiveSummary: string;
  readonly pillarLabel?: string;
}

/**
 * Flattens all 8 B2B Pillar tools plus the 2 reserved Creator Studio slugs from
 * `src/data/release.json` so every canonical URL slug is generated deterministically.
 */
export function getAllStudioProducts(): readonly StudioProductItem[] {
  const fromPillars: StudioProductItem[] = releaseData.pillars.flatMap((p) =>
    p.tools.map((t) => ({
      ...t,
      pillarLabel: `${p.number}: ${p.title}`
    }))
  );
  const fromCreator: StudioProductItem[] = releaseData.creatorReservedProducts.map((t) => ({
    ...t,
    pillarLabel: 'Creator & Digital Publishing Ecosystem (Free MIT Roadmap)'
  }));
  return [...fromPillars, ...fromCreator];
}

/**
 * Builds `/docs` — the technical engineering, CLI, schema, and AI agent hub.
 */
export function buildDocsPage(): PageLayoutOptions {
  const f = releaseData.flagship;

  const cliExamples = `# Validate a project manifest in CI with machine-readable JSON diagnostics:
instbuild.exe project.rsip --validate --diagnostics=json

# Compile native x64 + ARM64 MSI databases, Universal Setup.exe, and HTML5 VPAT 2.5:
instbuild.exe project.rsip --arch=x64 --universal --emit-vpat

# Check active offline cryptographic license status (.rswlic or Community Edition):
instbuild.exe --license-status

# Inspect or diff compiled MSI databases from the command line via RaggieSoft Prism (MPL-2.0):
msiprism.exe Product.msi --export-table-json Component components.json
msiprism.exe --build-msp Baseline.msi Upgraded.msi Patch.msp`;

  const heroHtml = `
    <section class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
          <i class="ph-duotone ph-terminal-window text-sm" aria-hidden="true"></i>
          <span>Engineering &amp; AI Agent Documentation Hub</span>
        </span>
        <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
          Technical Architecture, Headless CLI Reference &amp; Open Schemas
        </h1>
        <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Deep systems documentation for release engineers, DevOps architects, and internal enterprise AI coding assistants evaluating <strong>${escapeHtml(f.name)} (${escapeHtml(f.stage)})</strong>.
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <a href="/llms.txt" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors">
            <i class="ph-bold ph-file-code" aria-hidden="true"></i>
            <span>/llms.txt</span>
          </a>
          <a href="/llms-full.txt" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <i class="ph-bold ph-file-text" aria-hidden="true"></i>
            <span>/llms-full.txt</span>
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
    <section id="core-binaries" class="scroll-mt-24" aria-labelledby="toolchain-binaries-heading">
      <h2 id="toolchain-binaries-heading" class="text-2xl font-bold text-slate-950 dark:text-white mb-6">
        Core Binaries &amp; Win32 C++20 Architecture (${escapeHtml(f.name)} &mdash; ${escapeHtml(f.stage)})
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <code class="text-xs font-mono font-bold text-blue-700 dark:text-sky-400">InstallerStudio.exe</code>
          <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">12-View Visual Packaging IDE</h3>
          <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Static <code class="font-mono">/MT</code> Win32 C++20 workstation with 3 live-switchable UI modes (Workstation Classic, Fluent Compact <code class="font-mono">Ctrl+P</code>, Tabbed Ribbon), 2D WYSIWYG dialog canvas, and lossless comment-preserving <code class="font-mono">.rsip</code> persistence.
          </p>
        </article>

        <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <code class="text-xs font-mono font-bold text-blue-700 dark:text-sky-400">instbuild.exe</code>
          <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">Headless CI/CD &amp; VPAT Compiler</h3>
          <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Compiles <code class="font-mono">.rsip</code>, <code class="font-mono">.rsis</code>, and <code class="font-mono">.rssc</code> manifests into relational <code class="font-mono">.msi</code>/<code class="font-mono">.msm</code>/<code class="font-mono">.mst</code>/<code class="font-mono">.msp</code> databases, Universal <code class="font-mono">Setup.exe</code> stubs, JSON lint reports, and HTML5 VPAT 2.5 files.
          </p>
        </article>

        <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <code class="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">SetupWizard.exe (REDIST)</code>
          <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">External-UI Bootstrapper Runtime</h3>
          <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Royalty-free redistributable wizard driving <code class="font-mono">MsiSetExternalUIRecord</code> across 11 visual styles, launching <code class="font-mono">asInvoker</code> for full screen-reader visibility and deferring UAC elevation until commit.
          </p>
        </article>

        <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <code class="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">RsscMsiCa.dll &amp; raggiescript.exe</code>
          <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">Type-Checked RaggieScript Engine</h3>
          <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Compiles <code class="font-mono">.rssc</code> into SHA-256 verified <code class="font-mono">RSWBC2</code> bytecode with compile-time phase isolation (<code class="font-mono">RSW701</code>) and automatic <code class="font-mono">.rsw-rollback.jnl</code> LIFO undo journaling.
          </p>
        </article>

        <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <code class="text-xs font-mono font-bold text-blue-700 dark:text-sky-400">msiprism.exe &amp; rswsfx.exe (MPL-2.0)</code>
          <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">RaggieSoft Prism &amp; Capsule (Open Source)</h3>
          <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Free <code class="font-mono">MPL-2.0</code> 64-bit MSI/MSM/MST/MSP relational SQL editor &amp; tool-agnostic Two-MSI &rarr; <code class="font-mono">.MSP</code> Patch Builder alongside our <code class="font-mono">LZMS</code> self-extractor &amp; <code class="font-mono">%TEMP%</code> setup wrapper.
          </p>
        </article>

        <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <code class="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">RaggieSoftHelp.exe (REDIST)</code>
          <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">20-Chapter Offline F1 Documentation Viewer</h3>
          <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Compact sub-650 KB native C++20 viewer with Named Pipe <code class="font-mono">F1</code> context routing, 20 offline chapters, 32 indexed jump anchors, and full-text search for air-gapped workstations.
          </p>
        </article>
      </div>

      <div id="cli-workflows" class="scroll-mt-24 mt-12 rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 p-6 sm:p-8">
        <div class="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-800">
          <h3 class="text-base font-bold text-white">Common CI/CD Command-Line Workflows</h3>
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

    <section id="open-schemas" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 sm:p-8" aria-labelledby="schemas-heading">
      <div>
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          CC BY 4.0 Public Grammar Specifications
        </span>
        <h2 id="schemas-heading" class="mt-1.5 text-2xl font-bold text-slate-950 dark:text-white mb-6">
          Published EBNF &amp; JSON Schemas (/schemas/v1/*)
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-mono">
          <a href="/schemas/v1/rsip.ebnf" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-600 dark:hover:border-sky-400">
            <div class="font-bold text-blue-700 dark:text-sky-400">/schemas/v1/rsip.ebnf</div>
            <div class="font-sans text-slate-600 dark:text-slate-400 mt-1">Installer Studio .rsip project grammar</div>
          </a>
          <a href="/schemas/v1/rsis.ebnf" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-600 dark:hover:border-sky-400">
            <div class="font-bold text-blue-700 dark:text-sky-400">/schemas/v1/rsis.ebnf</div>
            <div class="font-sans text-slate-600 dark:text-slate-400 mt-1">Multi-product Suite .rsis grammar</div>
          </a>
          <a href="/schemas/v1/raggiescript-v1.ebnf" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-600 dark:hover:border-sky-400">
            <div class="font-bold text-blue-700 dark:text-sky-400">/schemas/v1/raggiescript-v1.ebnf</div>
            <div class="font-sans text-slate-600 dark:text-slate-400 mt-1">RaggieScript (.rssc) formal grammar</div>
          </a>
          <a href="/schemas/v1/rsip-ast.schema.json" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-600 dark:hover:border-sky-400">
            <div class="font-bold text-blue-700 dark:text-sky-400">/schemas/v1/rsip-ast.schema.json</div>
            <div class="font-sans text-slate-600 dark:text-slate-400 mt-1">Lossless AST JSON Schema</div>
          </a>
          <a href="/schemas/v1/cli-diagnostics.schema.json" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-600 dark:hover:border-sky-400">
            <div class="font-bold text-blue-700 dark:text-sky-400">/schemas/v1/cli-diagnostics.schema.json</div>
            <div class="font-sans text-slate-600 dark:text-slate-400 mt-1">Compiler --diagnostics=json schema</div>
          </a>
          <a href="/schemas/v1/apps-manifest.schema.json" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-600 dark:hover:border-sky-400">
            <div class="font-bold text-blue-700 dark:text-sky-400">/schemas/v1/apps-manifest.schema.json</div>
            <div class="font-sans text-slate-600 dark:text-slate-400 mt-1">Static-CDN updater catalog schema</div>
          </a>
        </div>
      </div>
    </section>
  `;

  return {
    routePath: '/docs',
    breadcrumbLabel: 'Developer CLI & Schema Docs',
    seoTitle: 'Developer CLI, Prism & AI Schema Docs | RaggieSoft Studio',
    seoDescription:
      'Technical documentation for RaggieSoft Installer Studio: instbuild.exe CLI flags, .rsip/.rssc schemas, RaggieSoft Prism, llms.txt, and SKILL.md.',
    ogImageAlt: 'RaggieSoft Studio Developer CLI, MSI SQL, and Open CC BY 4.0 Schema Documentation Hub.',
    bodyHtml:
      heroHtml +
      renderWithInternalSidebar({
        currentRoute: '/docs',
        sectionLinks: [
          { id: 'core-binaries', label: 'Core Win32 C++20 Binaries', icon: 'ph-duotone ph-cpu' },
          { id: 'cli-workflows', label: 'Headless CI/CD CLI Workflows', icon: 'ph-duotone ph-terminal-window' },
          { id: 'open-schemas', label: 'CC BY 4.0 EBNF & JSON Schemas', icon: 'ph-duotone ph-brackets-curly' }
        ],
        contentHtml: innerDocsContent
      })
  };
}

/**
 * Builds `/download` — the Suite Download Center, offering Installer Studio v0.1.0
 * binaries today while reserving clean slots for all upcoming Studio products.
 */
export function buildDownloadCenterPage(): PageLayoutOptions {
  const f = releaseData.flagship;
  const upcomingTools = getAllStudioProducts().filter((t) => !t.hasPublicDownload);

  const artifactRows = f.artifacts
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
              <p class="text-xs text-slate-500 dark:text-slate-400">In Active Development &mdash; No public binaries yet</p>
            </div>
          </div>
          <a href="${escapeHtml(t.route)}" class="shrink-0 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
            Roadmap &rarr;
          </a>
        </article>`
    )
    .join('\n');

  const dlHero = `
    <section class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          <i class="ph-duotone ph-download-simple text-sm" aria-hidden="true"></i>
          <span>RaggieSoft Studio Release Distribution Center</span>
        </span>
        <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
          Download ${escapeHtml(f.name)} (${escapeHtml(f.stage)})
        </h1>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-300 max-w-3xl">
          <strong>${escapeHtml(f.name)}</strong> is currently the sole product with public evaluation binaries. All sibling RaggieSoft Studio products are in active engineering and will publish signed installers to their respective product URLs upon reaching Technical Preview.
        </p>
      </div>
    </section>`;

  const dlContent = `
    <section id="preview-binaries" class="scroll-mt-24">
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <caption class="sr-only">Signed Windows 11 x64 and ARM64 Open Technical Preview downloads for RaggieSoft Installer Studio</caption>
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
    </section>

    <section id="reserved-channels" class="scroll-mt-24">
      <h2 class="text-xl font-bold text-slate-950 dark:text-white mb-4">
        Reserved Product Distribution Channels (In Active Development)
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${upcomingSlots}
      </div>
    </section>
  `;

  return {
    routePath: '/download',
    breadcrumbLabel: 'Download Center',
    seoTitle: 'Download Installer Studio Preview | RaggieSoft Studio',
    seoDescription:
      'Download signed Windows 11 x64 and ARM64 Open Technical Preview installers, MSI packages, and VPAT 2.5 reports for RaggieSoft Installer Studio.',
    ogImageUrl: f.ogImageUrl,
    ogImageAlt: '3D retail software box and signed Windows 11 x64/ARM64 downloads for RaggieSoft Installer Studio (Open Technical Preview 1).',
    includePlatformCatalogJsonLd: true,
    bodyHtml:
      dlHero +
      renderWithInternalSidebar({
        currentRoute: '/download',
        sectionLinks: [
          { id: 'preview-binaries', label: 'Signed Preview 1 Binaries', icon: 'ph-duotone ph-package' },
          { id: 'reserved-channels', label: 'Upcoming Studio Channels', icon: 'ph-duotone ph-squares-four' }
        ],
        contentHtml: dlContent
      })
  };
}

/**
 * Builds `/installer-studio` (`301` target of `installwithoutlimits.com`) and
 * every sibling product route (`/launcher-studio`, `/showcase-studio`,
 * `/accessibility-studio`, `/document-studio`, `/training-studio`,
 * `/help-studio`, `/localization-studio`, `/publishing-studio`, `/audio-studio`).
 */
export function buildProductPages(): readonly PageLayoutOptions[] {
  const f = releaseData.flagship;
  const allProducts = getAllStudioProducts();

  return allProducts.map((prod) => {
    // Case A: Flagship RaggieSoft Installer Studio (`hasPublicDownload === true`)
    if (prod.hasPublicDownload) {
      const shotsHtml = f.screenshots
        .map(
          (shot) => `
            <figure class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
              <img src="${escapeHtml(shot.url)}" alt="${escapeHtml(shot.alt)}" loading="lazy" class="w-full h-52 object-cover object-top bg-slate-950" />
              <figcaption class="p-4">
                <div class="text-sm font-bold text-slate-950 dark:text-white">${escapeHtml(shot.title)}</div>
                <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">${escapeHtml(shot.caption)}</p>
              </figcaption>
            </figure>`
        )
        .join('\n');

      const sidebarContentHtml = `
        <section id="gallery" class="scroll-mt-28">
          <h2 class="text-2xl font-bold text-slate-950 dark:text-white mb-6 flex items-center gap-2.5">
            <i class="ph-duotone ph-images text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
            <span>Workstation IDE &amp; Runtime Accessibility Gallery</span>
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${shotsHtml}
          </div>
        </section>

        <section id="capabilities" class="scroll-mt-28 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs">
          <h2 class="text-xl font-bold text-slate-950 dark:text-white mb-4 flex items-center gap-2.5">
            <i class="ph-duotone ph-cpu text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
            <span>Shipped Open Technical Preview 1 Toolchain</span>
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <div class="font-bold text-slate-950 dark:text-white flex items-center gap-2">
                <i class="ph-duotone ph-terminal-window text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
                <span>instbuild.exe &amp; InstallerStudio.exe</span>
              </div>
              <p class="mt-1.5 leading-relaxed">Plain-text <code class="font-mono">.rsip</code> &amp; <code class="font-mono">.rsis</code> compiler targeting Windows 11 x64 &amp; ARM64 MSI, MSM, MST, MSP, and Universal Web/Offline Setup.exe.</p>
            </div>
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <div class="font-bold text-slate-950 dark:text-white flex items-center gap-2">
                <i class="ph-duotone ph-shield-check text-emerald-700 dark:text-emerald-400" aria-hidden="true"></i>
                <span>Automated HTML5 VPAT 2.5 (--emit-vpat)</span>
              </div>
              <p class="mt-1.5 leading-relaxed">Compile-time WCAG 2.2 AA, Revised Section 508, and EN 301 549 audit emitting procurement-ready HTML5 VPAT 2.5 reports.</p>
            </div>
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <div class="font-bold text-slate-950 dark:text-white flex items-center gap-2">
                <i class="ph-duotone ph-cube text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
                <span>RaggieSoft Prism &amp; Capsule (MPL-2.0)</span>
              </div>
              <p class="mt-1.5 leading-relaxed">Open-source MSI table &amp; ICE validation workbench (<code class="font-mono">msiprism.exe</code>) and LZMS self-extracting archiver (<code class="font-mono">rswsfx.exe</code>).</p>
            </div>
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <div class="font-bold text-slate-950 dark:text-white flex items-center gap-2">
                <i class="ph-duotone ph-book-open-text text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
                <span>Offline F1 Help Viewer (RaggieSoftHelp.exe)</span>
              </div>
              <p class="mt-1.5 leading-relaxed">20-chapter offline documentation bundle wired to F1 across the IDE, Prism, Capsule, and Dialog Sampler with zero telemetry.</p>
            </div>
          </div>
          <div class="mt-6 flex flex-wrap gap-3">
            <a href="/docs" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200">
              <i class="ph-duotone ph-code" aria-hidden="true"></i>
              <span>Explore CLI &amp; Schema Docs</span>
            </a>
            <a href="${escapeHtml(f.vpatLocalPath)}" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200">
              <i class="ph-duotone ph-file-html" aria-hidden="true"></i>
              <span>Inspect Sample HTML5 VPAT 2.5</span>
            </a>
          </div>
        </section>
      `;

      const bodyHtml = `
        <section id="overview" class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div class="lg:col-span-8">
              <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-700/25 mb-4">
                <i class="ph-fill ph-check-circle" aria-hidden="true"></i>
                <span>Flagship Release &bull; ${escapeHtml(f.stage)}</span>
              </span>
              <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white leading-tight">
                ${escapeHtml(prod.name)} &mdash; Deterministic Windows Packaging &amp; Automated VPAT 2.5 Conformance
              </h1>
              <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                ${escapeHtml(prod.executiveSummary)}
              </p>
              <div class="mt-8 flex flex-wrap gap-3">
                <a href="${escapeHtml(f.primaryDownload.url)}" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors">
                  <i class="ph-bold ph-download-simple" aria-hidden="true"></i>
                  <span>Download Universal Web Setup (${escapeHtml(f.primaryDownload.size)})</span>
                </a>
                <a href="${escapeHtml(f.offlineUniversalDownload.url)}" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  <i class="ph-duotone ph-hard-drives" aria-hidden="true"></i>
                  <span>Air-Gapped Offline Setup (${escapeHtml(f.offlineUniversalDownload.size)})</span>
                </a>
                <a href="/download" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  <span>All MSI &amp; ARM64 Artifacts</span>
                  <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
                </a>
              </div>
            </div>
            <div class="lg:col-span-4 flex justify-center">
              <img src="${escapeHtml(prod.boxArtUrl)}" alt="3D retail software box for ${escapeHtml(prod.name)}" class="max-h-72 w-auto object-contain drop-shadow-lg" />
            </div>
          </div>
        </section>

        ${renderWithInternalSidebar({
          currentRoute: prod.route,
          sectionLinks: [
            { id: 'overview', label: 'Release & Download', icon: 'ph-duotone ph-package' },
            { id: 'gallery', label: 'IDE & Runtime Gallery', icon: 'ph-duotone ph-images' },
            { id: 'capabilities', label: 'Included Toolchain', icon: 'ph-duotone ph-cpu' }
          ],
          contentHtml: sidebarContentHtml
        })}
      `;

      return {
        routePath: prod.route,
        breadcrumbLabel: prod.name,
        seoTitle: 'RaggieSoft Installer Studio | Open Technical Preview',
        seoDescription:
          'Download RaggieSoft Installer Studio (Open Technical Preview): native x64/ARM64 MSI & Setup.exe compiler with automated Section 508 VPAT 2.5.',
        ogImageUrl: prod.ogImageUrl,
        ogImageAlt: `${prod.name} (${f.stage}) — Native Windows 11 x64 & ARM64 MSI Packaging and VPAT 2.5 Compliance Toolchain.`,
        productEntity: {
          slug: prod.slug,
          name: prod.name,
          status: prod.status,
          hasPublicDownload: true,
          boxArtUrl: prod.boxArtUrl,
          previewImgUrl: prod.previewImgUrl,
          cliBinary: prod.cliBinary,
          manifestExt: prod.manifestExt,
          executiveSummary: prod.executiveSummary
        },
        bodyHtml
      };
    }

    // Case B: Sibling Studio Products (`hasPublicDownload === false` — Pre-wired canonical slug, ZERO downloads!)
    const shortName = prod.name.replace(/^RaggieSoft\s+/, '');
    const seoTitle = `${shortName} (Roadmap) | RaggieSoft Studio`.slice(0, 60);
    const seoDescription =
      `${prod.name} architecture preview on RaggieSoft Studio. Currently in active engineering; evaluate Installer Studio Open Preview today.`.slice(
        0,
        155
      );

    const siblingLinksHtml = allProducts
      .filter((s) => s.slug !== prod.slug)
      .slice(0, 5)
      .map(
        (s) =>
          `<a href="${escapeHtml(s.route)}" class="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-blue-600 dark:hover:border-sky-400">${escapeHtml(s.name.replace(/^RaggieSoft\s+/, ''))}</a>`
      )
      .join('\n            ');

    const siblingSidebarLinks = allProducts.map((s) => ({
      href: s.route,
      label: s.name.replace(/^RaggieSoft\s+/, ''),
      icon: s.hasPublicDownload ? 'ph-duotone ph-package' : 'ph-duotone ph-cube',
      badge: s.hasPublicDownload ? 'Preview 1' : undefined
    }));

    const siblingContentHtml = `
      <section id="architecture" class="scroll-mt-28 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs">
        <h2 class="text-xl font-bold text-slate-950 dark:text-white mb-4 flex items-center gap-2.5">
          <i class="ph-duotone ph-sliders text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
          <span>Planned CLI, Manifest &amp; Compliance Architecture</span>
        </h2>
        <dl class="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs">
          <div>
            <dt class="text-slate-500 dark:text-slate-400">Planned Headless CLI</dt>
            <dd class="mt-1 font-mono font-semibold text-slate-950 dark:text-white">${escapeHtml(prod.cliBinary)}</dd>
          </div>
          <div>
            <dt class="text-slate-500 dark:text-slate-400">Plain-Text Schema</dt>
            <dd class="mt-1 font-mono font-semibold text-slate-950 dark:text-white">${escapeHtml(prod.manifestExt)}</dd>
          </div>
          <div>
            <dt class="text-slate-500 dark:text-slate-400">Compliance Output</dt>
            <dd class="mt-1 font-semibold text-emerald-700 dark:text-emerald-400">HTML5 VPAT 2.5</dd>
          </div>
        </dl>
        <div class="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
          <img src="${escapeHtml(prod.previewImgUrl)}" alt="${escapeHtml(prod.previewAlt)}" loading="lazy" class="w-full max-h-72 object-cover rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950" />
        </div>
      </section>

      <section id="evaluate-today" class="scroll-mt-28 p-6 sm:p-8 rounded-2xl border border-blue-600/30 dark:border-sky-500/30 bg-blue-50/40 dark:bg-slate-900">
        <h2 class="text-lg font-bold text-slate-950 dark:text-white flex items-center gap-2">
          <i class="ph-duotone ph-rocket-launch text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
          <span>Evaluating RaggieSoft Studio Today?</span>
        </h2>
        <p class="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <strong>${escapeHtml(prod.name)}</strong> is currently being built on our shared static <code class="font-mono text-xs">/MT</code> Win32 C++20 engine and will publish downloadable binaries at <code class="font-mono text-xs">${escapeHtml(releaseData.siteOrigin + prod.route)}</code> once it reaches Open Technical Preview. Today, you can evaluate our shipped flagship <strong>${escapeHtml(f.name)} (${escapeHtml(f.stage)})</strong> or contact enterprise licensing for milestone briefings.
        </p>
        <div class="mt-5 flex flex-wrap gap-3">
          <a href="/installer-studio" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors">
            <i class="ph-duotone ph-package" aria-hidden="true"></i>
            <span>Evaluate Installer Studio (${escapeHtml(f.stage)})</span>
          </a>
          <a href="/platform" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <i class="ph-duotone ph-squares-four" aria-hidden="true"></i>
            <span>Full 8-Tool Platform Roadmap</span>
          </a>
          <a href="mailto:${escapeHtml(releaseData.contacts.licensing)}?subject=${encodeURIComponent(prod.name + ' Roadmap Inquiry')}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <i class="ph-duotone ph-envelope-simple" aria-hidden="true"></i>
            <span>Request Roadmap Briefing</span>
          </a>
        </div>
      </section>

      <section id="sibling-modules" class="scroll-mt-28">
        <h2 class="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          Explore Other RaggieSoft Studio Platform Modules
        </h2>
        <div class="flex flex-wrap gap-2.5">
          ${siblingLinksHtml}
        </div>
      </section>
    `;

    const bodyHtml = `
      <section id="overview" class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-8">
            <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 border border-amber-600/30 mb-5">
              <i class="ph-duotone ph-clock-countdown" aria-hidden="true"></i>
              <span>Status: In Active Development &bull; Public Binaries Not Yet Released</span>
            </div>
            <div class="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-sky-400 mb-1.5">
              ${escapeHtml(prod.pillarLabel ?? 'RaggieSoft Studio Platform')}
            </div>
            <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white leading-tight">
              ${escapeHtml(prod.name)}
            </h1>
            <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              ${escapeHtml(prod.executiveSummary)}
            </p>
          </div>
          <div class="lg:col-span-4 flex justify-center">
            <img src="${escapeHtml(prod.boxArtUrl)}" alt="3D software box art for ${escapeHtml(prod.name)}" class="max-h-60 w-auto object-contain drop-shadow-md" />
          </div>
        </div>
      </section>

      ${renderWithInternalSidebar({
        currentRoute: prod.route,
        sectionLinks: [
          { id: 'overview', label: 'Module Summary', icon: 'ph-duotone ph-cube' },
          { id: 'architecture', label: 'CLI & Schema Spec', icon: 'ph-duotone ph-sliders' },
          { id: 'evaluate-today', label: 'Evaluate Today', icon: 'ph-duotone ph-rocket-launch' },
          { id: 'sibling-modules', label: 'Sibling Modules', icon: 'ph-duotone ph-squares-four' }
        ],
        relatedLinks: siblingSidebarLinks,
        contentHtml: siblingContentHtml
      })}
    `;

    return {
      routePath: prod.route,
      breadcrumbLabel: prod.name,
      seoTitle,
      seoDescription,
      ogImageUrl: prod.ogImageUrl,
      ogImageAlt: `${prod.name} — Architecture Roadmap Preview on RaggieSoft Studio (${prod.cliBinary}, ${prod.manifestExt}).`,
      productEntity: {
        slug: prod.slug,
        name: prod.name,
        status: prod.status,
        hasPublicDownload: false,
        boxArtUrl: prod.boxArtUrl,
        previewImgUrl: prod.previewImgUrl,
        cliBinary: prod.cliBinary,
        manifestExt: prod.manifestExt,
        executiveSummary: prod.executiveSummary,
        isFreeMitCreatorTool: Boolean(prod.pillarLabel?.includes('MIT'))
      },
      bodyHtml
    };
  });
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
        Select a destination below to download the Open Technical Preview, review our procurement &amp; InfoSec documentation, or inspect CLI schemas.
      </p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a href="/" class="px-5 py-2.5 rounded-xl text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950">
          Return to Studio Overview
        </a>
        <a href="/why-switch" class="px-5 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
          Executive Brief
        </a>
        <a href="/trust" class="px-5 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
          Trust &amp; VPAT 2.5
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
