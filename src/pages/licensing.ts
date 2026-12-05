/**
 * ============================================================================
 * FILE: src/pages/licensing.ts
 * ROUTE: `/licensing` (Commercial & Community Licensing + Path to v1.0 GA)
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   How does `/licensing` align developer goodwill with Fortune 500 Legal?
 *     1. Phase 1 (Today — Open Technical Preview):
 *        Every individual and organization (including Fortune 500 teams) can
 *        download and evaluate **RaggieSoft Installer Studio v0.1.0** in
 *        non-production sandboxes and test CI/CD branches at $0 with zero
 *        registration walls.
 *     2. Phase 2 (Planned at v1.0 GA — Organization-Scaled 3-Tier Split):
 *        Draws a crystal-clear organizational governance boundary for
 *        Software Asset Managers and corporate legal counsel:
 *          - **Community Edition ($0):** Individuals, OSI open-source,
 *            academic/classroom, 501(c)(3) non-profits, and small teams
 *            (`< 5` total developers AND `< $1M USD` annual gross revenue).
 *            Explicitly NOT licensed for commercial production inside
 *            Enterprise Organizations (`250+` PCs/users or `$1M+` revenue).
 *          - **Professional Edition (Per Named User / Annual):** Commercial
 *            workstation production rights, offline `.rswlic` activation,
 *            automated VPAT 2.5 emission, and perpetual Major.Minor fallback.
 *          - **Enterprise & CI/CD Edition (Organization / Pipeline Annual):**
 *            Adds unmetered headless CI/CD build runners, Multi-Product
 *            `.rsis` Suites, `.MSP`/`.MST` delta servicing, air-gapped site
 *            deployment rights, W-9 / PO invoicing, and priority support.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import { renderWithInternalSidebar } from '../components/InternalSidebar.js';
import { escapeHtml, type PageLayoutOptions, type StructuredFaqItem } from '../layouts/BaseLayout.js';

/**
 * Builds the complete semantic HTML body and SEO metadata for `/licensing`.
 */
