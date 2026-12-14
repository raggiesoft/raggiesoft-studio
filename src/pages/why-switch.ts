/**
 * ============================================================================
 * FILE: src/pages/why-switch.ts
 * ROUTE: `/why-switch` (Suite-Wide Executive & Procurement Brief)
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   Why does `/why-switch` exist as a standalone executive brief?
 *     When an engineering director, Chief Accessibility Officer, or Software
 *     Asset Manager evaluates **RaggieSoft Studio**, they are not just evaluating
 *     one point tool—they are evaluating how to retire a patchwork of expensive,
 *     disconnected legacy vendors across software packaging, manual PDF tag
 *     remediation, post-build VPAT consulting, bloated LMS courseware exports,
 *     aging `.CHM` help tools, and cloud-tethered localization SaaS.
 *
 *   Strict Non-Disparagement Rule:
 *     This brief NEVER names specific competing vendors or products. Instead,
 *     it contrasts generic "Fragmented Legacy Delivery & Compliance Stacks"
 *     against the unified **RaggieSoft Studio** 10-product architecture across
 *     accessibility legal risk, TCO consolidation, air-gapped CI/CD resilience,
 *     endpoint SBOM hygiene, AI-assisted velocity, and zero vendor lock-in.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import { escapeHtml, type PageLayoutOptions } from '../layouts/BaseLayout.js';

/**
 * Builds the complete semantic HTML body and SEO metadata for `/why-switch`.
 */
