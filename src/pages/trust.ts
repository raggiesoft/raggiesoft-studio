/**
 * ============================================================================
 * FILE: src/pages/trust.ts
 * ROUTE: `/trust` (Ecosystem Security, Accessibility & Supply Chain Center)
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   Why do enterprise InfoSec & VRM committees look for a `/trust` center?
 *     Before any RaggieSoft Studio tool enters developer workstations or CI/CD
 *     build pipelines, Vendor Risk Management (VRM), InfoSec, and Corporate
 *     Accessibility teams ask four hard questions across the entire suite:
 *       1. Do any Studio binaries send source code or telemetry outside our network?
 *       2. How are binaries signed, hashed, and verified?
 *       3. Do headless CI/CD compilers require firewall exceptions for license checks?
 *       4. How are WCAG 2.2 AA, Section 508, and clean-room import rules enforced?
 *
 *   This page answers all four questions across the **entire 10-product
 *   RaggieSoft Studio family** and dynamically renders cryptographic SHA-256
 *   verification ledgers for every publicly shipped Studio release and
 *   open-source `MPL-2.0` companion utility in `src/data/release.json`.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import { getShippedStudioProducts } from '../data/studio-catalog.js';
import { escapeHtml, type PageLayoutOptions } from '../layouts/BaseLayout.js';

/**
 * Builds the complete semantic HTML body and SEO metadata for `/trust`.
 */