export function buildLicensingPage(): PageLayoutOptions {
  const f = releaseData.flagship;

  const faqItems: readonly StructuredFaqItem[] = [
    {
      question:
        'Can our engineering team evaluate the Open Technical Preview inside a Fortune 500 company today?',
      answer:
        'Yes. Under our Common Paper Software License Agreement v1.1 Cover Page, organizations of any size may download and evaluate pre-1.0 Open Technical Preview builds across developer workstations, InfoSec sandboxes, and non-production CI/CD branches at $0.00 USD ahead of v1.0 GA.'
    },
    {
      question: 'Which components are proprietary vs. open-source (MPL-2.0) or CC BY 4.0?',
      answer:
        'The 8 B2B RaggieSoft Studio IDEs and CLI compilers are proprietary commercial software governed by the Common Paper Software License Agreement v1.1. Standalone companion utilities RaggieSoft Prism (msiprism.exe) and RaggieSoft Capsule (rswsfx.exe) are free and open-source under Mozilla Public License 2.0 (MPL-2.0); runtime stubs carry a royalty-free REDIST grant; and schemas/llms.txt specs are CC BY 4.0.'
    },
    {
      question: 'How do you define an Enterprise Organization at v1.0 GA?',
      answer:
        'An Enterprise Organization is any organization (together with its affiliates) with 250 or more PCs/active users OR $1,000,000 USD or more in annual gross revenue. At v1.0 GA, Enterprise Organizations license Professional or Enterprise & CI/CD Edition for internal and commercial production.'
    },
    {
      question: 'Do self-hosted CI/CD build servers ever phone home to verify a license?',
      answer:
        'Never. Commercial .rswlic certificates are human-readable text files signed with an offline NIST P-256 ECDSA key and verified locally via Windows System32\\bcrypt.dll with zero outbound network calls.'
    },
    {
      question: 'How do we request v1.0 GA enterprise evaluation terms, W-9 forms, or EULA review?',
      answer:
        'Email info@raggiesoftstudio.com directly to receive our Common Paper Software License Agreement v1.1 packet, sample VPAT 2.5 report, and planned v1.0 GA commercial licensing overview.'
    }
  ];

  const heroHtml = `
    <section class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
          <i class="ph-duotone ph-scales text-sm" aria-hidden="true"></i>
          <span>Commercial Governance &amp; Path to v1.0 GA</span>
        </span>
        <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
          Predictable, Organization-Scaled Licensing&mdash;Built for Audits, Air-Gaps, and Open Evaluation
        </h1>
        <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Evaluate <strong>${escapeHtml(f.name)} (${escapeHtml(f.stage)})</strong> at zero cost today under the industry-standard <strong>Common Paper Software License Agreement v1.1</strong>&mdash;with full upfront clarity on how commercial licensing will work when <code class="font-mono text-sm">v1.0 GA</code> is ready, plus free <strong>MPL-2.0</strong> companion utilities (<strong>RaggieSoft Prism</strong> &amp; <strong>RaggieSoft Capsule</strong>).
        </p>
      </div>
    </section>`;

  const innerContent = `
    <section id="preview-grant" class="scroll-mt-24" aria-labelledby="preview-grant-heading">
      <div class="rounded-2xl border-2 border-emerald-700/35 dark:border-emerald-500/35 bg-emerald-50/50 dark:bg-emerald-950/25 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div class="max-w-3xl">
          <span class="inline-block px-2.5 py-1 rounded text-xs font-semibold bg-emerald-700 text-white dark:bg-emerald-400 dark:text-slate-950 mb-3">
            Phase 1 &bull; Active Today (${escapeHtml(f.stage)})
          </span>
          <h2 id="preview-grant-heading" class="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
            Free Non-Production Evaluation Across Organizations of Any Size
          </h2>
          <p class="mt-2 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            During the pre-1.0 Open Technical Preview, any individual or organization&mdash;including Fortune 500 enterprises and government contractors&mdash;may download, install, and evaluate ${escapeHtml(f.name)} across developer workstations, InfoSec review sandboxes, and non-production CI/CD test branches with zero registration walls and zero outbound telemetry.
          </p>
        </div>
        <div class="shrink-0 flex flex-col gap-2.5">
          <a
            href="/download"
            class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 transition-colors"
          >
            <i class="ph-bold ph-download-simple" aria-hidden="true"></i>
            <span>Download ${escapeHtml(f.stage)}</span>
          </a>
          <span class="text-[11px] text-center text-slate-600 dark:text-slate-400">No account or sales call required</span>
        </div>
      </div>
    </section>

    <section id="v1-editions" class="scroll-mt-24" aria-labelledby="tiers-heading">
      <div class="max-w-3xl mb-10">
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
          Phase 2 &bull; Planned v1.0 GA Commercial Framework
        </span>
        <h2 id="tiers-heading" class="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
          Three Clear Editions Scoped by Organizational Governance
        </h2>
        <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          The 8 B2B RaggieSoft Studio products are proprietary commercial software governed by the <strong>Common Paper Software License Agreement v1.1</strong> (Cover Page + verbatim Standard Terms; Virginia law). Eligibility for the free Community Edition is bounded strictly by organization size so corporate Software Asset Management (SAM) and Legal teams know immediately which SKU belongs on a purchase order.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 flex flex-col justify-between shadow-xs">
          <div>
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Non-Enterprise &amp; Open Source</span>
            <h3 class="mt-2 text-xl font-bold text-slate-950 dark:text-white">Community Edition</h3>
            <div class="mt-3 text-3xl font-extrabold text-slate-950 dark:text-white">$0 <span class="text-sm font-normal text-slate-500 dark:text-slate-400">/ Forever</span></div>
            <p class="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400 pb-5 border-b border-slate-200 dark:border-slate-800">
              Full core build &amp; packaging capabilities with zero watermarks. Presented automatically when no <code class="font-mono">.rswlic</code> certificate is installed.
            </p>
            <h4 class="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">Who Qualifies</h4>
            <ul class="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              <li>&bull; Individual independent developers</li>
              <li>&bull; OSI-approved open-source projects</li>
              <li>&bull; Accredited classroom &amp; academic research</li>
              <li>&bull; Registered 501(c)(3) non-profit charities</li>
              <li>&bull; Small organizations (<strong>&lt; 5 total developers AND &lt; $1M USD</strong> annual gross revenue)</li>
            </ul>
            <p class="mt-4 p-3 rounded-lg bg-slate-100 dark:bg-slate-950 text-xs text-slate-600 dark:text-slate-400">
              <strong>Enterprise Exclusion:</strong> Not licensed for commercial or internal production inside Enterprise Organizations (&ge; 250 PCs/users or &ge; $1M USD annual revenue).
            </p>
          </div>
          <div class="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
            <a href="/download" class="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Included in ${escapeHtml(f.stage)}
            </a>
          </div>
        </article>

        <article class="rounded-2xl border-2 border-blue-700 dark:border-sky-500 bg-white dark:bg-slate-900 p-7 flex flex-col justify-between shadow-sm">
          <div>
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">Commercial Teams &amp; Mid-Market</span>
            <h3 class="mt-2 text-xl font-bold text-slate-950 dark:text-white">Professional Edition</h3>
            <div class="mt-3 text-xl font-extrabold text-slate-950 dark:text-white">Planned at v1.0 GA <span class="block text-xs font-normal text-slate-500 dark:text-slate-400 mt-0.5">Per Named User / Annual Subscription</span></div>
            <p class="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400 pb-5 border-b border-slate-200 dark:border-slate-800">
              Predictable per-seat commercial workstation licensing with perpetual <code class="font-mono">Major.Minor</code> version fallback.
            </p>
            <h4 class="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">Commercial Governance &amp; Value</h4>
            <ul class="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              <li>&bull; Full commercial production usage rights</li>
              <li>&bull; Offline NIST P-256 ECDSA <code class="font-mono text-xs">.rswlic</code> workstation activation</li>
              <li>&bull; Automated HTML5 VPAT 2.5 conformance report emission (<code class="font-mono text-xs">--emit-vpat</code>)</li>
              <li>&bull; <code class="font-mono text-xs">RaggieScript</code>, <code class="font-mono text-xs">.MSM</code> Merge Modules &amp; Custom Dialog Designers</li>
              <li>&bull; Royalty-free runtime redistribution (<code class="font-mono text-xs">SetupWizard.exe</code>, <code class="font-mono text-xs">RsUpdate.exe</code>)</li>
              <li>&bull; Standard commercial EULA &amp; perpetual version fallback</li>
            </ul>
          </div>
          <div class="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
            <a
              href="mailto:${escapeHtml(releaseData.contacts.licensing)}?subject=v1.0%20GA%20Professional%20Edition%20Budgeting%20Inquiry"
              class="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors"
            >
              Request v1.0 Rate Card Preview
            </a>
          </div>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 dark:bg-slate-900 p-7 flex flex-col justify-between shadow-xs">
          <div>
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400">Fortune 500, GovCon &amp; Regulated IT</span>
            <h3 class="mt-2 text-xl font-bold text-white">Enterprise &amp; CI/CD Edition</h3>
            <div class="mt-3 text-xl font-extrabold text-white">Planned at v1.0 GA <span class="block text-xs font-normal text-slate-400 mt-0.5">Site or Pipeline / Annual License</span></div>
            <p class="mt-3 text-xs leading-relaxed text-slate-300 pb-5 border-b border-slate-800">
              Organization-wide governance and unmetered automated build infrastructure with zero phone-home activation.
            </p>
            <h4 class="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-200">Everything in Professional, Plus</h4>
            <ul class="mt-3 space-y-2.5 text-sm text-slate-200">
              <li>&bull; <strong>Unmetered headless CI/CD build runners</strong> (GitHub Actions, Azure DevOps, GitLab, Jenkins, air-gapped)</li>
              <li>&bull; Multi-Product Unified <code class="font-mono text-xs">.rsis</code> Suites &amp; <code class="font-mono text-xs">.MSP</code> / <code class="font-mono text-xs">.MST</code> delta servicing</li>
              <li>&bull; Air-gapped &amp; classified network deployment rights</li>
              <li>&bull; Vendor risk / SBOM packet &amp; W-9 / Purchase Order invoicing</li>
              <li>&bull; Priority engineering support &amp; perpetual fallback</li>
            </ul>
          </div>
          <div class="mt-6 pt-5 border-t border-slate-800">
            <a
              href="mailto:${escapeHtml(releaseData.contacts.licensing)}?subject=Request%20v1.0%20Enterprise%20Early-Access%20%26%20Procurement%20Packet"
              class="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 transition-colors"
            >
              Request Enterprise Procurement Packet
            </a>
          </div>
        </article>
      </div>
    </section>

    <section id="redist-mpl" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 sm:p-8" aria-labelledby="redist-heading">
      <div>
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Customer Distribution Clarity
        </span>
        <h2 id="redist-heading" class="mt-1.5 text-2xl font-bold text-slate-950 dark:text-white">
          Royalty-Free Runtime REDIST, MPL-2.0 Companion Tools &amp; Open Schemas
        </h2>
        <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
            <h3 class="text-base font-bold text-slate-950 dark:text-white">Zero End-User Royalties (REDIST.md)</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Licensed users receive an explicit worldwide, royalty-free right to embed and distribute unmodified runtime stubs (<code class="font-mono text-xs">SetupWizard.exe</code>, <code class="font-mono text-xs">RsscMsiCa.dll</code>, <code class="font-mono text-xs">RsUpdate.exe</code>, <code class="font-mono text-xs">RaggieSoftHelp.exe</code>, <code class="font-mono text-xs">ShowcaseStub.exe</code>) inside compiled customer deliverables with zero watermarks.
            </p>
          </div>
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
            <h3 class="text-base font-bold text-slate-950 dark:text-white">MPL-2.0 Prism &amp; Capsule Utilities</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Companion utilities <strong>RaggieSoft Prism</strong> (<code class="font-mono text-xs">msiprism.exe</code> SQL editor &amp; Two-MSI &rarr; <code class="font-mono text-xs">.MSP</code> Patch Builder) and <strong>RaggieSoft Capsule</strong> (<code class="font-mono text-xs">rswsfx.exe</code> LZMS self-extractor) are free and open source under <strong>MPL-2.0</strong> for commercial and personal use.
            </p>
          </div>
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
            <h3 class="text-base font-bold text-slate-950 dark:text-white">100% Customer-Owned Manifests (CC BY 4.0)</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every project manifest you author (<code class="font-mono text-xs">.rsip</code>, <code class="font-mono text-xs">.rsis</code>, <code class="font-mono text-xs">.rssc</code>) remains 100% your intellectual property in plain text, and our grammar schemas (<code class="font-mono text-xs">/schemas/v1/*</code>) and AI specs are published under CC BY 4.0.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="faq" class="scroll-mt-24" aria-labelledby="faq-heading">
      <h2 id="faq-heading" class="text-2xl font-bold text-slate-950 dark:text-white mb-8">
        Enterprise Procurement &amp; Legal FAQ
      </h2>
      <div class="space-y-4">
        <details class="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5" open>
          <summary class="font-semibold text-sm sm:text-base text-slate-950 dark:text-white cursor-pointer">
            Can our engineering team evaluate the Open Technical Preview inside a Fortune 500 company today?
          </summary>
          <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Yes. Under Section 1 of the RaggieSoft Studio Software License Terms, organizations of any size may download and evaluate <code class="font-mono text-xs">0.x</code> Open Technical Preview builds across developer workstations, InfoSec sandboxes, and non-production CI/CD branches at no charge ahead of <code class="font-mono text-xs">v1.0 GA</code>.
          </p>
        </details>

        <details class="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <summary class="font-semibold text-sm sm:text-base text-slate-950 dark:text-white cursor-pointer">
            How do you define an &ldquo;Enterprise Organization&rdquo; at v1.0 GA?
          </summary>
          <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Matching standard industry definitions, an Enterprise Organization is any organization (together with its affiliates) with <strong>250 or more PCs/active users</strong> OR <strong>$1,000,000 USD (or equivalent) or more in annual gross revenue</strong>. At v1.0 GA, Enterprise Organizations license Professional or Enterprise &amp; CI/CD Edition for internal and commercial production (while retaining free Community access for OSI-approved open-source contributions and academic research).
          </p>
        </details>

        <details class="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <summary class="font-semibold text-sm sm:text-base text-slate-950 dark:text-white cursor-pointer">
            Do self-hosted CI/CD build servers ever phone home to verify a license?
          </summary>
          <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Never. Commercial <code class="font-mono text-xs">.rswlic</code> certificates are human-readable text files signed with RaggieSoft&rsquo;s offline NIST P-256 ECDSA key and verified locally via Windows <code class="font-mono text-xs">System32\\bcrypt.dll</code> via <code class="font-mono text-xs">RSW_LICENSE_KEY</code> or <code class="font-mono text-xs">%PROGRAMDATA%\\RaggieSoft\\Licenses\\</code>.
          </p>
        </details>

        <details class="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <summary class="font-semibold text-sm sm:text-base text-slate-950 dark:text-white cursor-pointer">
            When will v1.0 GA launch?
          </summary>
          <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            When it is ready. RaggieSoft Studio ships major milestones strictly by engineering and compliance readiness rather than arbitrary calendar quarters. Organizations evaluating <code class="font-mono text-xs">0.x</code> Open Technical Preview builds may continue testing at no charge throughout the entire preview period.
          </p>
        </details>

        <details class="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <summary class="font-semibold text-sm sm:text-base text-slate-950 dark:text-white cursor-pointer">
            How do we request early v1.0 GA enterprise evaluation terms, W-9 forms, or EULA review?
          </summary>
          <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Email <a href="mailto:${escapeHtml(releaseData.contacts.licensing)}" class="underline font-mono text-xs text-blue-700 dark:text-sky-400">${escapeHtml(releaseData.contacts.licensing)}</a> directly to receive our full EULA text, sample VPAT 2.5 packet, and planned v1.0 GA commercial licensing overview.
          </p>
        </details>
      </div>
    </section>
  `;

  return {
    routePath: '/licensing',
    breadcrumbLabel: 'Licensing & Governance',
    seoTitle: 'Licensing & v1.0 GA Commercial Roadmap | RaggieSoft Studio',
    seoDescription:
      'Common Paper SLA v1.1 licensing for RaggieSoft Studio: free Open Technical Preview today, MPL-2.0 Prism & Capsule, and 3-tier v1.0 GA governance.',
    ogImageAlt: 'RaggieSoft Studio Enterprise Licensing — Common Paper SLA v1.1, Open Technical Preview, and v1.0 GA Editions.',
    faqItems,
    bodyHtml:
      heroHtml +
      renderWithInternalSidebar({
        currentRoute: '/licensing',
        sectionLinks: [
          { id: 'preview-grant', label: 'Phase 1: Free Open Preview', icon: 'ph-duotone ph-check-circle' },
          { id: 'v1-editions', label: 'Phase 2: 3-Tier v1.0 GA Model', icon: 'ph-duotone ph-scales' },
          { id: 'redist-mpl', label: 'REDIST, MPL-2.0 & CC BY 4.0', icon: 'ph-duotone ph-certificate' },
          { id: 'faq', label: 'Procurement & Legal FAQ', icon: 'ph-duotone ph-question' }
        ],
        contentHtml: innerContent
      })
  };
}
