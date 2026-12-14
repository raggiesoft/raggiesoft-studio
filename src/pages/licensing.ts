/**
 * ============================================================================
 * FILE: src/pages/licensing.ts
 * ROUTE: `/licensing` (Suite & Per-Product Licensing + Path to v1.0 GA)
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   How does `/licensing` govern the entire 10-product RaggieSoft Studio family?
 *     1. Phase 1 (Active Today — Pre-1.0 Open Technical Previews):
 *        As each of the 8 commercial B2B RaggieSoft Studio products enters
 *        public preview (starting with **Installer Studio Open Technical
 *        Preview 1**), individuals and organizations of any size—including
 *        Fortune 500 teams—may evaluate pre-1.0 builds in non-production
 *        sandboxes and test CI/CD branches at $0 with zero registration walls.
 *     2. Phase 2 (Planned at v1.0 GA — Individual Product OR Full Suite SKUs):
 *        Governed by the **Common Paper Software License Agreement v1.1**
 *        across three crystal-clear organizational tiers (`Community` $0,
 *        `Professional` Per Named User, and `Enterprise & CI/CD` Organization /
 *        Pipeline), available either for individual Studio workstations or as
 *        one consolidated **RaggieSoft Studio Suite** license!
 *     3. Open Ecosystem Commitments (`MIT` + `MPL-2.0` + `REDIST` + `CC BY 4.0`):
 *        Creator workstations **Publishing Studio** and **Audio Studio** are
 *        100% free forever under the **MIT License**; companion utilities
 *        **RaggieSoft Prism** and **RaggieSoft Capsule** are **MPL-2.0**;
 *        runtime stubs carry a royalty-free `REDIST` grant; and all schemas are
 *        **CC BY 4.0**.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import { getShippedStudioProducts } from '../data/studio-catalog.js';
import { escapeHtml, type PageLayoutOptions, type StructuredFaqItem } from '../layouts/BaseLayout.js';

/**
 * Builds the complete semantic HTML body and SEO metadata for `/licensing`.
 */
