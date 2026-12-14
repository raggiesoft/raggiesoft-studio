/**
 * ============================================================================
 * FILE: src/pages/about-and-platform.ts
 * ROUTES:
 *   - `/platform` : Shared RaggieSoft Studio Ecosystem Engineering Architecture
 *   - `/about`    : About RaggieSoft Studio, Principal Architect & Ecosystem Map
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   How do `/platform` and `/about` complement `/products`?
 *     1. `/products` shows *what* the 10 RaggieSoft Studio tools are; `/platform`
 *        explains *how* all 10 tools work together as one integrated engineering
 *        ecosystem:
 *          - Shared Zero-`.NET` Static `/MT` Win32 C++20 compilation (`x64` & `ARM64`).
 *          - Shared 3-Mode Convertible UI Shell (`Workstation Classic`,
 *            `Fluent Compact Ctrl+P`, and `Tabbed Ribbon`).
 *          - Shared `RaggieScript` (`.rssc`) engine & 2D Visual Canvas SDK.
 *          - Cross-Suite Federated Offline `F1` Help (`RaggieSoftHelp.exe`),
 *            Clean-Room Standard-Only Importers (`RSG001`), and Single-Entry
 *            Windows *Installed apps* Suite Governance.
 *     2. `/about` introduces Principal Systems & Accessibility Architect
 *        **Michael P. Ragsdale** (Norfolk, Virginia, USA — `michaelpragsdale.com`)
 *        and maps how RaggieSoft's three distinct web domains
 *        (`raggiesoftstudio.com`, `raggiesoft.dev`, and `raggiesoft.com`) stay
 *        cleanly separated while dogfooding our Studio compilers in production.
 * ============================================================================
 */

import releaseData from '../data/release.json' with { type: 'json' };
import { getAllStudioProducts } from '../data/studio-catalog.js';
import { escapeHtml, type PageLayoutOptions } from '../layouts/BaseLayout.js';

/**
 * Builds `/platform` — explaining the shared systems architecture, UI shell,
 * scripting engine, and compliance model uniting all 10 RaggieSoft Studio tools.
 */
