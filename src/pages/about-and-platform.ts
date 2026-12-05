/**
 * ============================================================================
 * FILE: src/pages/about-and-platform.ts
 * ROUTES:
 *   - `/platform` : Dedicated 8-Tool Enterprise Platform & 2-Tool Creator Hub
 *   - `/about`    : About RaggieSoft Studio, Principal Architect & Ecosystem Map
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   Why did we promote `/platform` and `/about` to dedicated first-class pages?
 *     1. Canonical URLs Beat Homepage `#anchors`:
 *        Giving `/platform` its own URL (`https://raggiesoftstudio.com/platform`)
 *        lets engineering managers bookmark and share the 3-Pillar 8-Tool
 *        roadmap directly, gives search engines a dedicated `<title>`, OpenGraph
 *        card, and `ItemList` JSON-LD graph, and prevents top-nav clicks from
 *        bouncing users back to the middle of the homepage.
 *     2. Transparency for Procurement & InfoSec (`/about`):
 *        Enterprise Vendor Risk Management (VRM) teams and CTOs always ask who
 *        builds and stands behind an independent software platform. `/about`
 *        introduces Principal Systems & Accessibility Architect **Michael P.
 *        Ragsdale** (Norfolk, Virginia, USA — `michaelpragsdale.com`) and maps
 *        how RaggieSoft's three distinct web domains (`raggiesoftstudio.com`,
 *        `raggiesoft.dev`, and `raggiesoft.com`) stay cleanly separated while
 *        dogfooding every Studio compiler in production.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import { escapeHtml, type PageLayoutOptions } from '../layouts/BaseLayout.js';

/**
 * Builds `/platform` — the dedicated 3-Pillar 8-Tool Enterprise Platform &
 * 2-Tool Free MIT Creator Ecosystem overview page with a sticky sidebar.
 */
