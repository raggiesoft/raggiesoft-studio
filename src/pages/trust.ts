/**
 * ============================================================================
 * FILE: src/pages/trust.ts
 * ROUTE: `/trust` (Security, Accessibility & Supply Chain Center)
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   Why do Fortune 500 procurement officers look for a `/trust` center?
 *     Before any developer tool is approved for internal workstations or CI/CD
 *     build pipelines, Vendor Risk Management (VRM), InfoSec, and Corporate
 *     Accessibility committees ask four hard questions:
 *       1. Does this binary send source code or telemetry outside our network?
 *       2. How are binaries signed, hashed, and verified?
 *       3. Does it require outbound firewall exceptions for license checks?
 *       4. Can we inspect a real VPAT 2.5 accessibility conformance report?
 *
 *   This page pre-answers all four questions with concrete technical facts and
 *   renders the live SHA-256 verification ledger directly from `release.json`.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import { renderWithInternalSidebar } from '../components/InternalSidebar.js';
import { escapeHtml, type PageLayoutOptions } from '../layouts/BaseLayout.js';

/**
 * Builds the complete semantic HTML body and SEO metadata for `/trust`.
 */
export function buildTrustPage(): PageLayoutOptions {
  const f = releaseData.flagship;

  // Render the complete cryptographic SHA-256 table from `src/data/release.json`.
  const shaRowsHtml = f.artifacts
    .map(
      (art) => `
        <tr class="border-t border-slate-200 dark:border-slate-800">
          <td class="py-3 px-4">
            <div class="font-mono text-xs font-semibold text-slate-950 dark:text-white">${escapeHtml(art.fileName)}</div>
            <div class="text-xs text-slate-500 dark:text-slate-400">${escapeHtml(art.role)}</div>
          </td>
          <td class="py-3 px-4 text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">${escapeHtml(art.arch)} (${escapeHtml(art.size)})</td>
          <td class="py-3 px-4">
            <div class="flex items-center justify-between gap-3">
              <code class="text-[11px] font-mono break-all text-slate-700 dark:text-slate-300">${escapeHtml(art.sha256)}</code>
              <button
                type="button"
                data-copy-text="${escapeHtml(art.sha256)}"
                class="shrink-0 px-2.5 py-1 rounded text-[11px] font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Copy SHA-256 digest for ${escapeHtml(art.fileName)}"
              >
                <span data-copy-label>Copy</span>
              </button>
            </div>
          </td>
        </tr>`
    )
    .join('\n');

  const verifyPsSnippet = `Get-AuthenticodeSignature .\\raggiesoft-installer-studio-v0.1.0-setup.exe | Format-List Status, SignerCertificate
Get-FileHash .\\raggiesoft-installer-studio-v0.1.0-setup.exe -Algorithm SHA256`;

  const heroHtml = `
    <section class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          <i class="ph-duotone ph-shield-check text-sm" aria-hidden="true"></i>
          <span>Vendor Risk Management (VRM) &amp; InfoSec Center</span>
        </span>
        <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
          Zero Telemetry. Air-Gapped Cryptography. Compile-Time VPAT 2.5 Conformance.
        </h1>
        <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          RaggieSoft Studio is engineered specifically to clear enterprise InfoSec, Software Supply Chain, and Accessibility Risk reviews in days rather than months&mdash;with 100% local execution and zero outbound network dependencies.
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <a
            href="${escapeHtml(f.vpatLocalPath)}"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 transition-colors"
          >
            <i class="ph-bold ph-file-text" aria-hidden="true"></i>
            <span>Sample HTML5 VPAT 2.5 Report</span>
          </a>
          <a
            href="${escapeHtml(f.checksumsTxtUrl)}"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <i class="ph-bold ph-hash" aria-hidden="true"></i>
            <span>Raw SHA256SUMS.txt</span>
          </a>
          <a
            href="mailto:${escapeHtml(releaseData.contacts.security)}?subject=RaggieSoft%20Studio%20InfoSec%20%26%20VRM%20Inquiry"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <i class="ph-bold ph-envelope-simple" aria-hidden="true"></i>
            <span>${escapeHtml(releaseData.contacts.security)}</span>
          </a>
        </div>
      </div>
    </section>`;

  const innerContent = `
    <section id="security-pillars" class="scroll-mt-24" aria-labelledby="security-pillars-heading">
      <h2 id="security-pillars-heading" class="text-2xl font-bold text-slate-950 dark:text-white mb-8">
        Four Pillars of Enterprise Supply-Chain Trust
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-xs">
          <span class="text-xs font-mono font-semibold text-blue-700 dark:text-sky-400">01 &bull; Data Sovereignty Boundary</span>
          <h3 class="mt-2 text-lg font-bold text-slate-950 dark:text-white">Zero Telemetry &amp; 100% Local Execution</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            RaggieSoft Studio desktop IDEs and CLI compilers run exclusively on your organization&rsquo;s developer workstations and self-hosted CI/CD runners. Customer source code, binaries, localization strings, and Authenticode certificates never leave your perimeter and never touch RaggieSoft servers.
          </p>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-xs">
          <span class="text-xs font-mono font-semibold text-blue-700 dark:text-sky-400">02 &bull; Air-Gapped License Cryptography</span>
          <h3 class="mt-2 text-lg font-bold text-slate-950 dark:text-white">Offline NIST P-256 ECDSA Certificates (.rswlic)</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Commercial licenses verify 100% offline in under 0.2ms via Windows <code class="font-mono text-xs">System32\\bcrypt.dll</code> (<code class="font-mono text-xs">BCRYPT_ECDSA_P256_ALGORITHM</code>). Zero firewall exceptions, zero activation servers, zero background services, and zero hardware/motherboard fingerprinting.
          </p>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-xs">
          <span class="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">03 &bull; Minimal Attack Surface &amp; Clean SBOM</span>
          <h3 class="mt-2 text-lg font-bold text-slate-950 dark:text-white">Static /MT Win32 C++20 Without Bundled Runtimes</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Flagship Installer Studio binaries compile natively for <code class="font-mono text-xs">x64</code> and <code class="font-mono text-xs">ARM64</code> against inbox Windows 11 OS libraries (<code class="font-mono text-xs">msi.dll</code>, <code class="font-mono text-xs">cabinet.dll</code>, <code class="font-mono text-xs">wintrust.dll</code>, <code class="font-mono text-xs">bcrypt.dll</code>)&mdash;eliminating third-party runtime prerequisite chains in customer installers.
          </p>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-xs">
          <span class="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">04 &bull; Regulatory Conformance Engineering</span>
          <h3 class="mt-2 text-lg font-bold text-slate-950 dark:text-white">WCAG 2.2 Level AA, Revised Section 508 &amp; EN 301 549</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Runtime wizards expose native Windows UI Automation trees (<code class="font-mono text-xs">Narrator</code>, <code class="font-mono text-xs">NVDA</code>, <code class="font-mono text-xs">JAWS</code>), defer UAC elevation until commit so non-elevated assistive tools read every step, enforce <code class="font-mono text-xs">&gt;= 4.5:1</code> contrast at compile time, and emit ITI VPAT 2.5 reports automatically.
          </p>
        </article>
      </div>
    </section>

    <section id="ai-governance" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 sm:p-8" aria-labelledby="ai-governance-heading">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7">
          <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
            Enterprise AI Coding Assistant Governance
          </span>
          <h2 id="ai-governance-heading" class="mt-1.5 text-2xl font-bold text-slate-950 dark:text-white">
            Deterministic Guardrails for Internal Enterprise LLM Gateways
          </h2>
          <p class="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            CIOs deploying internal AI coding assistants struggle when legacy build tools force models to guess undocumented XML or binary script structures. RaggieSoft Studio ships CC BY 4.0 grammar schemas (<code class="font-mono text-xs">/schemas/v1/*</code>), <code class="font-mono text-xs">/llms.txt</code>, <code class="font-mono text-xs">/llms-full.txt</code>, and <code class="font-mono text-xs">/SKILL.md</code> specifications alongside JSON-structured compiler validation (<code class="font-mono text-xs">instbuild.exe --validate --diagnostics=json</code>) so internal AI agents produce valid, compliant manifests deterministically.
          </p>
        </div>
        <div class="lg:col-span-5 flex flex-col gap-3">
          <a href="/llms.txt" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-blue-600 dark:hover:border-sky-400 transition-colors">
            <div class="font-mono text-xs font-semibold text-blue-700 dark:text-sky-400">/llms.txt</div>
            <div class="text-xs text-slate-600 dark:text-slate-400 mt-1">Compact platform &amp; licensing index for enterprise AI context windows.</div>
          </a>
          <a href="/llms-full.txt" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-blue-600 dark:hover:border-sky-400 transition-colors">
            <div class="font-mono text-xs font-semibold text-blue-700 dark:text-sky-400">/llms-full.txt</div>
            <div class="text-xs text-slate-600 dark:text-slate-400 mt-1">Complete Installer Studio CLI, .rsip section, and diagnostic code specification.</div>
          </a>
          <a href="/SKILL.md" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-blue-600 dark:hover:border-sky-400 transition-colors">
            <div class="font-mono text-xs font-semibold text-blue-700 dark:text-sky-400">/SKILL.md</div>
            <div class="text-xs text-slate-600 dark:text-slate-400 mt-1">Drop-in workflow instructions for autonomous coding agents.</div>
          </a>
        </div>
      </div>
    </section>

    <section id="checksums" class="scroll-mt-24" aria-labelledby="checksums-heading">
      <div class="max-w-3xl mb-6">
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Cryptographic Verification Ledger &bull; ${escapeHtml(f.name)} (${escapeHtml(f.stage)})
        </span>
        <h2 id="checksums-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
          Authenticode &amp; SHA-256 Binary Verification Table
        </h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Every public binary is signed with ${escapeHtml(f.signingAuthority)}. Verify signatures and digests in Windows PowerShell before onboarding into internal artifact repositories:
        </p>
      </div>

      <div class="mb-6 rounded-xl border border-slate-800 bg-slate-950 text-slate-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <pre class="font-mono text-xs overflow-x-auto"><code>${escapeHtml(verifyPsSnippet)}</code></pre>
        <button
          type="button"
          data-copy-text="${escapeHtml(verifyPsSnippet)}"
          class="self-start sm:self-auto shrink-0 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 cursor-pointer"
        >
          <span data-copy-label>Copy PowerShell</span>
        </button>
      </div>

      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <caption class="sr-only">Complete SHA-256 verification ledger for RaggieSoft Installer Studio (${escapeHtml(f.stage)})</caption>
            <thead>
              <tr class="bg-slate-100/90 dark:bg-slate-950/80 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <th scope="col" class="py-3 px-4">Artifact Filename &amp; Role</th>
                <th scope="col" class="py-3 px-4">Architecture &amp; Size</th>
                <th scope="col" class="py-3 px-4">SHA-256 Hex Digest</th>
              </tr>
            </thead>
            <tbody>
              ${shaRowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;

  return {
    routePath: '/trust',
    breadcrumbLabel: 'Trust, Security & VPAT 2.5',
    seoTitle: 'Trust, Security & VPAT 2.5 Center | RaggieSoft Studio',
    seoDescription:
      'InfoSec and Vendor Risk Center: zero telemetry, offline ECDSA P-256 licensing, SHA-256 verification ledger, and downloadable HTML5 VPAT 2.5 reports.',
    ogImageAlt: 'RaggieSoft Studio Trust & InfoSec Center — Zero Telemetry, Offline ECDSA Keys, and VPAT 2.5 Compliance.',
    bodyHtml:
      heroHtml +
      renderWithInternalSidebar({
        currentRoute: '/trust',
        sectionLinks: [
          { id: 'security-pillars', label: '4 Supply-Chain Trust Pillars', icon: 'ph-duotone ph-shield-check' },
          { id: 'ai-governance', label: 'Enterprise AI Guardrails', icon: 'ph-duotone ph-file-code' },
          { id: 'checksums', label: 'SHA-256 Verification Ledger', icon: 'ph-duotone ph-fingerprint' }
        ],
        contentHtml: innerContent
      })
  };
}