export function buildPlatformPage(): PageLayoutOptions {
  const s = releaseData.suite;
  const allProducts = getAllStudioProducts();

  // Compact cross-pillar ecosystem directory cards linking to each of the 10 tools.
  const ecosystemPillarCards = releaseData.pillars
    .map((pillar) => {
      const tools = allProducts.filter((p) => p.pillarId === pillar.id);
      const linksHtml = tools
        .map(
          (t) => `
            <li class="flex items-center justify-between gap-2 py-2 border-t border-slate-200 dark:border-slate-800">
              <a href="${escapeHtml(t.route)}" class="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white hover:text-blue-700 dark:hover:text-sky-400">
                <i class="${escapeHtml(t.icon)} text-base text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
                <span>${escapeHtml(t.shortName)}</span>
              </a>
              <span class="text-[11px] font-mono text-slate-500 dark:text-slate-400">${escapeHtml(t.cliBinary)}</span>
            </li>`
        )
        .join('\n');

      return `
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between shadow-xs">
          <div>
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">${escapeHtml(pillar.number)}</span>
            <h3 class="mt-1 text-lg font-bold text-slate-950 dark:text-white">${escapeHtml(pillar.title)}</h3>
            <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-4">${escapeHtml(pillar.executiveOutcome)}</p>
          </div>
          <ul>
            ${linksHtml}
          </ul>
        </article>`;
    })
    .join('\n');

  const creatorTools = allProducts.filter((p) => p.categoryKind === 'creator-mit');
  const creatorLinksHtml = creatorTools
    .map(
      (t) => `
        <li class="flex items-center justify-between gap-2 py-2 border-t border-slate-200 dark:border-slate-800">
          <a href="${escapeHtml(t.route)}" class="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white hover:text-blue-700 dark:hover:text-sky-400">
            <i class="${escapeHtml(t.icon)} text-base text-emerald-700 dark:text-emerald-400" aria-hidden="true"></i>
            <span>${escapeHtml(t.shortName)}</span>
          </a>
          <span class="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">${escapeHtml(t.cliBinary)} (Free MIT)</span>
        </li>`
    )
    .join('\n');

  const topHero = `
    <section id="overview" class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-8">
          <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
            <i class="ph-duotone ph-stack text-sm" aria-hidden="true"></i>
            <span>Unified Ecosystem Engineering Charter</span>
          </span>
          <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
            How the 8-Product RaggieSoft Studio Platform Works as One Suite
          </h1>
          <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Rather than bolted-together acquisitions with conflicting UI paradigms and separate cloud logins, all eight <strong>RaggieSoft Studio</strong> workstations share one deterministic native C++20 architecture, one convertible UI shell, one scripting language, and one cross-suite compliance framework.
          </p>
        </div>
        <div class="lg:col-span-4 flex justify-center lg:justify-end">
          <img src="${escapeHtml(s.suiteBoxArtUrl)}" alt="3D Collector's Box Art for the 8-product RaggieSoft Studio Suite" width="160" height="200" class="max-h-48 w-auto object-contain drop-shadow-md" />
        </div>
      </div>
    </section>`;

  const innerContent = `
    <section id="shared-engine" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs" aria-labelledby="engine-heading">
      <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">01 &bull; Systems Foundation</span>
      <h2 id="engine-heading" class="mt-1.5 text-2xl font-bold text-slate-950 dark:text-white">
        Static /MT Win32 C++20, Dual Silicon &amp; Clean-Room Standards
      </h2>
      <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <h3 class="text-base font-bold text-slate-950 dark:text-white">Zero Runtime Prerequisite Chains</h3>
          <p class="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            The RaggieSoft Studio fleet standardizes on zero-<code class="font-mono">.NET</code>, zero-<code class="font-mono">VCRUNTIME</code> static <code class="font-mono">/MT</code> Win32 C++20 across native Windows 11 <code class="font-mono">x64</code> and <code class="font-mono">ARM64</code>—keeping workstation startups instant and enterprise SBOM reviews clean.
          </p>
        </div>
        <div class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <h3 class="text-base font-bold text-slate-950 dark:text-white">Clean-Room Open &amp; ISO Importers Only (RSG001)</h3>
          <p class="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Studio tools import strictly documented OS, ISO, and open-source formats (<code class="font-mono">.msi</code>/<code class="font-mono">.msm</code>, <code class="font-mono">.slnx</code>/<code class="font-mono">.vcxproj</code>/<code class="font-mono">.vbp</code>, <code class="font-mono">.chm</code>/<code class="font-mono">.hlp</code>, <code class="font-mono">.pptx</code>/<code class="font-mono">.docx</code>/<code class="font-mono">.epub</code>, <code class="font-mono">.xlf</code>/<code class="font-mono">.resx</code>, <code class="font-mono">.md</code>) while rejecting opaque third-party vendor lock-in blobs.
          </p>
        </div>
      </div>
    </section>

    <section id="ui-and-canvas" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs" aria-labelledby="shell-heading">
      <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">02 &bull; Shared Workstation UX</span>
      <h2 id="shell-heading" class="mt-1.5 text-2xl font-bold text-slate-950 dark:text-white">
        Convertible 3-Mode UI Shell, Shared 2D Canvas &amp; RaggieScript
      </h2>
      <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5 text-xs sm:text-sm">
        <article class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <h3 class="font-bold text-slate-950 dark:text-white">3 Live-Switchable UI Modes</h3>
          <p class="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">
            Switch live without restarting between <strong>Workstation Classic</strong> (native OS <code class="font-mono">HMENU</code> + vector toolbar), <strong>Fluent Compact</strong> (<code class="font-mono">Ctrl+P</code> command search), and <strong>Tabbed Ribbon</strong>—synced per-tool or suite-wide.
          </p>
        </article>
        <article class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <h3 class="font-bold text-slate-950 dark:text-white">Shared 2D Visual Canvas</h3>
          <p class="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">
            <strong>Delivery</strong>, <strong>Document</strong>, and <strong>Publishing Studio</strong> share one header-only C++20 WYSIWYG canvas with 8-grip snap guides, tab-order badges, and keyboard-only arrow nudging.
          </p>
        </article>
        <article class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <h3 class="font-bold text-slate-950 dark:text-white">Sandboxed RaggieScript (.rssc)</h3>
          <p class="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">
            One gradual type-checked language compiles to <code class="font-mono">RSWBC2</code> bytecode or zero-<code class="font-mono">eval()</code> ES2022 across domain sandboxes (<code class="font-mono">use delivery;</code>, <code class="font-mono">use help;</code>, <code class="font-mono">use training;</code>, <code class="font-mono">use crossroads;</code>).
          </p>
        </article>
      </div>
    </section>

    <section id="suite-governance" class="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs" aria-labelledby="gov-heading">
      <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">03 &bull; Workstation Deployment &amp; Help</span>
      <h2 id="gov-heading" class="mt-1.5 text-2xl font-bold text-slate-950 dark:text-white">
        Single-Entry Suite Servicing &amp; Federated Offline F1 Manuals
      </h2>
      <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <h3 class="text-base font-bold text-slate-950 dark:text-white">Clean Windows Installed-Apps Governance</h3>
          <p class="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Install any Studio product standalone, or deploy multiple workloads via the <strong>RaggieSoft Studio Suite</strong> chainer (<code class="font-mono">RS_SUITE_MANAGED=1</code>) to register one clean <strong>Modify / Repair / Uninstall</strong> entry in Windows <em>Installed apps</em> with monotonic dual-bar progress.
          </p>
        </div>
        <div class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <h3 class="text-base font-bold text-slate-950 dark:text-white">Cross-Suite Federated Offline F1 Search</h3>
          <p class="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Every Studio product registers its offline manual under <code class="font-mono">HKLM\\Software\\RaggieSoft\\HelpModules</code> so pressing <code class="font-mono">F1</code> opens <code class="font-mono">RaggieSoftHelp.exe</code> in under 5ms with instant search across every installed Studio tool.
          </p>
        </div>
      </div>
    </section>

    <section id="ecosystem-map" class="scroll-mt-24" aria-labelledby="map-heading">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <span class="text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">04 &bull; Product Lineup</span>
          <h2 id="map-heading" class="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
            The 8 Workstations Built on This Platform
          </h2>
        </div>
        <a href="/products" class="text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
          Open Full 8-Product Comparison Matrix &rarr;
        </a>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${ecosystemPillarCards}
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between shadow-xs">
          <div>
            <span class="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Creator Ecosystem</span>
            <h3 class="mt-1 text-lg font-bold text-slate-950 dark:text-white">Free MIT Digital Publishing &amp; Audio</h3>
            <p class="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
              100% free open-ecosystem workstations for accessible books, interactive branching narratives, and human-verified WebVTT audio packages.
            </p>
          </div>
          <ul>
            ${creatorLinksHtml}
          </ul>
        </article>
      </div>
    </section>
  `;

  return {
    routePath: '/platform',
    breadcrumbLabel: 'Suite Architecture',
    seoTitle: 'Shared Suite Architecture & C++20 Engine | RaggieSoft Studio',
    seoDescription:
      'Discover the shared static Win32 C++20 engine, 3-mode Switchable UI Shell, RaggieScript language, and VPAT 2.5 pipeline uniting all 8 Studio products.',
    ogImageUrl: s.suiteOgImageUrl,
    ogImageAlt: 'RaggieSoft Studio 8-Product Shared Enterprise Systems and Accessibility Architecture.',
    includePlatformCatalogJsonLd: true,
    sidebar: {
      sectionLinks: [
        { id: 'overview', label: 'Architecture Overview', icon: 'ph-duotone ph-stack' },
        { id: 'shared-engine', label: '01: C++20 & Clean-Room', icon: 'ph-duotone ph-cpu' },
        { id: 'ui-and-canvas', label: '02: UI Shell & RaggieScript', icon: 'ph-duotone ph-app-window' },
        { id: 'suite-governance', label: '03: Suite & Offline F1 Help', icon: 'ph-duotone ph-lifebuoy' },
        { id: 'ecosystem-map', label: '04: All 8 Workstations', icon: 'ph-duotone ph-squares-four' }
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
  const s = releaseData.suite;

  const topHero = `
    <section id="overview" class="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-blue-700 dark:text-sky-400">
          <i class="ph-duotone ph-buildings text-sm" aria-hidden="true"></i>
          <span>About RaggieSoft Studio &bull; Norfolk, Virginia, USA</span>
        </span>
        <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
          Deterministic Systems Engineering &amp; Compile-Time Accessibility&mdash;Built as One Ecosystem
        </h1>
        <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          <strong>RaggieSoft Studio</strong> is an independent enterprise software engineering brand founded and architected in Norfolk, Virginia by <strong><a href="https://michaelpragsdale.com" class="underline hover:text-blue-700 dark:hover:text-sky-400">Michael P. Ragsdale</a></strong>&mdash;dedicated to replacing fragmented, telemetry-heavy legacy desktop and compliance tools with a unified eight-product Windows toolchain.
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
        Uniting Release Engineering, Documentation, Training, and Section 508 / WCAG 2.2 AA Compliance
      </h2>
      <p class="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
        Across higher education, public-sector agencies, and regulated enterprises, software delivery and digital accessibility are almost always treated as disconnected silos. Teams compile installers, PDF manuals, help files, localization bundles, and SCORM training decks using incompatible legacy point tools; weeks later, procurement stalls because wizards block screen readers, PDF tag trees are missing, captions exceed reading-speed limits, or no VPAT 2.5 report exists.
      </p>
      <p class="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
        RaggieSoft Studio solves that entire lifecycle as one integrated family: every project manifest is human-readable, Git-diffable plain text; every workstation targets native Windows 11 <code class="font-mono text-xs">x64</code> and <code class="font-mono text-xs">ARM64</code> with zero outbound network telemetry; and passing <code class="font-mono text-xs">--emit-vpat</code> generates an audit-ready HTML5 ITI VPAT 2.5 report alongside your deliverable.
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
        Vendor Risk Management (VRM) and enterprise legal teams deserve straightforward answers about software provenance and entity structure. RaggieSoft Studio is an unincorporated personal software engineering brand of individual U.S. citizen and software architect <strong>Michael P. Ragsdale</strong> (Norfolk, Virginia)&mdash;bringing hands-on public-university WCAG 2.1/2.2 AA &amp; Revised Section 508 accessibility experience at Old Dominion University (ODU Online) directly into systems-level compiler design.
      </p>
      <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <div class="font-bold text-slate-950 dark:text-white flex items-center gap-1.5">
            <i class="ph-duotone ph-certificate text-blue-700 dark:text-sky-400 text-base" aria-hidden="true"></i>
            <span>Cryptographic Signing &amp; Legal Clarity</span>
          </div>
          <p class="mt-1.5 text-slate-600 dark:text-slate-400 leading-relaxed">
            100% of public Windows releases are signed via Microsoft Azure Artifact Signing. Commercial B2B tools are governed by the <strong>Common Paper Software License Agreement v1.1</strong> (Virginia law; W-9 ready), alongside MIT creator IDEs and MPL-2.0 utilities.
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
              <i class="ph-duotone ph-squares-four text-base" aria-hidden="true"></i>
              <span>raggiesoftstudio.com</span>
            </div>
            <h3 class="mt-2 text-base font-bold text-slate-950 dark:text-white">RaggieSoft Studio (This Site)</h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Dedicated portal for the 8-product RaggieSoft Studio ecosystem, signed evaluation binaries, VPAT 2.5 reports, SHA-256 ledgers, and licensing governance.
            </p>
          </div>
          <a href="/products" class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline">
            <span>Explore All 8 Products</span>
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
              Developer hub for our MIT-licensed <strong>RaggieScript</strong> (<code class="font-mono">.rssc</code>) language, <strong>Fin#</strong> linear-type accounting compiler lab, Switchable UI Shell, and Help Studio reference portals.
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
              Our consumer desktop apps (<em>Book Reader</em>, <em>The Listening Room</em>, <em>Launcher</em>, <em>StoreTrainer</em>) and digital editions&mdash;dogfooding RaggieSoft Studio compilers in real-world releases!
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
          Questions on piloting shipped RaggieSoft Studio previews, upcoming Studio workstation milestones, security/VRM questionnaires, or planned v1.0 GA suite licensing? Reach out directly to the architect.
        </p>
        <p class="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          Please note: All direct engineering, licensing, and technical support email correspondence is offered in English (US / <code class="font-mono">en-US</code>) only.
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
      'Meet Michael P. Ragsdale (Norfolk, VA), Architect of the 8-product RaggieSoft Studio ecosystem, and explore our 3-domain software architecture.',
    ogImageUrl: s.suiteOgImageUrl,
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