export function buildTrustPage(): PageLayoutOptions {
  const s = releaseData.suite;
  const shippedProducts = getShippedStudioProducts();

  // Render a SHA-256 verification ledger block for each shipped Studio product.
  const shippedLedgersHtml = shippedProducts
    .map((prod) => {
      const r = prod.releaseInfo!;
      const shaRowsHtml = r.artifacts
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

      return `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-lg font-bold text-slate-950 dark:text-white">
                <a href="${escapeHtml(prod.route)}" class="hover:text-blue-700 dark:hover:text-sky-400">${escapeHtml(prod.name)}</a> &mdash; ${escapeHtml(r.stage)} (${escapeHtml(r.version)})
              </h3>
              <p class="text-xs text-slate-500 dark:text-slate-400">Published ${escapeHtml(r.releaseDate)} &bull; ${escapeHtml(r.platforms)}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <a href="${escapeHtml(r.checksumsTxtUrl)}" class="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
                SHA256SUMS.txt
              </a>
              <a href="${escapeHtml(r.vpatLocalPath)}" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-emerald-700/35 dark:border-emerald-500/35 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300">
                HTML5 VPAT 2.5
              </a>
            </div>
          </div>

          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <caption class="sr-only">Complete SHA-256 verification ledger for ${escapeHtml(prod.name)} (${escapeHtml(r.stage)})</caption>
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
        </div>`;
    })
    .join('\n');

  const companionLedgerRows = releaseData.companionUtilities
    .map(
      (util) => `
        <tr class="border-t border-slate-200 dark:border-slate-800">
          <td class="py-3 px-4">
            <div class="font-mono text-xs font-semibold text-slate-950 dark:text-white">${escapeHtml(util.primaryFileName)}</div>
            <div class="text-xs text-slate-500 dark:text-slate-400">${escapeHtml(util.name)} (${escapeHtml(util.license)}) &mdash; Smart Universal Web Setup</div>
          </td>
          <td class="py-3 px-4 text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">Universal (${escapeHtml(util.primarySize)})</td>
          <td class="py-3 px-4">
            <div class="flex items-center justify-between gap-3">
              <code class="text-[11px] font-mono break-all text-slate-700 dark:text-slate-300">${escapeHtml(util.primarySha256)}</code>
              <button
                type="button"
                data-copy-text="${escapeHtml(util.primarySha256)}"
                class="shrink-0 px-2.5 py-1 rounded text-[11px] font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Copy SHA-256 digest for ${escapeHtml(util.primaryFileName)}"
              >
                <span data-copy-label>Copy</span>
              </button>
            </div>
          </td>
        </tr>`
    )
    .join('\n');

  const verifyPsSnippet = `Get-AuthenticodeSignature .\\<raggiesoft-studio-artifact>.exe | Format-List Status, SignerCertificate
Get-FileHash .\\<raggiesoft-studio-artifact>.exe -Algorithm SHA256`;

  const heroHtml = `
    <section class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          <i class="ph-duotone ph-shield-check text-sm" aria-hidden="true"></i>
          <span>Suite-Wide Vendor Risk Management (VRM) &amp; InfoSec Center</span>
        </span>
        <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
          Zero Telemetry. Air-Gapped Cryptography. Compile-Time VPAT 2.5 Across the Entire Suite.
        </h1>
        <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Every product in the <strong>RaggieSoft Studio</strong> ecosystem is engineered to clear enterprise InfoSec, Software Supply Chain, and Accessibility Risk reviews rapidly&mdash;with 100% local execution and zero outbound network dependencies.
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <a
            href="${escapeHtml(s.sampleVpatLocalPath)}"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 transition-colors"
          >
            <i class="ph-bold ph-file-text" aria-hidden="true"></i>
            <span>Sample Compiled HTML5 VPAT 2.5</span>
          </a>
          <a
            href="#checksums"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <i class="ph-bold ph-hash" aria-hidden="true"></i>
            <span>SHA-256 Verification Ledgers</span>
          </a>
          <a
            href="mailto:${escapeHtml(releaseData.contacts.security)}?subject=RaggieSoft%20Studio%20InfoSec%20%26%20VRM%20Inquiry"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <i class="ph-bold ph-envelope-simple" aria-hidden="true"></i>
            <span>${escapeHtml(releaseData.contacts.security)}</span>
          </a>
        </div>
        <p class="mt-3 text-xs text-slate-500 dark:text-slate-400">
          InfoSec, VRM, and accessibility email inquiries are answered in English (US / <code class="font-mono">en-US</code>) only.
        </p>
      </div>
    </section>`;

  const innerContent = `
    <section id="security-pillars" class="scroll-mt-24" aria-labelledby="security-pillars-heading">
      <h2 id="security-pillars-heading" class="text-2xl font-bold text-slate-950 dark:text-white mb-8">
        Four Ecosystem-Wide Supply-Chain Trust Guarantees
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-xs">
          <span class="text-xs font-mono font-semibold text-blue-700 dark:text-sky-400">01 &bull; Data Sovereignty Boundary</span>
          <h3 class="mt-2 text-lg font-bold text-slate-950 dark:text-white">Zero Telemetry &amp; 100% Local Execution</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            All eight RaggieSoft Studio desktop IDEs and headless CLI compilers execute exclusively on your organization&rsquo;s workstations and self-hosted CI/CD runners. Source code, pre-release UI strings, manuals, training slides, and signing keys never touch RaggieSoft servers.
          </p>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-xs">
          <span class="text-xs font-mono font-semibold text-blue-700 dark:text-sky-400">02 &bull; Air-Gapped License Cryptography</span>
          <h3 class="mt-2 text-lg font-bold text-slate-950 dark:text-white">Offline NIST P-256 ECDSA Certificates (.rswlic)</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Commercial Studio licenses verify 100% offline in under 0.2ms via Windows <code class="font-mono text-xs">System32\\bcrypt.dll</code> (<code class="font-mono text-xs">BCRYPT_ECDSA_P256_ALGORITHM</code>). Zero firewall exceptions, zero activation servers, zero background services, and zero hardware fingerprinting.
          </p>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-xs">
          <span class="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">03 &bull; Clean-Room Provenance &amp; Minimal SBOM</span>
          <h3 class="mt-2 text-lg font-bold text-slate-950 dark:text-white">Static /MT Win32 C++20 &amp; Open-Standard Imports</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Studio compilers target inbox Windows 11 OS libraries across <code class="font-mono text-xs">x64</code> and <code class="font-mono text-xs">ARM64</code> and enforce a strict compile-time Clean-Room Import Guardrail (<code class="font-mono text-xs">RSG001</code>) accepting only documented OS, ISO, and permissive open-source file formats.
          </p>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-xs">
          <span class="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">04 &bull; Regulatory Conformance Engineering</span>
          <h3 class="mt-2 text-lg font-bold text-slate-950 dark:text-white">WCAG 2.2 AA, Section 508, PDF/UA-1 &amp; EN 301 549</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            From deferred-UAC screen-reader installer trees and <code class="font-mono text-xs">SARIF 2.1.0</code> web/caption audits to Matterhorn-verified <code class="font-mono text-xs">PDF/UA-1</code> tag trees and Win32 <code class="font-mono text-xs">&amp;Key</code> mnemonic checks, compliance is verified at build time and documented via HTML5 VPAT 2.5 output.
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
            Deterministic Schemas Across the Entire Studio Product Line
          </h2>
          <p class="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            CIOs deploying internal AI coding assistants struggle when legacy tools force models to guess undocumented XML or binary script structures. RaggieSoft Studio publishes <code class="font-mono text-xs">CC BY 4.0</code> EBNF and JSON schemas (<code class="font-mono text-xs">/schemas/v1/*</code>), <code class="font-mono text-xs">/llms.txt</code>, <code class="font-mono text-xs">/llms-full.txt</code>, and <code class="font-mono text-xs">/SKILL.md</code> specifications alongside structured <code class="font-mono text-xs">--diagnostics=json</code> validation across Studio compilers.
          </p>
        </div>
        <div class="lg:col-span-5 flex flex-col gap-3">
          <a href="/llms.txt" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-blue-600 dark:hover:border-sky-400 transition-colors">
            <div class="font-mono text-xs font-semibold text-blue-700 dark:text-sky-400">/llms.txt</div>
            <div class="text-xs text-slate-600 dark:text-slate-400 mt-1">8-product ecosystem &amp; licensing index for enterprise AI context windows.</div>
          </a>
          <a href="/llms-full.txt" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-blue-600 dark:hover:border-sky-400 transition-colors">
            <div class="font-mono text-xs font-semibold text-blue-700 dark:text-sky-400">/llms-full.txt</div>
            <div class="text-xs text-slate-600 dark:text-slate-400 mt-1">Suite-wide compiler matrix, plain-text manifest specs, and schema directory.</div>
          </a>
          <a href="/docs#open-schemas" class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-blue-600 dark:hover:border-sky-400 transition-colors">
            <div class="font-mono text-xs font-semibold text-blue-700 dark:text-sky-400">/schemas/v1/* (16 Schemas)</div>
            <div class="text-xs text-slate-600 dark:text-slate-400 mt-1">Formal EBNF &amp; JSON Schemas across Studio manifests and RaggieScript.</div>
          </a>
        </div>
      </div>
    </section>

    <section id="checksums" class="scroll-mt-24 space-y-10" aria-labelledby="checksums-heading">
      <div class="max-w-3xl">
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Cryptographic Verification Ledgers &bull; Publicly Released Studio Artifacts
        </span>
        <h2 id="checksums-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
          Authenticode &amp; SHA-256 Binary Verification Tables
        </h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Every public RaggieSoft Studio binary is signed via ${escapeHtml(s.signingAuthority)}. As each sibling Studio workstation enters Open Technical Preview, its SHA-256 ledger publishes automatically below:
        </p>
      </div>

      <div class="rounded-xl border border-slate-800 bg-slate-950 text-slate-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <pre class="font-mono text-xs overflow-x-auto"><code>${escapeHtml(verifyPsSnippet)}</code></pre>
        <button
          type="button"
          data-copy-text="${escapeHtml(verifyPsSnippet)}"
          class="self-start sm:self-auto shrink-0 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 cursor-pointer"
        >
          <span data-copy-label>Copy PowerShell</span>
        </button>
      </div>

      ${shippedLedgersHtml}

      <div class="space-y-4">
        <h3 class="text-lg font-bold text-slate-950 dark:text-white">
          Open-Source Companion Desktop Utilities (<code class="font-mono text-sm">MPL-2.0</code>)
        </h3>
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <caption class="sr-only">SHA-256 verification ledger for MPL-2.0 RaggieSoft Prism and RaggieSoft Capsule standalone bootstrappers</caption>
              <thead>
                <tr class="bg-slate-100/90 dark:bg-slate-950/80 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  <th scope="col" class="py-3 px-4">Artifact Filename &amp; Role</th>
                  <th scope="col" class="py-3 px-4">Architecture &amp; Size</th>
                  <th scope="col" class="py-3 px-4">SHA-256 Hex Digest</th>
                </tr>
              </thead>
              <tbody>
                ${companionLedgerRows}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  `;

  return {
    routePath: '/trust',
    breadcrumbLabel: 'Trust, Security & VPAT 2.5',
    seoTitle: 'Trust, Security & VPAT 2.5 Center | RaggieSoft Studio',
    seoDescription:
      'Suite-wide InfoSec & VRM Center: zero telemetry across all 8 Studio tools, offline ECDSA P-256 keys, SHA-256 ledgers, and HTML5 VPAT 2.5 reports.',
    ogImageAlt: 'RaggieSoft Studio Ecosystem Trust & InfoSec Center — Zero Telemetry, Offline ECDSA Keys, and VPAT 2.5 Compliance.',
    sidebar: {
      sectionLinks: [
        { id: 'security-pillars', label: '4 Ecosystem Trust Pillars', icon: 'ph-duotone ph-shield-check' },
        { id: 'ai-governance', label: 'Suite AI Guardrails', icon: 'ph-duotone ph-file-code' },
        { id: 'checksums', label: 'SHA-256 Verification Ledgers', icon: 'ph-duotone ph-fingerprint' }
      ]
    },
    bodyHtml: `${heroHtml}<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">${innerContent}</div>`
  };
}