export function buildWhySwitchPage(): PageLayoutOptions {
  const heroHtml = `
    <section id="overview" class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
          <i class="ph-duotone ph-chart-line-up text-sm" aria-hidden="true"></i>
          <span>Executive &amp; IT Procurement Brief</span>
        </span>
        <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
          Why Organizations Consolidate Fragmented Legacy Point Tools onto RaggieSoft Studio
        </h1>
        <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Most enterprise software and compliance stacks accumulated piecemeal over twenty years&mdash;before automated CI/CD runners, before Windows ARM64 silicon, before strict ADA Title II and Revised Section 508 enforcement, and before internal AI coding assistants. Here is the business, risk, and TCO case for standardizing on the <strong>RaggieSoft Studio</strong> ecosystem.
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <a
            href="/products"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors"
          >
            <i class="ph-duotone ph-squares-four" aria-hidden="true"></i>
            <span>Explore All 8 Studio Products</span>
          </a>
          <a
            href="/download"
            class="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <i class="ph-bold ph-download-simple" aria-hidden="true"></i>
            <span>Evaluate Shipped Previews Free</span>
          </a>
          <a
            href="/licensing"
            class="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <span>Review Suite Licensing</span>
            <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>`;

  const innerContent = `
    <section id="comparison-matrix" class="scroll-mt-24" aria-labelledby="matrix-heading">
      <div class="max-w-3xl mb-8">
        <h2 id="matrix-heading" class="text-2xl font-bold text-slate-950 dark:text-white">
          Fragmented Point-Tool Sprawl vs. The RaggieSoft Studio Ecosystem
        </h2>
        <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Evaluating total cost of ownership (TCO), regulatory exposure, and operational resilience across six enterprise procurement criteria.
        </p>
      </div>

      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <caption class="sr-only">Comparison between Fragmented Legacy Point-Tool Sprawl and the Unified RaggieSoft Studio 8-Product Ecosystem</caption>
            <thead>
              <tr class="bg-slate-100/90 dark:bg-slate-950/80 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <th scope="col" class="py-4 px-5 w-1/5">Decision Driver</th>
                <th scope="col" class="py-4 px-5 w-2/5">Fragmented Legacy Point-Tool Sprawl (1990s&ndash;2010s)</th>
                <th scope="col" class="py-4 px-5 w-2/5 text-blue-800 dark:text-sky-300">RaggieSoft Studio 8-Tool Ecosystem</th>
              </tr>
            </thead>
            <tbody class="text-sm divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <th scope="row" class="py-4 px-5 font-semibold text-slate-950 dark:text-white align-top">
                  1. Accessibility &amp; Legal Risk
                </th>
                <td class="py-4 px-5 text-slate-600 dark:text-slate-400 align-top">
                  Inaccessible setup dialogs, untagged word-processor PDFs requiring manual tag repair after every edit, unverified captions, and expensive post-build VPAT consulting delays that stall public-sector and Fortune 500 deals.
                </td>
                <td class="py-4 px-5 text-slate-800 dark:text-slate-200 align-top font-medium">
                  <strong>Compliance at Compile Time Across Every Deliverable.</strong> Automated HTML5 VPAT 2.5 emission, tagged ISO 14289-1 <code class="font-mono text-xs">PDF/UA-1</code> bytes, <code class="font-mono text-xs">SARIF 2.1.0</code> source audits, <code class="font-mono text-xs">&le; 22 CPS</code> caption gates, and Win32 <code class="font-mono text-xs">&amp;Key</code> mnemonic checks.
                </td>
              </tr>
              <tr>
                <th scope="row" class="py-4 px-5 font-semibold text-slate-950 dark:text-white align-top">
                  2. Vendor Sprawl &amp; TCO
                </th>
                <td class="py-4 px-5 text-slate-600 dark:text-slate-400 align-top">
                  Six separate annual procurement renewals, VRM security questionnaires, UI learning curves, and license models across MSI packagers, PDF repair seats, web scanners, LMS authoring suites, help compilers, and L10n portals.
                </td>
                <td class="py-4 px-5 text-slate-800 dark:text-slate-200 align-top font-medium">
                  <strong>Unified Ecosystem Consolidation.</strong> Adopt individual Studio workstations as needed—or standardize across delivery, compliance, training, F1 help, and localization under one vendor relationship and one Common Paper SLA v1.1.
                </td>
              </tr>
              <tr>
                <th scope="row" class="py-4 px-5 font-semibold text-slate-950 dark:text-white align-top">
                  3. CI/CD &amp; Air-Gap Resilience
                </th>
                <td class="py-4 px-5 text-slate-600 dark:text-slate-400 align-top">
                  Multi-gigabyte build-agent installs, hardware dongles, cloud license checkouts that fail during outages, and SaaS translation clouds that require uploading pre-release UI strings outside your firewall.
                </td>
                <td class="py-4 px-5 text-slate-800 dark:text-slate-200 align-top font-medium">
                  <strong>100% Local &amp; Air-Gap Ready.</strong> Zero outbound telemetry across all 8 Studio tools, unmetered headless build runners in Enterprise Edition, and offline NIST P-256 ECDSA <code class="font-mono text-xs">.rswlic</code> verification in under 0.2ms.
                </td>
              </tr>
              <tr>
                <th scope="row" class="py-4 px-5 font-semibold text-slate-950 dark:text-white align-top">
                  4. Endpoint Security &amp; SBOMs
                </th>
                <td class="py-4 px-5 text-slate-600 dark:text-slate-400 align-top">
                  Bundled third-party runtimes in customer setups, custom SQL backend update servers to patch, and multi-hundred-megabyte SCORM packages that choke branch-office WANs.
                </td>
                <td class="py-4 px-5 text-slate-800 dark:text-slate-200 align-top font-medium">
                  <strong>Zero-Bloat Native Deliverables.</strong> Static <code class="font-mono text-xs">/MT</code> Win32 C++20 executables across <code class="font-mono text-xs">x64</code> &amp; <code class="font-mono text-xs">ARM64</code>, static-CDN app hubs with zero backend servers, and sub-50 KB SCORM players.
                </td>
              </tr>
              <tr>
                <th scope="row" class="py-4 px-5 font-semibold text-slate-950 dark:text-white align-top">
                  5. AI-Assisted Developer Velocity
                </th>
                <td class="py-4 px-5 text-slate-600 dark:text-slate-400 align-top">
                  Proprietary binary project blobs and undocumented XML schemas cause internal enterprise AI coding assistants to hallucinate broken scripts and invalid configurations.
                </td>
                <td class="py-4 px-5 text-slate-800 dark:text-slate-200 align-top font-medium">
                  <strong>Suite-Wide Enterprise AI Guardrails.</strong> Every Studio tool publishes <code class="font-mono text-xs">CC BY 4.0</code> EBNF/JSON schemas (<code class="font-mono text-xs">/schemas/v1/*</code>), <code class="font-mono text-xs">/llms.txt</code> specs, and structured <code class="font-mono text-xs">--diagnostics=json</code> compiler output.
                </td>
              </tr>
              <tr>
                <th scope="row" class="py-4 px-5 font-semibold text-slate-950 dark:text-white align-top">
                  6. Vendor Lock-In &amp; Continuity
                </th>
                <td class="py-4 px-5 text-slate-600 dark:text-slate-400 align-top">
                  Subscription-tethered cloud authoring portals or opaque project files that lock teams out of reading or rebuilding historical releases if a contract lapses.
                </td>
                <td class="py-4 px-5 text-slate-800 dark:text-slate-200 align-top font-medium">
                  <strong>Plain-Text Ownership + Perpetual Fallback.</strong> 100% human-readable UTF-8 manifests in your own Git repos emitting standard OS/ISO outputs (<code class="font-mono text-xs">.msi</code>, <code class="font-mono text-xs">PDF/UA-1</code>, <code class="font-mono text-xs">SCORM</code>, <code class="font-mono text-xs">XLIFF 2.1</code>, <code class="font-mono text-xs">HTML5</code>).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="zero-lock-in" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 sm:p-8" aria-labelledby="continuity-heading">
      <div>
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Procurement Due Diligence
        </span>
        <h2 id="continuity-heading" class="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
          Engineered for Zero Vendor Lock-In Across All 8 Workstations
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Enterprise procurement officers rightly evaluate vendor longevity before standardizing on developer and compliance infrastructure. Across every product in the RaggieSoft Studio family, lock-in is eliminated structurally:
        </p>

        <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
            <h3 class="text-base font-bold text-slate-950 dark:text-white">1. Plain-Text Git-Native Files</h3>
            <p class="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Every <code class="font-mono text-xs">.rsdp</code>, <code class="font-mono text-xs">.rsds</code>, <code class="font-mono text-xs">.rshp</code>, <code class="font-mono text-xs">.a11yproj</code>, <code class="font-mono text-xs">.rsdoc</code>, <code class="font-mono text-xs">.rstp</code>, <code class="font-mono text-xs">.rsloc</code>, <code class="font-mono text-xs">.rspub</code>, and <code class="font-mono text-xs">.rsap</code> file is documented UTF-8 plain text stored in your own Git repositories.
            </p>
          </article>

          <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
            <h3 class="text-base font-bold text-slate-950 dark:text-white">2. Standard OS &amp; ISO Deliverables</h3>
            <p class="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Studio compilers emit documented industry standards: Windows Installer <code class="font-mono text-xs">.msi</code>/<code class="font-mono text-xs">.msp</code>, ISO 14289-1 <code class="font-mono text-xs">PDF/UA-1</code>, <code class="font-mono text-xs">SARIF 2.1.0</code>, <code class="font-mono text-xs">SCORM</code>/<code class="font-mono text-xs">cmi5</code>, <code class="font-mono text-xs">XLIFF 2.1</code>, <code class="font-mono text-xs">WebVTT</code>, and HTML5 VPAT 2.5.
            </p>
          </article>

          <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
            <h3 class="text-base font-bold text-slate-950 dark:text-white">3. Perpetual Fallback &amp; Offline Keys</h3>
            <p class="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Because commercial <code class="font-mono text-xs">.rswlic</code> certificates verify 100% offline and include perpetual <code class="font-mono text-xs">Major.Minor</code> fallback rights, archived release branches remain reproducible 5 or 10 years later without external server dependencies.
            </p>
          </article>
        </div>

        <div class="mt-10 rounded-2xl border border-blue-600/30 dark:border-sky-500/30 bg-blue-50/50 dark:bg-slate-900 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h3 class="text-lg font-bold text-slate-950 dark:text-white">Ready to Authorize an Internal Sandbox Pilot?</h3>
            <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Review our InfoSec &amp; VRM architecture packet on <a href="/trust" class="underline font-medium text-blue-700 dark:text-sky-400">/trust</a> or request v1.0 GA suite procurement documentation directly (correspondence offered in English / <code class="font-mono">en-US</code> only).
            </p>
          </div>
          <a
            href="mailto:${escapeHtml(releaseData.contacts.licensing)}?subject=RaggieSoft%20Studio%20Suite%20Evaluation%20%26%20Procurement%20Packet"
            class="shrink-0 inline-flex items-center justify-center px-5 py-3 rounded-xl text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors"
          >
            Contact ${escapeHtml(releaseData.contacts.licensing)}
          </a>
        </div>
      </div>
    </section>
  `;

  return {
    routePath: '/why-switch',
    breadcrumbLabel: 'Why Switch (Executive Brief)',
    seoTitle: 'Why Switch | Suite Executive Brief | RaggieSoft Studio',
    seoDescription:
      'Executive TCO, compliance, and risk comparison between fragmented legacy point tools and the unified 8-product RaggieSoft Studio ecosystem.',
    ogImageAlt: 'Executive & Procurement Comparison Brief for the 8-Product RaggieSoft Studio Ecosystem.',
    sidebar: {
      sectionLinks: [
        { id: 'overview', label: 'Executive Summary', icon: 'ph-duotone ph-chart-line-up' },
        { id: 'comparison-matrix', label: '6-Driver Suite Comparison', icon: 'ph-duotone ph-table' },
        { id: 'zero-lock-in', label: 'Zero Lock-In & Continuity', icon: 'ph-duotone ph-lock-key-open' }
      ]
    },
    bodyHtml: `${heroHtml}<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">${innerContent}</div>`
  };
}
