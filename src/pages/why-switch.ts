/**
 * ============================================================================
 * FILE: src/pages/why-switch.ts
 * ROUTE: `/why-switch` (Executive & Procurement Brief)
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   Why does `/why-switch` exist as a standalone page?
 *     When a senior developer or release engineer tests RaggieSoft Installer
 *     Studio on a feature branch and wants approval to pilot it at work, they
 *     need a concise, non-jargon URL they can paste directly into Slack,
 *     Microsoft Teams, or a budget request for their VP of Engineering, Chief
 *     Risk Officer, or Software Asset Manager.
 *
 *   Strict Non-Disparagement Rule:
 *     This brief NEVER names specific competing vendors or products. Instead,
 *     it contrasts generic "Legacy 1990s–2010s Packaging & Compliance Stacks"
 *     against RaggieSoft Studio's modern deterministic architecture across TCO,
 *     accessibility legal risk, CI/CD reliability, supply-chain security, and
 *     open-format vendor-longevity protection.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import { escapeHtml, type PageLayoutOptions } from '../layouts/BaseLayout.js';

/**
 * Builds the complete semantic HTML body and SEO metadata for `/why-switch`.
 */
export function buildWhySwitchPage(): PageLayoutOptions {
  const f = releaseData.flagship;

  const heroHtml = `
    <section id="overview" class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
          <i class="ph-duotone ph-chart-line-up text-sm" aria-hidden="true"></i>
          <span>Executive &amp; IT Procurement Brief</span>
        </span>
        <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
          Why Enterprise Teams Replace Legacy Packaging Suites with a Modern Deterministic Toolchain
        </h1>
        <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Incumbent software packaging tools were architected twenty to thirty years ago&mdash;before automated cloud/on-prem CI/CD runners, before Windows ARM64 silicon, before strict ADA Title II and Revised Section 508 enforcement, and before enterprise AI coding assistants. Here is the business, compliance, and risk case for piloting <strong>RaggieSoft Studio</strong> today.
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <a
            href="/download"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors"
          >
            <i class="ph-bold ph-download-simple" aria-hidden="true"></i>
            <span>Evaluate ${escapeHtml(f.stage)} Free</span>
          </a>
          <a
            href="/licensing"
            class="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <span>Review Planned v1.0 GA Rate Structure</span>
            <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>`;

  const innerContent = `
    <section id="comparison-matrix" class="scroll-mt-24" aria-labelledby="matrix-heading">
      <div class="max-w-3xl mb-8">
        <h2 id="matrix-heading" class="text-2xl font-bold text-slate-950 dark:text-white">
          Side-by-Side Architecture &amp; Risk Comparison
        </h2>
        <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Evaluating total cost of ownership (TCO), regulatory exposure, and operational resilience across six enterprise procurement criteria.
        </p>
      </div>

      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <caption class="sr-only">Comparison between Legacy 1990s to 2010s Packaging Suites and RaggieSoft Studio Architecture</caption>
            <thead>
              <tr class="bg-slate-100/90 dark:bg-slate-950/80 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <th scope="col" class="py-4 px-5 w-1/5">Decision Driver</th>
                <th scope="col" class="py-4 px-5 w-2/5">Legacy Packaging Toolchains (1990s&ndash;2010s Design)</th>
                <th scope="col" class="py-4 px-5 w-2/5 text-blue-800 dark:text-sky-300">RaggieSoft Studio Architecture</th>
              </tr>
            </thead>
            <tbody class="text-sm divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <th scope="row" class="py-4 px-5 font-semibold text-slate-950 dark:text-white align-top">
                  1. Accessibility &amp; Legal Risk
                </th>
                <td class="py-4 px-5 text-slate-600 dark:text-slate-400 align-top">
                  Fixed-pixel 1990s dialogs break under High-Contrast themes and screen readers. Organizations spend thousands per release on post-build manual audits and third-party VPAT writing, stalling procurement deals for weeks.
                </td>
                <td class="py-4 px-5 text-slate-800 dark:text-slate-200 align-top font-medium">
                  <strong>Compliance at Compile Time.</strong> Native UI Automation roles, keyboard mnemonics, Dark/Light/High-Contrast sync, and automated HTML5 Section 508 / WCAG 2.2 AA VPAT 2.5 emission on every build.
                </td>
              </tr>
              <tr>
                <th scope="row" class="py-4 px-5 font-semibold text-slate-950 dark:text-white align-top">
                  2. CI/CD Reliability &amp; Seat Tax
                </th>
                <td class="py-4 px-5 text-slate-600 dark:text-slate-400 align-top">
                  Multi-gigabyte workstation installs on ephemeral build agents, hardware dongles, and cloud license-checkout servers that break production pipelines during vendor outages or firewall updates.
                </td>
                <td class="py-4 px-5 text-slate-800 dark:text-slate-200 align-top font-medium">
                  <strong>100% Air-Gapped CI/CD Execution.</strong> Compact static binaries, unmetered headless build runners in Enterprise Edition, and offline NIST P-256 ECDSA <code class="font-mono text-xs">.rswlic</code> verification in under 0.2ms.
                </td>
              </tr>
              <tr>
                <th scope="row" class="py-4 px-5 font-semibold text-slate-950 dark:text-white align-top">
                  3. Endpoint Security &amp; SBOMs
                </th>
                <td class="py-4 px-5 text-slate-600 dark:text-slate-400 align-top">
                  Bundled third-party runtimes, legacy 32-bit helper DLLs, and embedded browser engines inside customer installers expand CVE surface area and slow InfoSec vendor risk reviews.
                </td>
                <td class="py-4 px-5 text-slate-800 dark:text-slate-200 align-top font-medium">
                  <strong>Zero Runtime Prerequisites.</strong> Pure native <code class="font-mono text-xs">x64</code> and <code class="font-mono text-xs">ARM64</code> Win32 C++20 executables calling stock Windows OS APIs with dual-layer Authenticode / Azure signing.
                </td>
              </tr>
              <tr>
                <th scope="row" class="py-4 px-5 font-semibold text-slate-950 dark:text-white align-top">
                  4. Total Cost of Ownership (TCO)
                </th>
                <td class="py-4 px-5 text-slate-600 dark:text-slate-400 align-top">
                  Separate high-cost renewals across legacy MSI packagers, manual PDF tag-repair seats, web accessibility scanners, bloated e-learning suites, and external VPAT consultants.
                </td>
                <td class="py-4 px-5 text-slate-800 dark:text-slate-200 align-top font-medium">
                  <strong>Long-Term Vendor Consolidation.</strong> Start with Installer Studio today; expand onto one unified, predictable RaggieSoft Studio platform as sibling compliance and documentation tools reach GA.
                </td>
              </tr>
              <tr>
                <th scope="row" class="py-4 px-5 font-semibold text-slate-950 dark:text-white align-top">
                  5. AI-Assisted Developer Velocity
                </th>
                <td class="py-4 px-5 text-slate-600 dark:text-slate-400 align-top">
                  Obscure macro dialects and multi-thousand-line XML schemas cause internal enterprise AI coding assistants to hallucinate invalid installer scripts that fail silently at runtime.
                </td>
                <td class="py-4 px-5 text-slate-800 dark:text-slate-200 align-top font-medium">
                  <strong>First-Class Enterprise AI Guardrails.</strong> Ships with CC BY 4.0 EBNF/JSON schemas, <code class="font-mono text-xs">/llms.txt</code>, and <code class="font-mono text-xs">SKILL.md</code> specs plus deterministic JSON compiler diagnostics.
                </td>
              </tr>
              <tr>
                <th scope="row" class="py-4 px-5 font-semibold text-slate-950 dark:text-white align-top">
                  6. Vendor Lock-In &amp; Continuity
                </th>
                <td class="py-4 px-5 text-slate-600 dark:text-slate-400 align-top">
                  Proprietary binary project blobs or subscription-tethered cloud portals that lock teams out of editing or auditing historical release definitions if a subscription lapses.
                </td>
                <td class="py-4 px-5 text-slate-800 dark:text-slate-200 align-top font-medium">
                  <strong>Plain-Text Ownership + Perpetual Fallback.</strong> 100% human-readable plain-text manifests stored in your own Git repos, backed by perpetual <code class="font-mono text-xs">Major.Minor</code> fallback on commercial licenses.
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
          Engineered for Zero Vendor Lock-In &amp; Structural Continuity
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Enterprise procurement officers rightly evaluate vendor longevity before standardizing on build infrastructure. Rather than trapping your release engineering inside proprietary binary files or cloud databases, RaggieSoft Studio eliminates lock-in structurally:
        </p>

        <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
            <h3 class="text-base font-bold text-slate-950 dark:text-white">1. Plain-Text Git-Native Files</h3>
            <p class="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Every <code class="font-mono text-xs">.rsip</code>, <code class="font-mono text-xs">.rsis</code>, and <code class="font-mono text-xs">.rssc</code> file is documented UTF-8 plain text with public CC BY 4.0 grammar specifications (<code class="font-mono text-xs">/schemas/v1/*</code>). Your build definitions remain readable and auditable forever.
            </p>
          </article>

          <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
            <h3 class="text-base font-bold text-slate-950 dark:text-white">2. Standard OS Output Formats</h3>
            <p class="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Installer Studio compiles standard Windows Installer (<code class="font-mono text-xs">msi.dll</code>) <code class="font-mono text-xs">.msi</code>, <code class="font-mono text-xs">.msm</code>, <code class="font-mono text-xs">.mst</code>, and <code class="font-mono text-xs">.msp</code> databases alongside standard HTML5 VPAT 2.5 documents compatible with every enterprise MDM/Intune tool.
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
              Review our InfoSec &amp; VRM architecture packet on <a href="/trust" class="underline font-medium text-blue-700 dark:text-sky-400">/trust</a> or request v1.0 GA enterprise procurement documentation directly.
            </p>
          </div>
          <a
            href="mailto:${escapeHtml(releaseData.contacts.licensing)}?subject=RaggieSoft%20Studio%20Enterprise%20Evaluation%20%26%20Procurement%20Packet"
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
    seoTitle: 'Why Switch | Executive & Procurement Brief | RaggieSoft',
    seoDescription:
      'Executive TCO, compliance, and risk comparison between legacy 1990s-2010s packaging suites and RaggieSoft Studio deterministic Windows tooling.',
    ogImageAlt: 'Executive & Procurement Comparison Brief for RaggieSoft Studio Enterprise Packaging and Accessibility Platform.',
    sidebar: {
      sectionLinks: [
        { id: 'overview', label: 'Executive Summary', icon: 'ph-duotone ph-chart-line-up' },
        { id: 'comparison-matrix', label: '6-Driver Risk Comparison', icon: 'ph-duotone ph-table' },
        { id: 'zero-lock-in', label: 'Zero Lock-In & Continuity', icon: 'ph-duotone ph-lock-key-open' }
      ]
    },
    bodyHtml: `${heroHtml}<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">${innerContent}</div>`
  };
}