export function buildPlatformPage(): PageLayoutOptions {
  const f = releaseData.flagship;

  const pillarsHtml = releaseData.pillars
    .map((pillar) => {
      const secId = `pillar-${pillar.id}`;
      const toolsHtml = pillar.tools
        .map((tool) => {
          const isShipping = tool.hasPublicDownload;
          const badge = isShipping
            ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-700/25">
                 <i class="ph-fill ph-check-circle text-emerald-600 dark:text-emerald-400" aria-hidden="true"></i>
                 <span>Available Now (${escapeHtml(f.stage)})</span>
               </span>`
            : `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300/80 dark:border-slate-700">
                 <i class="ph-duotone ph-wrench" aria-hidden="true"></i>
                 <span>In Active Development</span>
               </span>`;

          const ctaRow = isShipping
            ? `<div class="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
                 <a href="/download" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors">
                   <i class="ph-bold ph-download-simple" aria-hidden="true"></i>
                   <span>Download Open Preview</span>
                 </a>
                 <a href="/installer-studio" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                   <span>Product Hub</span>
                   <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
                 </a>
               </div>`
            : `<div class="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                 <span class="text-xs font-mono text-slate-500 dark:text-slate-400">${escapeHtml(tool.cliBinary)} &bull; ${escapeHtml(tool.manifestExt)}</span>
                 <a href="${escapeHtml(tool.route)}" class="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
                   <span>Roadmap &amp; Specs</span>
                   <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
                 </a>
               </div>`;

          return `
            <article class="rounded-2xl border ${isShipping ? 'border-blue-600/50 dark:border-sky-500/50 ring-1 ring-blue-600/20 dark:ring-sky-500/20' : 'border-slate-200 dark:border-slate-800'} bg-white dark:bg-slate-900 p-6 flex flex-col justify-between shadow-xs">
              <div>
                <div class="flex items-start justify-between gap-3 mb-4">
                  <img src="${escapeHtml(tool.boxArtUrl)}" alt="3D software box art for ${escapeHtml(tool.name)}" width="64" height="80" loading="lazy" class="w-16 h-20 object-contain shrink-0" />
                  <div class="text-right">${badge}</div>
                </div>
                <h3 class="text-lg font-bold text-slate-950 dark:text-white">
                  <a href="${escapeHtml(tool.route)}" class="hover:text-blue-700 dark:hover:text-sky-400">${escapeHtml(tool.name)}</a>
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${escapeHtml(tool.executiveSummary)}</p>
              </div>
              ${ctaRow}
            </article>`;
        })
        .join('\n');

      return `
        <section id="${escapeHtml(secId)}" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40 p-6 sm:p-8" aria-labelledby="${escapeHtml(secId)}-heading">
          <div class="max-w-3xl mb-6">
            <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
              <i class="ph-duotone ph-layers" aria-hidden="true"></i>
              <span>${escapeHtml(pillar.number)}</span>
            </span>
            <h2 id="${escapeHtml(secId)}-heading" class="mt-1 text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">${escapeHtml(pillar.title)}</h2>
            <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">${escapeHtml(pillar.executiveOutcome)}</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${toolsHtml}
          </div>
        </section>`;
    })
    .join('\n');

  const creatorHtml = releaseData.creatorReservedProducts
    .map(
      (tool) => `
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between shadow-xs">
          <div>
            <div class="flex items-start justify-between gap-3 mb-4">
              <img src="${escapeHtml(tool.boxArtUrl)}" alt="3D software box art for ${escapeHtml(tool.name)}" width="64" height="80" loading="lazy" class="w-16 h-20 object-contain shrink-0" />
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300/80 dark:border-slate-700">
                <i class="ph-duotone ph-code" aria-hidden="true"></i>
                <span>100% Free MIT Roadmap</span>
              </span>
            </div>
            <h3 class="text-lg font-bold text-slate-950 dark:text-white">
              <a href="${escapeHtml(tool.route)}" class="hover:text-blue-700 dark:hover:text-sky-400">${escapeHtml(tool.name)}</a>
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${escapeHtml(tool.executiveSummary)}</p>
          </div>
          <div class="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
            <span class="text-xs font-mono text-slate-500 dark:text-slate-400">${escapeHtml(tool.cliBinary)} &bull; ${escapeHtml(tool.manifestExt)}</span>
            <a href="${escapeHtml(tool.route)}" class="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
              <span>Creator Specs</span>
              <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </article>`
    )
    .join('\n');

  const topHero = `
    <section id="overview" class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-8">
          <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
            <i class="ph-duotone ph-squares-four text-sm" aria-hidden="true"></i>
            <span>Unified Enterprise Software Delivery &amp; Accessibility Suite</span>
          </span>
          <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
            The RaggieSoft Studio 8-Tool Enterprise Platform &amp; Roadmap
          </h1>
          <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Start with our shipped flagship <strong>${escapeHtml(f.name)} (${escapeHtml(f.stage)})</strong> today—and consolidate PDF/UA document accessibility, source-level WCAG 2.2 AA scanning, SCORM/xAPI compliance training, offline F1 help, and UI localization onto one zero-telemetry static <code class="font-mono text-sm">C++20</code> architecture over time.
          </p>
        </div>
        <div class="lg:col-span-4 flex justify-center lg:justify-end">
          <img src="${escapeHtml(f.suiteBoxArtUrl)}" alt="3D Collector's Box Art for the 8-tool RaggieSoft Studio Enterprise Suite" width="160" height="200" class="max-h-48 w-auto object-contain drop-shadow-md" />
        </div>
      </div>
    </section>`;

  const innerContent = `
    ${pillarsHtml}

    <section id="creator-tools" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-6 sm:p-8" aria-labelledby="creator-tools-heading">
      <div class="max-w-3xl mb-6">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          <i class="ph-duotone ph-book-open-text" aria-hidden="true"></i>
          <span>Companion Free Open-Source Creator IDEs (MIT License)</span>
        </span>
        <h2 id="creator-tools-heading" class="mt-1 text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
          Free Digital Publishing &amp; Synchronized Audio Toolchains
        </h2>
        <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Alongside the 8 commercial B2B Studio products, RaggieSoft maintains two 100% free MIT-licensed creator workstations for digital publishing and accessible WebVTT audio mastering.
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${creatorHtml}
      </div>
    </section>
  `;

  return {
    routePath: '/platform',
    breadcrumbLabel: '8-Tool Platform Roadmap',
    seoTitle: '8-Tool Enterprise Platform Roadmap | RaggieSoft Studio',
    seoDescription:
      'Explore the RaggieSoft Studio 8-tool enterprise software packaging, WCAG 2.2 AA compliance, PDF/UA-1, SCORM training, and offline F1 documentation suite.',
    ogImageUrl: f.suiteOgImageUrl,
    ogImageAlt: 'RaggieSoft Studio 8-Tool Enterprise Software Packaging and Accessibility Platform.',
    includePlatformCatalogJsonLd: true,
    sidebar: {
      sectionLinks: [
        { id: 'overview', label: 'Platform Overview', icon: 'ph-duotone ph-squares-four' },
        { id: 'pillar-delivery', label: 'Pillar 01: Packaging & Delivery', icon: 'ph-duotone ph-package' },
        { id: 'pillar-compliance', label: 'Pillar 02: WCAG & PDF/UA', icon: 'ph-duotone ph-shield-check' },
        { id: 'pillar-enablement', label: 'Pillar 03: Training, Help & L10n', icon: 'ph-duotone ph-graduation-cap' },
        { id: 'creator-tools', label: 'Free MIT Creator IDEs', icon: 'ph-duotone ph-book-open-text' }
      ]
    },
    bodyHtml: `${topHero}<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">${innerContent}</div>`
  };
}

/**
 * Builds `/about` — introducing RaggieSoft Studio, Principal Architect Michael P.
 * Ragsdale (`michaelpragsdale.com`), our clean 3-domain ecosystem architecture
 * (`raggiesoftstudio.com`, `raggiesoft.dev`, `raggiesoft.com`), and production dogfooding.
 */
export function buildAboutPage(): PageLayoutOptions {
  const f = releaseData.flagship;

  const topHero = `
    <section id="overview" class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
          <i class="ph-duotone ph-buildings text-sm" aria-hidden="true"></i>
          <span>About RaggieSoft Studio &bull; Norfolk, Virginia, USA</span>
        </span>
        <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
          Deterministic Systems Engineering &amp; Compile-Time Accessibility&mdash;Built with Direct Accountability
        </h1>
        <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          <strong>RaggieSoft Studio</strong> is an independent enterprise software engineering brand founded and architected in Norfolk, Virginia by <strong><a href="https://michaelpragsdale.com" class="underline hover:text-blue-700 dark:hover:text-sky-400">Michael P. Ragsdale</a></strong>&mdash;dedicated to replacing bloated, telemetry-heavy legacy build tools with fast, air-gap-ready native Windows toolchains that verify accessibility compliance at compile time.
        </p>
      </div>
    </section>`;

  const innerContent = `
    <section id="mission" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs" aria-labelledby="mission-heading">
      <div class="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
        <i class="ph-duotone ph-compass text-base" aria-hidden="true"></i>
        <span>01 &bull; Why RaggieSoft Studio Exists</span>
      </div>
      <h2 id="mission-heading" class="mt-2 text-2xl font-bold text-slate-950 dark:text-white">
        Closing the Gap Between Release Engineering and Section 508 / WCAG 2.2 AA Compliance
      </h2>
      <p class="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
        Across higher education, public-sector agencies, and regulated enterprises, software delivery and digital accessibility are almost always treated as disconnected silos. Engineers compile installers, documentation, and training decks using twenty-year-old binary tools; weeks later, procurement stalls because screen readers cannot traverse the setup wizard, High-Contrast themes clip text, or no VPAT 2.5 conformance report exists.
      </p>
      <p class="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
        RaggieSoft Studio solves both problems in the compiler itself: every project manifest is human-readable, Git-diffable plain text; every runtime binary compiles natively with <code class="font-mono text-xs">cl.exe /MT</code> C++20 across <code class="font-mono text-xs">x64</code> and <code class="font-mono text-xs">ARM64</code> with zero external runtime prerequisites and zero outbound network telemetry; and passing <code class="font-mono text-xs">--emit-vpat</code> generates an audit-ready HTML5 ITI VPAT 2.5 report alongside your signed deliverable.
      </p>
    </section>

    <section id="architect" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs" aria-labelledby="architect-heading">
      <div class="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
        <i class="ph-duotone ph-user-focus text-base" aria-hidden="true"></i>
        <span>02 &bull; Principal Architect &amp; Provenance</span>
      </div>
      <h2 id="architect-heading" class="mt-2 text-2xl font-bold text-slate-950 dark:text-white">
        Engineered in Norfolk, Virginia by Michael P. Ragsdale
      </h2>
      <p class="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
        Vendor Risk Management (VRM) and enterprise legal teams deserve straightforward answers about software provenance and entity structure. RaggieSoft Studio is an unincorporated personal software engineering brand of individual U.S. citizen and software architect <strong>Michael P. Ragsdale</strong> (Norfolk, Virginia)&mdash;bringing hands-on public-university WCAG 2.1/2.2 AA &amp; Revised Section 508 web accessibility experience at Old Dominion University (ODU Online) directly into systems-level compiler design.
      </p>
      <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <div class="font-bold text-slate-950 dark:text-white flex items-center gap-1.5">
            <i class="ph-duotone ph-certificate text-blue-700 dark:text-sky-400 text-base" aria-hidden="true"></i>
            <span>Cryptographic Signing &amp; Legal Clarity</span>
          </div>
          <p class="mt-1.5 text-slate-600 dark:text-slate-400 leading-relaxed">
            100% of public Windows releases are signed via Microsoft Azure Artifact Signing and governed by the industry-standard <strong>Common Paper Software License Agreement v1.1</strong> (Virginia law; W-9 ready for enterprise procurement).
          </p>
        </div>
        <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <div class="font-bold text-slate-950 dark:text-white flex items-center gap-1.5">
            <i class="ph-duotone ph-briefcase text-emerald-700 dark:text-emerald-400 text-base" aria-hidden="true"></i>
            <span>Inspect Full Engineering Dossier</span>
          </div>
          <p class="mt-1.5 text-slate-600 dark:text-slate-400 leading-relaxed">
            Review Michael&rsquo;s complete architectural case studies, Section 508 background, and resume at <a href="https://michaelpragsdale.com" class="underline font-semibold text-blue-700 dark:text-sky-400">michaelpragsdale.com</a>.
          </p>
        </div>
      </div>
    </section>

    <section id="ecosystem" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/50 p-6 sm:p-8" aria-labelledby="ecosystem-heading">
      <div class="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
        <i class="ph-duotone ph-globe-hemisphere-west text-base" aria-hidden="true"></i>
        <span>03 &bull; How the RaggieSoft Ecosystem Is Organized</span>
      </div>
      <h2 id="ecosystem-heading" class="mt-2 text-2xl font-bold text-slate-950 dark:text-white">
        Three Dedicated Domains&mdash;Production Dogfooding Every Week
      </h2>
      <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
        Rather than mixing enterprise procurement documentation, open-source compiler research, and consumer applications on one site, RaggieSoft separates each audience onto its own dedicated domain while dogfooding our Studio toolchains across all of them:
      </p>

      <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        <article class="rounded-xl border-2 border-blue-700/40 dark:border-sky-500/40 bg-white dark:bg-slate-950 p-5 flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-2 text-xs font-mono font-bold text-blue-700 dark:text-sky-400">
              <i class="ph-duotone ph-package text-base" aria-hidden="true"></i>
              <span>raggiesoftstudio.com</span>
            </div>
            <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">RaggieSoft Studio (This Site)</h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Dedicated B2B enterprise portal for the 8-tool Studio suite, signed evaluation binaries, VPAT 2.5 reports, SHA-256 ledgers, and Common Paper SLA v1.1 licensing.
            </p>
          </div>
          <a href="/platform" class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
            <span>Explore 8-Tool Platform</span>
            <i class="ph-bold ph-arrow-right" aria-hidden="true"></i>
          </a>
        </article>

        <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-2 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
              <i class="ph-duotone ph-terminal-window text-base" aria-hidden="true"></i>
              <span>raggiesoft.dev</span>
            </div>
            <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">Open-Source Compilers &amp; Labs</h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Developer hub for our MIT-licensed <strong>RaggieScript</strong> (<code class="font-mono">.rssc</code>) language, <strong>Fin#</strong> linear-type accounting compiler lab, Switchable UI Shell, and public GitHub repositories.
            </p>
          </div>
          <a href="https://raggiesoft.dev" class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
            <span>Visit raggiesoft.dev</span>
            <i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i>
          </a>
        </article>

        <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
              <i class="ph-duotone ph-house-line text-base" aria-hidden="true"></i>
              <span>raggiesoft.com</span>
            </div>
            <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">RaggieSoft Home &amp; Media</h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Our consumer desktop apps (<em>Book Reader</em>, <em>The Listening Room</em>, <em>Launcher</em>, <em>StoreTrainer</em>) and creative works&mdash;packaged, updated, and stress-tested with <strong>RaggieSoft Installer Studio</strong>!
            </p>
          </div>
          <a href="https://raggiesoft.com" class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
            <span>Visit raggiesoft.com</span>
            <i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i>
          </a>
        </article>
      </div>
    </section>

    <section id="contact" class="scroll-mt-24 rounded-2xl border border-blue-600/30 dark:border-sky-500/30 bg-blue-50/50 dark:bg-slate-900 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6" aria-labelledby="contact-heading">
      <div>
        <h2 id="contact-heading" class="text-xl font-bold text-slate-950 dark:text-white">Direct Engineering &amp; Procurement Contact</h2>
        <p class="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          Questions on piloting <strong>${escapeHtml(f.name)} (${escapeHtml(f.stage)})</strong>, security/VRM questionnaires, or planned v1.0 GA licensing? Reach out directly&mdash;your email goes straight to the architect who wrote the compiler.
        </p>
      </div>
      <div class="shrink-0 flex flex-wrap gap-3">
        <a
          href="mailto:${escapeHtml(releaseData.contacts.primary)}"
          class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-mono font-semibold bg-blue-700 hover:bg-blue-800 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors"
        >
          <i class="ph-bold ph-envelope-simple text-sm" aria-hidden="true"></i>
          <span>${escapeHtml(releaseData.contacts.primary)}</span>
        </a>
        <a
          href="https://michaelpragsdale.com"
          class="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <span>michaelpragsdale.com</span>
          <i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i>
        </a>
      </div>
    </section>
  `;

  return {
    routePath: '/about',
    breadcrumbLabel: 'About RaggieSoft Studio',
    isAboutPage: true,
    seoTitle: 'About RaggieSoft Studio & Architect | Michael P. Ragsdale',
    seoDescription:
      'Meet Michael P. Ragsdale (Norfolk, VA), Architect of RaggieSoft Studio, and explore how raggiesoftstudio.com, raggiesoft.dev, and raggiesoft.com connect.',
    ogImageUrl: f.suiteOgImageUrl,
    ogImageAlt: 'About RaggieSoft Studio — Founded and Architected by Michael P. Ragsdale in Norfolk, Virginia.',
    sidebar: {
      sectionLinks: [
        { id: 'overview', label: 'Overview', icon: 'ph-duotone ph-buildings' },
        { id: 'mission', label: 'Why RaggieSoft Studio Exists', icon: 'ph-duotone ph-compass' },
        { id: 'architect', label: 'Principal Architect (Norfolk, VA)', icon: 'ph-duotone ph-user-focus' },
        { id: 'ecosystem', label: '3-Domain Ecosystem Map', icon: 'ph-duotone ph-globe-hemisphere-west' },
        { id: 'contact', label: 'Direct Enterprise Contact', icon: 'ph-duotone ph-envelope-simple' }
      ]
    },
    bodyHtml: `${topHero}<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-12">${innerContent}</div>`
  };
}