export function buildLicensingPage(): PageLayoutOptions {
  const shipped = getShippedStudioProducts();
  const shippedSummary =
    shipped.length > 0
      ? shipped.map((p) => `${p.name} (${p.shortBadge})`).join(', ')
      : 'RaggieSoft Delivery Studio and sibling Open Technical Previews';

  const faqItems: readonly StructuredFaqItem[] = [
    {
      question:
        'Can our engineering team evaluate RaggieSoft Studio Open Technical Preview releases inside a Fortune 500 company today?',
      answer:
        'Yes. Under our Common Paper Software License Agreement v1.1 Cover Page, organizations of any size may download and evaluate pre-1.0 Open Technical Preview builds across developer workstations, InfoSec sandboxes, and non-production CI/CD branches at $0.00 USD ahead of v1.0 GA.'
    },
    {
      question:
        'At v1.0 GA, will we be able to license individual Studio products or the entire RaggieSoft Studio Suite?',
      answer:
        'Both. At v1.0 GA, organizations can license individual B2B workstations (such as Delivery Studio, Document Studio, or Accessibility Studio) on their own OR adopt a unified RaggieSoft Studio Suite license covering all 6 commercial enterprise tools under one agreement.'
    },
    {
      question:
        'How are the 8 RaggieSoft Studio products, companion utilities, and schemas licensed?',
      answer:
        'The 6 B2B enterprise Studio workstations (Delivery, Help, Accessibility, Document, Training, and Localization Studio) are proprietary commercial software under the Common Paper Software License Agreement v1.1. Creator workstations Publishing Studio and Audio Studio are 100% free under the MIT License; companion utilities RaggieSoft Prism and RaggieSoft Capsule are MPL-2.0; runtime stubs carry a royalty-free REDIST grant; and schemas/llms.txt specs are CC BY 4.0.'
    },
    {
      question: 'How do you define an Enterprise Organization at v1.0 GA?',
      answer:
        'An Enterprise Organization is any organization (together with its affiliates) with 250 or more PCs/active users OR $1,000,000 USD or more in annual gross revenue. At v1.0 GA, Enterprise Organizations license Professional or Enterprise & CI/CD Edition for internal and commercial production.'
    },
    {
      question: 'Do self-hosted CI/CD build servers ever phone home to verify a Studio license?',
      answer:
        'Never. Commercial .rswlic certificates are human-readable text files signed with an offline NIST P-256 ECDSA key and verified locally via Windows System32\\bcrypt.dll across Studio compilers with zero outbound network calls.'
    }
  ];

  const heroHtml = `
    <section class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
          <i class="ph-duotone ph-scales text-sm" aria-hidden="true"></i>
          <span>Suite &amp; Per-Product Commercial Governance</span>
        </span>
        <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
          Predictable Ecosystem Licensing&mdash;Built for Audits, Air-Gaps, and Open Evaluation
        </h1>
        <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          RaggieSoft Studio combines clear commercial governance under the <strong>Common Paper Software License Agreement v1.1</strong> for our 6 enterprise B2B workstations with 100% free <strong>MIT</strong> creator workstations, free <strong>MPL-2.0</strong> companion utilities, and royalty-free runtime redistribution.
        </p>
      </div>
    </section>`;

  const innerContent = `
    <section id="preview-grant" class="scroll-mt-24" aria-labelledby="preview-grant-heading">
      <div class="rounded-2xl border-2 border-emerald-700/35 dark:border-emerald-500/35 bg-emerald-50/50 dark:bg-emerald-950/25 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div class="max-w-3xl">
          <span class="inline-block px-2.5 py-1 rounded text-xs font-semibold bg-emerald-700 text-white dark:bg-emerald-400 dark:text-slate-950 mb-3">
            Phase 1 &bull; Pre-1.0 Open Technical Preview Grant
          </span>
          <h2 id="preview-grant-heading" class="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
            Free Non-Production Evaluation Across Organizations of Any Size
          </h2>
          <p class="mt-2 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            As each RaggieSoft Studio product enters pre-1.0 Open Technical Preview (active today for <strong>${escapeHtml(shippedSummary)}</strong>), any individual or organization&mdash;including Fortune 500 enterprises and government contractors&mdash;may download and evaluate preview builds across developer workstations, InfoSec sandboxes, and non-production CI/CD branches at $0 with zero registration walls.
          </p>
        </div>
        <div class="shrink-0 flex flex-col gap-2.5">
          <a
            href="/download"
            class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 transition-colors"
          >
            <i class="ph-bold ph-download-simple" aria-hidden="true"></i>
            <span>Open Download Center</span>
          </a>
          <span class="text-[11px] text-center text-slate-600 dark:text-slate-400">No account or sales call required</span>
        </div>
      </div>
    </section>

    <section id="v1-editions" class="scroll-mt-24" aria-labelledby="tiers-heading">
      <div class="max-w-3xl mb-10">
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
          Phase 2 &bull; Planned v1.0 GA Commercial Framework (Individual Tool or Full 6-Tool B2B Suite)
        </span>
        <h2 id="tiers-heading" class="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
          Three Clear Editions Across the 6 Enterprise Studio Products
        </h2>
        <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Our 6 commercial B2B workstations (<strong>Delivery</strong>, <strong>Help</strong>, <strong>Accessibility</strong>, <strong>Document</strong>, <strong>Training</strong>, and <strong>Localization Studio</strong>) share one consistent 3-tier edition structure under the <strong>Common Paper Software License Agreement v1.1</strong>—purchasable per-product or as one consolidated <strong>RaggieSoft Studio Suite</strong> license.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 flex flex-col justify-between shadow-xs">
          <div>
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Non-Enterprise &amp; Open Source</span>
            <h3 class="mt-2 text-xl font-bold text-slate-950 dark:text-white">Community Edition</h3>
            <div class="mt-3 text-3xl font-extrabold text-slate-950 dark:text-white">$0 <span class="text-sm font-normal text-slate-500 dark:text-slate-400">/ Forever</span></div>
            <p class="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400 pb-5 border-b border-slate-200 dark:border-slate-800">
              Full core build &amp; compliance capabilities with zero watermarks. Presented automatically when no <code class="font-mono">.rswlic</code> certificate is installed.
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
            <a href="/products" class="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Explore Studio Product Line
            </a>
          </div>
        </article>

        <article class="rounded-2xl border-2 border-blue-700 dark:border-sky-500 bg-white dark:bg-slate-900 p-7 flex flex-col justify-between shadow-sm">
          <div>
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">Commercial Teams &amp; Mid-Market</span>
            <h3 class="mt-2 text-xl font-bold text-slate-950 dark:text-white">Professional Edition</h3>
            <div class="mt-3 text-xl font-extrabold text-slate-950 dark:text-white">Planned at v1.0 GA <span class="block text-xs font-normal text-slate-500 dark:text-slate-400 mt-0.5">Single Product or Full Suite &bull; Per Named User</span></div>
            <p class="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400 pb-5 border-b border-slate-200 dark:border-slate-800">
              Predictable per-seat commercial workstation licensing with perpetual <code class="font-mono">Major.Minor</code> version fallback.
            </p>
            <h4 class="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">Commercial Governance &amp; Value</h4>
            <ul class="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              <li>&bull; Full commercial &amp; internal production usage rights</li>
              <li>&bull; Offline NIST P-256 ECDSA <code class="font-mono text-xs">.rswlic</code> workstation activation</li>
              <li>&bull; Automated HTML5 VPAT 2.5 conformance report emission (<code class="font-mono text-xs">--emit-vpat</code>)</li>
              <li>&bull; Visual designers, <code class="font-mono text-xs">RaggieScript</code>, &amp; clean-room legacy importers</li>
              <li>&bull; Royalty-free runtime redistribution across customer deliverables</li>
              <li>&bull; Common Paper SLA v1.1 &amp; perpetual version fallback</li>
            </ul>
          </div>
          <div class="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
            <a
              href="mailto:${escapeHtml(releaseData.contacts.licensing)}?subject=v1.0%20GA%20RaggieSoft%20Studio%20Professional%20Licensing%20Inquiry"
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
            <div class="mt-3 text-xl font-extrabold text-white">Planned at v1.0 GA <span class="block text-xs font-normal text-slate-400 mt-0.5">Single Product or Full Suite &bull; Site / Pipeline</span></div>
            <p class="mt-3 text-xs leading-relaxed text-slate-300 pb-5 border-b border-slate-800">
              Organization-wide governance and unmetered automated CI/CD compilers with zero phone-home activation.
            </p>
            <h4 class="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-200">Everything in Professional, Plus</h4>
            <ul class="mt-3 space-y-2.5 text-sm text-slate-200">
              <li>&bull; <strong>Unmetered headless CI/CD build runners</strong> across GitHub Actions, Azure DevOps, GitLab, Jenkins &amp; air-gapped networks</li>
              <li>&bull; Multi-Product <code class="font-mono text-xs">.rsds</code> Suites, <code class="font-mono text-xs">.MSP</code>/<code class="font-mono text-xs">.MST</code> servicing &amp; <code class="font-mono text-xs">SARIF 2.1.0</code> PR gates</li>
              <li>&bull; Air-gapped &amp; classified facility deployment rights</li>
              <li>&bull; Vendor risk / SBOM packet &amp; W-9 / Purchase Order invoicing</li>
              <li>&bull; Priority engineering support &amp; perpetual fallback</li>
            </ul>
          </div>
          <div class="mt-6 pt-5 border-t border-slate-800">
            <a
              href="mailto:${escapeHtml(releaseData.contacts.licensing)}?subject=Request%20v1.0%20RaggieSoft%20Studio%20Enterprise%20Procurement%20Packet"
              class="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 transition-colors"
            >
              Request Enterprise Procurement Packet
            </a>
          </div>
        </article>
      </div>
      <p class="mt-4 text-xs text-slate-500 dark:text-slate-400">
        Language &amp; Governing Text Notice: All licensing, procurement, and support correspondence via <code class="font-mono">${escapeHtml(releaseData.contacts.licensing)}</code> is offered in English (US / <code class="font-mono">en-US</code>) only.
      </p>
    </section>

    <section id="creator-mit" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 sm:p-8" aria-labelledby="redist-heading">
      <div>
        <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Open Ecosystem &amp; Customer Distribution Clarity
        </span>
        <h2 id="redist-heading" class="mt-1.5 text-2xl font-bold text-slate-950 dark:text-white">
          MIT Creator Workstations, MPL-2.0 Utilities, Royalty-Free REDIST &amp; CC BY 4.0 Schemas
        </h2>
        <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-6">
            <h3 class="text-base font-bold text-slate-950 dark:text-white">100% Free MIT Creator Workstations</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <a href="/publishing-studio" class="underline font-semibold text-blue-700 dark:text-sky-400">RaggieSoft Publishing Studio</a> and <a href="/audio-studio" class="underline font-semibold text-blue-700 dark:text-sky-400">RaggieSoft Audio Studio</a> are licensed 100% free under the <strong>MIT License</strong> for personal and commercial authors, academic presses, and musicians (with independent author/artist Authenticode signing enforced via <code class="font-mono text-xs">RSP040</code>/<code class="font-mono text-xs">RSA040</code>).
            </p>
          </div>
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-6">
            <h3 class="text-base font-bold text-slate-950 dark:text-white">MPL-2.0 Prism &amp; Capsule Utilities</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Standalone companion utilities <strong>RaggieSoft Prism</strong> (<code class="font-mono text-xs">msiprism.exe</code> SQL editor &amp; Two-MSI &rarr; <code class="font-mono text-xs">.MSP</code> Patch Builder) and <strong>RaggieSoft Capsule</strong> (<code class="font-mono text-xs">rswsfx.exe</code> LZMS self-extractor) are free and open source under <strong>MPL-2.0</strong>.
            </p>
          </div>
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-6">
            <h3 class="text-base font-bold text-slate-950 dark:text-white">Zero End-User Royalties (REDIST.md)</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Licensed users receive a worldwide, royalty-free right to embed and distribute unmodified Studio runtime stubs (<code class="font-mono text-xs">RsWebStub.exe</code>, <code class="font-mono text-xs">SetupWizard.exe</code>, <code class="font-mono text-xs">RsscMsiCa.dll</code>, <code class="font-mono text-xs">RsUpdate.exe</code>, <code class="font-mono text-xs">RaggieSoftHelp.exe</code>, and SCORM JS) with zero watermarks.
            </p>
          </div>
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-6">
            <h3 class="text-base font-bold text-slate-950 dark:text-white">100% Customer-Owned Manifests (CC BY 4.0)</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every project manifest you author across all 8 Studio products remains 100% your intellectual property in plain text, and all formal EBNF/JSON schemas (<code class="font-mono text-xs">/schemas/v1/*</code>) and AI specs are published under <strong>CC BY 4.0</strong>.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="faq" class="scroll-mt-24" aria-labelledby="faq-heading">
      <h2 id="faq-heading" class="text-2xl font-bold text-slate-950 dark:text-white mb-8">
        Suite Procurement &amp; Legal FAQ
      </h2>
      <div class="space-y-4">
        ${faqItems
          .map(
            (item, idx) => `
          <details class="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"${idx === 0 ? ' open' : ''}>
            <summary class="font-semibold text-sm sm:text-base text-slate-950 dark:text-white cursor-pointer">
              ${escapeHtml(item.question)}
            </summary>
            <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              ${escapeHtml(item.answer)}
            </p>
          </details>`
          )
          .join('\n')}
      </div>
    </section>
  `;

  return {
    routePath: '/licensing',
    breadcrumbLabel: 'Suite Licensing & Governance',
    seoTitle: 'Suite & Product Licensing Roadmap | RaggieSoft Studio',
    seoDescription:
      'Licensing across RaggieSoft Studio: Common Paper SLA v1.1 for 6 B2B tools, 100% free MIT Publishing & Audio Studio, MPL-2.0 utilities, and REDIST.',
    ogImageAlt: 'RaggieSoft Studio Ecosystem Licensing — Common Paper SLA v1.1, MIT Creator Tools, and MPL-2.0 Utilities.',
    faqItems,
    sidebar: {
      sectionLinks: [
        { id: 'preview-grant', label: 'Phase 1: Open Preview Grant', icon: 'ph-duotone ph-check-circle' },
        { id: 'v1-editions', label: 'Phase 2: 3-Tier Suite & Tool SKUs', icon: 'ph-duotone ph-scales' },
        { id: 'creator-mit', label: 'MIT, MPL-2.0, REDIST & CC BY 4.0', icon: 'ph-duotone ph-certificate' },
        { id: 'faq', label: 'Procurement & Legal FAQ', icon: 'ph-duotone ph-question' }
      ]
    },
    bodyHtml: `${heroHtml}<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">${innerContent}</div>`
  };
}
