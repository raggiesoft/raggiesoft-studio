/**
 * ============================================================================
 * FILE: src/data/studio-catalog.ts
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   What is this file, and why does it exist?
 *     `raggiesoftstudio.com` treats **RaggieSoft Studio** as one unified
 *     8-product software family (`4 × 2` pillar grouping: 6 commercial
 *     enterprise B2B workstations across 3 operational pillars + 2 free MIT
 *     creator workstations) where every product sits on co-equal architectural
 *     footing.
 *
 *     What feeds into this module?
 *       - `src/data/release.json` holds live release facts: version numbers,
 *         whether a product currently offers public downloadable binaries
 *         (`hasPublicDownload: true | false`), CDN URLs, and SHA-256 digests.
 *       - This TypeScript catalog enriches every one of the 8 Studio products
 *         with equal engineering depth:
 *           1. Taglines, Phosphor icons, and pillar classification.
 *           2. Four concrete capability cards explaining what each IDE and
 *              headless CLI compiler builds and validates.
 *           3. Real command-line switches and plain-text project manifest
 *              snippets (`.rsdp`, `.rshp`, `.a11yproj`, `.rsdoc`, `.rstp`,
 *              `.rsloc`, `.rspub`, `.rsap`).
 *           4. Visual gallery items (screenshots, UI mockups, and 1:1 master
 *              product emblems) for interactive `<dialog>` inspection.
 *           5. Cross-suite interoperability workflows showing how sibling
 *              Studio tools feed into one another.
 *
 *     How does future launch promotion work?
 *       Whenever a Studio product graduates to a signed public release,
 *       flipping `"hasPublicDownload": true` and adding its artifact block
 *       under `"productReleases"` in `src/data/release.json` lights up its
 *       download buttons and SHA-256 tables automatically!
 * ============================================================================
 */

import releaseData from './release.json' with { type: 'json' };

/**
 * Represents a downloadable binary or conformance report inside a released
 * RaggieSoft Studio product's distribution table.
 */
export interface ProductReleaseArtifact {
  readonly role: string;
  readonly fileName: string;
  readonly arch: string;
  readonly size: string;
  readonly url: string;
  readonly sha256: string;
}

/**
 * Represents an inspectable visual capture (IDE screenshot, runtime preview,
 * UI mockup, or 1:1 master keyart emblem) rendered in a `<dialog>` lightbox.
 */
export interface ProductVisualCapture {
  readonly id: string;
  readonly title: string;
  readonly caption: string;
  readonly url: string;
  readonly alt: string;
}

/**
 * Represents a released Studio product's live version, download endpoints,
 * SHA-256 verification ledger, and VPAT 2.5 links from `release.json`.
 */
export interface ShippedProductReleaseInfo {
  readonly slug: string;
  readonly name: string;
  readonly tagline: string;
  readonly stage: string;
  readonly version: string;
  readonly numericVersion: string;
  readonly win32FileVersion: string;
  readonly releaseDate: string;
  readonly platforms: string;
  readonly signingAuthority: string;
  readonly boxArtUrl: string;
  readonly ogImageUrl: string;
  readonly checksumsTxtUrl: string;
  readonly vpatLocalPath: string;
  readonly vpatCdnUrl: string;
  readonly vpatSha256: string;
  readonly primaryDownload: {
    readonly label: string;
    readonly fileName: string;
    readonly size: string;
    readonly url: string;
    readonly sha256: string;
  };
  readonly offlineUniversalDownload: {
    readonly label: string;
    readonly fileName: string;
    readonly size: string;
    readonly url: string;
    readonly sha256: string;
  };
  readonly artifacts: readonly ProductReleaseArtifact[];
  readonly screenshots: readonly ProductVisualCapture[];
}

/**
 * Represents one of the four concrete engineering capability cards rendered
 * on every Studio product's dedicated `/<slug>-studio` page.
 */
export interface ProductCapabilityCard {
  readonly icon: string;
  readonly title: string;
  readonly description: string;
}

/**
 * Represents a machine-readable EBNF or JSON Schema file hosted under
 * `/schemas/v1/*` and linked from `/docs` and individual product pages.
 */
export interface PublishedSchemaSpec {
  readonly path: string;
  readonly format: 'EBNF Grammar' | 'JSON Schema';
  readonly productLabel: string;
  readonly summary: string;
}

/**
 * Represents how one Studio product connects with another sibling tool inside
 * the RaggieSoft Studio ecosystem.
 */
export interface EcosystemConnection {
  readonly targetSlug: string;
  readonly targetName: string;
  readonly targetRoute: string;
  readonly workflow: string;
}

/**
 * Complete, co-equal specification for any of the 8 RaggieSoft Studio products.
 */
export interface StudioProductProfile {
  readonly slug: string;
  readonly name: string;
  readonly shortName: string;
  readonly tagline: string;
  readonly icon: string;
  readonly route: string;
  readonly categoryKind: 'enterprise' | 'creator-mit';
  readonly pillarId: string;
  readonly pillarNumber: string;
  readonly pillarTitle: string;
  readonly status: string;
  readonly shortBadge: string;
  readonly hasPublicDownload: boolean;
  readonly licenseSummary: string;
  readonly licenseUrl: string;
  readonly ogImageUrl: string;
  readonly boxArtUrl: string;
  readonly keyartUrl: string;
  readonly previewImgUrl: string;
  readonly previewAlt: string;
  readonly ideBinary: string;
  readonly cliBinary: string;
  readonly runtimeBinaries: string;
  readonly manifestExt: string;
  readonly complianceOutput: string;
  readonly executiveSummary: string;
  readonly problemSolved: string;
  readonly capabilities: readonly ProductCapabilityCard[];
  readonly cliSampleCommand: string;
  readonly manifestFileName: string;
  readonly manifestSnippet: string;
  readonly schemaLinks: readonly string[];
  readonly visualGallery: readonly ProductVisualCapture[];
  readonly ecosystemConnections: readonly EcosystemConnection[];
  readonly releaseInfo?: ShippedProductReleaseInfo;
}

/**
 * Complete index of all 17 public `CC BY 4.0` grammar & JSON Schema files
 * published inside `public/schemas/v1/` across the RaggieSoft Studio suite
 * (including legacy `.rsip`/`.rsis`/`.rssp` compatibility grammars).
 */
export const PUBLISHED_STUDIO_SCHEMAS: readonly PublishedSchemaSpec[] = [
  {
    path: '/schemas/v1/rsw-manifest-core.ebnf',
    format: 'EBNF Grammar',
    productLabel: 'RaggieSoft Studio Suite Core',
    summary: 'Shared lossless comment-preserving INI/section manifest grammar across Studio compilers.'
  },
  {
    path: '/schemas/v1/raggiescript-v1.ebnf',
    format: 'EBNF Grammar',
    productLabel: 'RaggieScript (.rssc) Cross-Suite Engine',
    summary: 'Formal language grammar for type-checked RaggieScript v1 (.rssc) and domain sandboxes.'
  },
  {
    path: '/schemas/v1/cli-spec.schema.json',
    format: 'JSON Schema',
    productLabel: 'RaggieSoft Studio Headless CLIs',
    summary: 'Machine-readable CLI flag, exit-code, and subcommand introspection schema (--emit-ai-spec).'
  },
  {
    path: '/schemas/v1/cli-diagnostics.schema.json',
    format: 'JSON Schema',
    productLabel: 'RaggieSoft Studio Diagnostics',
    summary: 'Structured compiler warning/error output schema for --diagnostics=json CI/CD gates.'
  },
  {
    path: '/schemas/v1/agents.schema.json',
    format: 'JSON Schema',
    productLabel: 'Enterprise AI Coding Guardrails',
    summary: 'Autonomous agent tool capability & guardrail manifest schema for internal LLM gateways.'
  },
  {
    path: '/schemas/v1/rsdp.ebnf',
    format: 'EBNF Grammar',
    productLabel: 'Delivery Studio (.rsdp)',
    summary: 'Unified Windows MSI, Two-Stage Web Bootstrapper, Collector DVD Hub, Kiosk & App Shelf grammar.'
  },
  {
    path: '/schemas/v1/rsds.ebnf',
    format: 'EBNF Grammar',
    productLabel: 'Delivery Studio Suite (.rsds)',
    summary: 'Multi-project workload suite chainer, release feed, and coordinated build workspace grammar.'
  },
  {
    path: '/schemas/v1/release-manifest.schema.json',
    format: 'JSON Schema',
    productLabel: 'Delivery Studio Two-Stage Web Feed',
    summary: 'Online SHA-256 Stage 2 bundle & a-la-carte Collector asset feed consumed by RsWebStub.exe & SetupWizard.exe.'
  },
  {
    path: '/schemas/v1/disc-manifest.schema.json',
    format: 'JSON Schema',
    productLabel: 'Delivery Studio Offline Disc Hub',
    summary: 'Adjacent offline DVD/ISO/USB manifest switching SetupWizard.exe into zero-network Disc Hub mode.'
  },
  {
    path: '/schemas/v1/apps-manifest.schema.json',
    format: 'JSON Schema',
    productLabel: 'Delivery Studio Shelf & RsUpdate',
    summary: 'Static-CDN software release shelf and SHA-256 update feed schema.'
  },
  {
    path: '/schemas/v1/rsdoc.ebnf',
    format: 'EBNF Grammar',
    productLabel: 'Document Studio (.rsdoc)',
    summary: 'Deterministic ISO 14289-1 (PDF/UA-1) structural manual and accessible AcroForm grammar.'
  },
  {
    path: '/schemas/v1/rstp.ebnf',
    format: 'EBNF Grammar',
    productLabel: 'Training Studio (.rstp)',
    summary: 'Bandwidth-resilient SCORM 1.2, SCORM 2004, xAPI, and cmi5 courseware project grammar.'
  },
  {
    path: '/schemas/v1/rshp.ebnf',
    format: 'EBNF Grammar',
    productLabel: 'Help Studio (.rshp)',
    summary: 'Offline Windows F1 help project, TOC/index, Context-ID map, and reference portal grammar.'
  },
  {
    path: '/schemas/v1/rshm.schema.json',
    format: 'JSON Schema',
    productLabel: 'Help Studio Module (.rshm.json)',
    summary: 'Compiled cross-suite federated F1 help module manifest registered on Windows workstations.'
  },
  {
    path: '/schemas/v1/rspub.ebnf',
    format: 'EBNF Grammar',
    productLabel: 'Publishing Studio (.rspub)',
    summary: 'Accessible digital book, theme contrast palette, and signed reader add-on grammar.'
  },
  {
    path: '/schemas/v1/crossroads.schema.json',
    format: 'JSON Schema',
    productLabel: 'Publishing Studio (Story Crossroads)',
    summary: 'Directed branching-narrative state graph schema verified for zero orphan or dead-end nodes.'
  }
];

/**
 * Per-product deep engineering specifications keyed by canonical product `slug`.
 */
interface ProductDeepSpec {
  readonly tagline: string;
  readonly icon: string;
  readonly shortBadge: string;
  readonly runtimeBinaries: string;
  readonly complianceOutput: string;
  readonly problemSolved: string;
  readonly capabilities: readonly ProductCapabilityCard[];
  readonly cliSampleCommand: string;
  readonly manifestFileName: string;
  readonly manifestSnippet: string;
  readonly schemaLinks: readonly string[];
  readonly extraGallery?: readonly ProductVisualCapture[];
  readonly ecosystemConnections: readonly EcosystemConnection[];
}

const DEEP_SPECS_BY_SLUG: Readonly<Record<string, ProductDeepSpec>> = {
  'delivery-studio': {
    tagline: 'Install Without Limits — Unified Packaging, Web Bootstrappers, Launchpads & App Shelves',
    icon: 'ph-duotone ph-package',
    shortBadge: 'Open Technical Preview 1',
    runtimeBinaries: 'RsWebStub.exe (~380 KB Stage 1), SetupWizard.exe (Stage 2), RsscMsiCa.dll, RsPatch.exe, RsUpdate.exe',
    complianceOutput: 'HTML5 VPAT 2.5 (--with-vpat / --emit-vpat) + ICE & UIA Validation',
    problemSolved:
      'Consolidates separate legacy installer builders, DVD/ISO autorun launchpads, facility kiosks, and internal desktop update shelves into one plain-text C++20 toolchain—carrying forward our "Install Without Limits" (installwithoutlimits.com) installer philosophy by pairing a tiny .ico-only Stage 1 web bootstrapper with an air-gapped OfflineDistribution = embedded universal offline package and a unified Stage 2 Windows 11 & Wine/Whisky setup and hub runtime.',
    capabilities: [
      {
        icon: 'ph-duotone ph-rocket-launch',
        title: 'Two-Stage .ico-Only Web EXE + True Air-Gapped Offline Bundling',
        description:
          'Pairs a ~380 KB static /MT RsWebStub.exe (custom .ico + caption, Light/Dark/High-Contrast, bcrypt SHA-256) with a context-aware Stage 2 setup.exe, while OfflineDistribution = embedded bundles redistributables like the .NET 11 Desktop Runtime inside *-offline-setup.exe from one .rsdp manifest.'
      },
      {
        icon: 'ph-duotone ph-cpu',
        title: '"Install Without Limits" — Native x64 & ARM64 MSI, MSM, MST, MSP & Suites',
        description:
          'Our signature installer engine (installwithoutlimits.com) compiles relational Windows Installer databases, hierarchical Feature_Parent install-on-demand trees, RaggieScript MSI Type 1 custom actions (RsscMsiCa.dll), Merge Modules, GPO Transforms, binary-delta patches, and .rsds suites with 100% msiexec /qn compatibility.'
      },
      {
        icon: 'ph-duotone ph-translate',
        title: 'Multilingual .rslang Setups, DVD Hubs, Kiosks & Static-CDN Updaters',
        description:
          'Supports OS-detected multilingual setups ([Localization] + UTF-8 .rslang catalogs with live language pickers and --lang= app handoff), borderless Collector DVD Hubs, locked kiosks, static-CDN app shelves, and turnkey bundled white-label RsUpdate.exe clients.'
      },
      {
        icon: 'ph-duotone ph-wheelchair',
        title: '4-Preference Accessibility, Dual-Palette Themes & BYO Signing',
        description:
          'Honors WCAG 2.2 AA (>= 4.5:1, >= 44px), dual-palette Dark/Light world themes, Reduced Motion, High Contrast, SPI_GETSCREENREADER startup mute, themed in-canvas modals, and Cert Store / .PFX / Azure Artifact Signing.'
      }
    ],
    cliSampleCommand:
      'rsdeliver.exe app.rsdp --universal --with-vpat --emit-web-bootstrapper --emit-release-manifest',
    manifestFileName: 'app.rsdp',
    manifestSnippet: `[Package]
Name           = Contoso Field & Workstation Suite
Version        = 2.4.0
Manufacturer   = Contoso Corporation
UpgradeCode    = {8F4C2A10-9B3E-4D71-A211-524147474950}
Engine         = raggiescript-msi
Architecture   = $(ARCH)
SourceCache    = programdata

[WebBootstrapper]
Enabled        = true
IconFile       = assets\\ContosoSuite.ico

[Localization]
DefaultLocale        = en-US
AutoDetectOsLanguage = true
ShowLanguagePicker   = true
PassLanguageToApp    = true

[Prerequisite.DotNet11]
Preset               = DotNet11Desktop
Distribution         = download
OfflineDistribution  = embedded

[UI]
WizardLayout   = fluentmica
RespectOsTheme = true`,
    schemaLinks: [
      '/schemas/v1/rsdp.ebnf',
      '/schemas/v1/rsds.ebnf',
      '/schemas/v1/release-manifest.schema.json',
      '/schemas/v1/disc-manifest.schema.json',
      '/schemas/v1/apps-manifest.schema.json'
    ],
    extraGallery: [
      {
        id: 'delivery-ide-classic',
        title: 'Delivery Studio 12-View C++20 Workstation IDE',
        caption: '12-view tree-first Win32 C++20 IDE with 11 project templates across MSI setups, two-stage Collector editions, kiosks, and app shelves.',
        url: 'https://assets.raggiesoft.com/desktop-apps/windows/apps/delivery-studio/screenshots/v0100-ide-classic-ui.png',
        alt: 'RaggieSoft Delivery Studio running in Workstation Classic UI mode showing project features, signing, and vector toolbar.'
      },
      {
        id: 'delivery-ide-ribbon',
        title: 'Convertible Tabbed Ribbon & Fluent Compact Modes',
        caption: 'Switch live between Classic Menus, Fluent Compact (Ctrl+P), and Tabbed Ribbon without restarting.',
        url: 'https://assets.raggiesoft.com/desktop-apps/windows/apps/delivery-studio/screenshots/v0100-ide-ribbon-ui.png',
        alt: 'RaggieSoft Delivery Studio running in Tabbed Ribbon UI mode.'
      },
      {
        id: 'delivery-wizard-dark',
        title: 'WCAG 2.2 AA Runtime Setup & Launchpad (OS Dark & Light Sync)',
        caption: 'Stage 2 SetupWizard.exe adapts automatically to Windows 11 Dark Mode, Light Mode, Reduced Motion, and High-Contrast themes.',
        url: 'https://assets.raggiesoft.com/desktop-apps/windows/apps/delivery-studio/screenshots/setupwizard-setup-type.png',
        alt: 'Compiled RaggieSoft SetupWizard.exe displaying Express and Custom installation cards in high-contrast Windows 11 Dark Mode.'
      },
      {
        id: 'delivery-launchpad-fluent',
        title: 'Unified Suite Launchpad, DVD Hub & Kiosk Mode',
        caption: 'Compile Per-Monitor V2 DPI deployment launchpads, Collector Bonus Vaults, and locked facility kiosks from the same .rsdp toolchain.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/mockups/mockup-showcase-modern-fluent.png',
        alt: 'Preview of RaggieSoft Delivery Studio compiled FluentMica 16:9 launchpad on Windows 11.'
      }
    ],
    ecosystemConnections: [
      {
        targetSlug: 'help-studio',
        targetName: 'Help Studio',
        targetRoute: '/help-studio',
        workflow: 'Bundles compiled .rshm.json offline F1 help modules directly into workstation MSI installs and launchpad tiles.'
      },
      {
        targetSlug: 'localization-studio',
        targetName: 'Localization Studio',
        targetRoute: '/localization-studio',
        workflow: 'Verifies translated .rslang wizard, launchpad, and shelf tables for placeholder and &Key accelerator safety.'
      },
      {
        targetSlug: 'document-studio',
        targetName: 'Document Studio',
        targetRoute: '/document-studio',
        workflow: 'Packages ISO 14289-1 PDF/UA-1 administrator guides and Collector booklets inside air-gapped .msi and DVD media.'
      }
    ]
  },

  'help-studio': {
    tagline: 'Sub-Millisecond Offline F1 Viewers, Legacy CHM/WinHelp Rescue & Web Portals',
    icon: 'ph-duotone ph-lifebuoy',
    shortBadge: 'Upcoming',
    runtimeBinaries: 'RaggieSoftHelp.exe (< 650 KB Native C++20 Offline F1 & CHM/HLP Viewer)',
    complianceOutput: 'HTML5 VPAT 2.5 + RSH015–RSH099 WCAG Gates',
    problemSolved:
      'Rescues decades of mission-critical Windows .CHM and classic WinHelp (.HLP) archives while compiling instant, zero-telemetry offline F1 desktop manuals and three-column web reference portals for restricted and air-gapped environments.',
    capabilities: [
      {
        icon: 'ph-duotone ph-archive-box',
        title: 'Pure C++20 .CHM & Classic WinHelp (.HLP/.CNT) Clean-Room Rescue',
        description:
          'Decompiles legacy ITSF/LZX HTML Help (.chm) and 16/32-bit WinHelp (.hlp/.cnt/.hpj) archives natively in C++20, sanitizing legacy HTML for modern Dark Mode and High-Contrast safety.'
      },
      {
        icon: 'ph-duotone ph-lightning',
        title: 'Sub-5ms Caret-Aware Named Pipe F1 IPC & Federated Search',
        description:
          'Routes WM_HELP numeric Context IDs and HH_AKLINK-style OpenKeywordHelp editor-caret symbol queries in under 5 milliseconds into RaggieSoftHelp.exe across all installed HelpModules.'
      },
      {
        icon: 'ph-duotone ph-brackets-angle',
        title: 'Modular .RSHI Scale, RSH070 Version Hygiene & use help; RaggieScript',
        description:
          'Author 100+ topic manuals with @include "*.rshi", YAML frontmatter, {{PRODUCT_VERSION}} RSH070 lint gates, AutoIndexMode, C++/C#/VB6/TS SDKs, and RSW702-sandboxed RaggieScript hooks.'
      },
      {
        icon: 'ph-duotone ph-globe',
        title: 'White-Label LZMS Help.exe, RichEdit 4.1 Tables & 3-Column Web Portals',
        description:
          'Compiles one .rshp source into white-labeled <Product>Help.exe viewers (clickable links, multi-column RTF tables, WIC diagrams), .rshm.json packs, and static web portals with /llms-full.txt.'
      }
    ],
    cliSampleCommand:
      'rshbuild.exe workstation-manual.rshp --with-vpat --strict-versions',
    manifestFileName: 'workstation-manual.rshp',
    manifestSnippet: `[Project]
ModuleId        = contoso.endpoint.agent
Name            = Contoso Endpoint Agent
Version         = 1.0.0
DefaultTopic    = welcome

[UI]
AccentPrimaryHex= #107C74
IconFile        = assets/EndpointHelp.ico

[Build]
AutoIndexMode   = all
VersionHygiene  = error
RaggieScript    = scripts/help-rules.rssc

@include "includes/context-ids.rshi"`,
    schemaLinks: ['/schemas/v1/rshp.ebnf', '/schemas/v1/rshm.schema.json', '/schemas/v1/raggiescript-v1.ebnf'],
    extraGallery: [
      {
        id: 'help-ide-topics',
        title: 'Help Studio 9-View Visual Authoring IDE',
        caption: 'Tree-first topic, table-of-contents, index, and Context-ID authoring with live Dark/Light/High-Contrast preview.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/previews/helpstudio-ide-topics.png',
        alt: 'Preview of RaggieSoft Help Studio IDE editing structured documentation topics and table of contents.'
      },
      {
        id: 'help-ide-importer',
        title: 'Turnkey Legacy .CHM & WinHelp (.HLP) Clean-Room Importer',
        caption: 'Rescue legacy enterprise help archives into clean, Git-diffable Markdown/HTML5 projects with automatic Dark-Mode sanitization.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/previews/helpstudio-ide-importer.png',
        alt: 'Preview of RaggieSoft Help Studio legacy .CHM and .HLP clean-room import wizard.'
      },
      {
        id: 'help-context-map',
        title: 'F1 Context-ID SDK Mapper (C++, C#, VB6 & TypeScript)',
        caption: 'Verify zero broken F1 dialog hooks at compile time and emit strongly typed header constants automatically.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/previews/helpstudio-ide-context-map.png',
        alt: 'Preview of RaggieSoft Help Studio F1 numeric and symbolic Context-ID mapping table.'
      },
      {
        id: 'help-viewer-rescue',
        title: 'Universal RaggieSoftHelp.exe Offline F1 & Legacy Viewer',
        caption: 'Sub-650 KB native Win32 C++20 viewer rendering modular .rshm.json packs alongside legacy .CHM and .HLP files.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/previews/helpstudio-viewer-legacy-rescue.png',
        alt: 'Preview of RaggieSoftHelp.exe displaying offline technical documentation with full-text search.'
      }
    ],
    ecosystemConnections: [
      {
        targetSlug: 'delivery-studio',
        targetName: 'Delivery Studio',
        targetRoute: '/delivery-studio',
        workflow: 'Registers compiled .rshm.json F1 help packs under HKLM\\Software\\RaggieSoft\\HelpModules during MSI setup.'
      },
      {
        targetSlug: 'accessibility-studio',
        targetName: 'Accessibility Studio',
        targetRoute: '/accessibility-studio',
        workflow: 'Verifies compiled web reference portals against WCAG 2.2 AA and Section 508 standards.'
      },
      {
        targetSlug: 'document-studio',
        targetName: 'Document Studio',
        targetRoute: '/document-studio',
        workflow: 'Pairs interactive F1 workstation help with printable ISO 14289-1 PDF/UA-1 manuals.'
      }
    ]
  },

  'accessibility-studio': {
    tagline: 'Source-Level WCAG 2.2 AA Auditing, Guided Diffs & SARIF CI/CD Gates',
    icon: 'ph-duotone ph-eye',
    shortBadge: 'Upcoming',
    runtimeBinaries: 'a11y-studio-cli.exe (Headless CI/CD SARIF 2.1.0 & VPAT Gate)',
    complianceOutput: 'SARIF 2.1.0 + HTML5 VPAT 2.5 Report',
    problemSolved:
      'Shifts ADA Title II, Revised Section 508, and WCAG 2.2 Level AA verification left into pull requests and developer IDEs—pinpointing exact 1-based source lines and proposing reviewable code diffs before regressions ever ship to production.',
    capabilities: [
      {
        icon: 'ph-duotone ph-magnifying-glass-plus',
        title: '1-Based Source-Code HTML5, WAI-ARIA & Contrast Pinpointing',
        description:
          'Audits static templates and rendered DOM trees simultaneously, mapping missing accessible names, broken ARIA references, heading skips, and < 4.5:1 contrast pairs back to exact file lines.'
      },
      {
        icon: 'ph-duotone ph-git-diff',
        title: 'Side-by-Side Guided Remediation Diffs',
        description:
          'Presents deterministic, human-reviewable source-code diffs inside the IDE so engineers inspect and approve every accessibility fix before a single byte is written to disk.'
      },
      {
        icon: 'ph-duotone ph-closed-captioning',
        title: 'WebVTT Caption Timing, Overlap & Reading-Speed Auditor',
        description:
          'Verifies closed-caption files (.vtt) for cue timestamp monotonicity, <= 2 lines per cue, and <= 22 characters-per-second reading speed across instructional and public media.'
      },
      {
        icon: 'ph-duotone ph-check-square-offset',
        title: 'SARIF 2.1.0 Pull-Request Gates & Executive VPAT 2.5 Export',
        description:
          'Integrates into GitHub Actions, Azure DevOps, GitLab, and air-gapped CI runners via standardized SARIF 2.1.0 artifacts while compiling stakeholder-ready HTML5 VPAT 2.5 reports.'
      }
    ],
    cliSampleCommand:
      'a11y-studio-cli.exe portal.a11yproj --format=sarif --out=a11y-results.sarif --emit-vpat',
    manifestFileName: 'portal.a11yproj',
    manifestSnippet: `[AuditProject]
Name            = Public Portal & Documentation Gate
Standard        = WCAG22_AA, Section508_2018
FailOnSeverity  = error

[Targets]
IncludeHtml     = .\\dist\\**\\*.html
IncludeCaptions = .\\media\\captions\\**\\*.vtt
MaxCaptionCps   = 22`,
    schemaLinks: ['/schemas/v1/cli-diagnostics.schema.json', '/schemas/v1/rsw-manifest-core.ebnf'],
    extraGallery: [
      {
        id: 'a11y-keyart',
        title: 'Accessibility Studio Optical Spectrum Emblem',
        caption: 'Master studio keyart symbolizing deterministic optical contrast, structural semantics, and Section 508 compliance.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/keyart/keyart-accessibility-studio.jpg',
        alt: 'RaggieSoft Accessibility Studio master keyart depicting a crystal prism refracting light above a golden bridge arch.'
      }
    ],
    ecosystemConnections: [
      {
        targetSlug: 'help-studio',
        targetName: 'Help Studio',
        targetRoute: '/help-studio',
        workflow: 'Audits pre-rendered three-column HTML5 reference portals for strict WCAG 2.2 AA compliance.'
      },
      {
        targetSlug: 'training-studio',
        targetName: 'Training Studio',
        targetRoute: '/training-studio',
        workflow: 'Verifies slide contrast and .vtt closed-caption reading speeds across SCORM training modules.'
      },
      {
        targetSlug: 'localization-studio',
        targetName: 'Localization Studio',
        targetRoute: '/localization-studio',
        workflow: 'Catches localized string expansions or translated .vtt tracks that exceed caption CPS limits.'
      }
    ]
  },

  'document-studio': {
    tagline: 'Zero-Post-Processing ISO 14289-1 (PDF/UA-1) Manuals & Accessible Forms',
    icon: 'ph-duotone ph-file-pdf',
    shortBadge: 'Upcoming',
    runtimeBinaries: 'rsdoc.exe (Deterministic PDF/UA-1 & Matterhorn Verifier)',
    complianceOutput: 'ISO 14289-1 PDF/UA-1 + Matterhorn Audit + VPAT 2.5',
    problemSolved:
      'Ends the tedious cycle of exporting untagged PDFs from word processors and paying per-seat remediation specialists to manually repair broken /StructTreeRoot tags, table headers, and fillable form tab orders after every text edit.',
    capabilities: [
      {
        icon: 'ph-duotone ph-tree-structure',
        title: 'Deterministic PDF/UA-1 /StructTreeRoot Tag Compilation',
        description:
          'Emits complete ISO 14289-1 tag hierarchies (<Document>, <H1>..<H6>, <P>, <L>, <Table>/<TH Scope>, <Figure Alt>, <Link> /OBJR, /Lang, and embedded Unicode fonts) directly from plain-text source.'
      },
      {
        icon: 'ph-duotone ph-textbox',
        title: 'Visual Accessible AcroForm Builder (ADA Title II & 508 Ready)',
        description:
          'Designs fillable enterprise and government PDF forms (inputs, checkboxes, radio groups, signature blocks) with mandatory /TU screen-reader tooltips and /Tabs /S reading order.'
      },
      {
        icon: 'ph-duotone ph-seal-check',
        title: 'Built-In Matterhorn Protocol Pre-Flight & Byte Verifier',
        description:
          'Audits compiled PDF byte streams against Matterhorn Protocol checkpoints—halting CI builds on skipped headings, untagged artifacts, missing figure alt text, or low text contrast.'
      },
      {
        icon: 'ph-duotone ph-browsers',
        title: 'Simultaneous Accessible HTML5 Companion & VPAT 2.5 Output',
        description:
          'Generates a responsive WCAG 2.2 AA HTML5 web edition and an HTML5 VPAT 2.5 conformance report from the exact same .rsdoc manifest in a single headless build.'
      }
    ],
    cliSampleCommand:
      'rsdoc.exe operations-manual.rsdoc --verify-matterhorn --emit-html --emit-vpat',
    manifestFileName: 'operations-manual.rsdoc',
    manifestSnippet: `[Document]
Title           = Enterprise Security & Operations Guide
Language        = en-US
Standard        = PDF_UA_1
DisplayDocTitle = true

[Content]
Chapters        = .\\chapters\\*.md
Forms           = .\\forms\\onboarding-acroform.rsdf
VerifyContrast  = 4.5`,
    schemaLinks: ['/schemas/v1/rsdoc.ebnf', '/schemas/v1/rsw-manifest-core.ebnf', '/schemas/v1/cli-diagnostics.schema.json'],
    extraGallery: [
      {
        id: 'document-keyart',
        title: 'Document Studio Structural Tag-Tree Emblem',
        caption: 'Master studio keyart illustrating deterministic PDF/UA-1 structural tag trees and accessible form compilation.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/keyart/keyart-document-studio.jpg',
        alt: 'RaggieSoft Document Studio master keyart depicting ruby-garnet crystal tablets linked by golden structural tag-tree nodes.'
      }
    ],
    ecosystemConnections: [
      {
        targetSlug: 'delivery-studio',
        targetName: 'Delivery Studio',
        targetRoute: '/delivery-studio',
        workflow: 'Compiles compliant PDF/UA-1 administrator guides bundled inside air-gapped .msi packages and offline DVD hubs.'
      },
      {
        targetSlug: 'localization-studio',
        targetName: 'Localization Studio',
        targetRoute: '/localization-studio',
        workflow: 'Builds localized multi-language PDF/UA-1 manuals and RTL forms from shared string catalogs.'
      },
      {
        targetSlug: 'help-studio',
        targetName: 'Help Studio',
        targetRoute: '/help-studio',
        workflow: 'Shares structured Markdown chapter sources across printable PDF/UA manuals and F1 help packs.'
      }
    ]
  },

  'training-studio': {
    tagline: 'Bandwidth-Resilient SCORM, xAPI & cmi5 Workforce Compliance Courseware',
    icon: 'ph-duotone ph-graduation-cap',
    shortBadge: 'Upcoming',
    runtimeBinaries: '48.75 KB Zero-Dependency Accessible HTML5 SCORM/xAPI/cmi5 Player',
    complianceOutput: 'HTML5 VPAT 2.5 + RST019 Bandwidth & Caption Gate',
    problemSolved:
      'Replaces bloated multi-hundred-megabyte e-learning exports that time out over branch-office WANs, lose learner completion state behind strict corporate LMS proxies, and fail keyboard or screen-reader audits.',
    capabilities: [
      {
        icon: 'ph-duotone ph-broadcast',
        title: 'Sub-50 KB SCORM 1.2, SCORM 2004 4th Ed., xAPI & cmi5 Engine',
        description:
          'Compiles plain-text .rstp projects and Markdown slides into ultra-compact, zero-framework ES2022 courseware packages engineered for congested enterprise networks and field sites.'
      },
      {
        icon: 'ph-duotone ph-arrows-clockwise',
        title: 'Atomic 10s WAL Checkpointing & Hostile LMS Simulator',
        description:
          'Protects learner quiz and bookmark state with write-ahead checkpoint queues and tests packages locally inside an embedded simulator modeling strict corporate LMS proxy timeouts.'
      },
      {
        icon: 'ph-duotone ph-sliders',
        title: 'WCAG 2.2 AA Course Player & Low-Bandwidth Audio Fallback',
        description:
          'Provides full keyboard control, 0.75x–2.0x pitch-preserved playback, 100%–150% caption scaling, searchable transcripts, and compile-time .vtt and media-bloat gates (RST019).'
      },
      {
        icon: 'ph-duotone ph-file-zip',
        title: 'Clean-Room .PPTX Migration & Legacy SCORM .ZIP Auditor',
        description:
          'Imports standard OpenXML PowerPoint (.pptx) slide decks into Git-diffable .rstp manifests and audits existing third-party SCORM .zip archives via rstbuild audit-scorm.'
      }
    ],
    cliSampleCommand:
      'rstbuild.exe annual-security.rstp --standard=scorm2004-4th --emit-vpat --diagnostics=json',
    manifestFileName: 'annual-security.rstp',
    manifestSnippet: `[Course]
Id              = com.contoso.infosec.annual-2026
Title           = Annual Information Security & Phishing Readiness
Standard        = scorm2004_4th
PassingScore    = 85
LockScrubber    = forward_only

[Accessibility]
RequireCaptions = true
AutoPlayMedia   = false`,
    schemaLinks: ['/schemas/v1/rstp.ebnf', '/schemas/v1/raggiescript-v1.ebnf'],
    extraGallery: [
      {
        id: 'training-keyart',
        title: 'Training Studio Chronometer & Beacon Emblem',
        caption: 'Master studio keyart symbolizing resilient checkpoint telemetry, timed captions, and accessible enterprise learning.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/keyart/keyart-training-studio.jpg',
        alt: 'RaggieSoft Training Studio master keyart depicting a brass and royal-amethyst crystal lighthouse-chronometer.'
      }
    ],
    ecosystemConnections: [
      {
        targetSlug: 'localization-studio',
        targetName: 'Localization Studio',
        targetRoute: '/localization-studio',
        workflow: 'Translates .rstp slide decks and audits localized .vtt caption reading speeds across global teams.'
      },
      {
        targetSlug: 'audio-studio',
        targetName: 'Audio Studio',
        targetRoute: '/audio-studio',
        workflow: 'Masters narration tracks and millisecond-accurate HUMAN_VERIFIED .vtt closed captions.'
      },
      {
        targetSlug: 'accessibility-studio',
        targetName: 'Accessibility Studio',
        targetRoute: '/accessibility-studio',
        workflow: 'Shares SARIF 2.1.0 contrast and ARIA compliance rules across web portals and LMS packages.'
      }
    ]
  },

  'localization-studio': {
    tagline: '100% Local String Table, Win32 Accelerator & Caption Localization',
    icon: 'ph-duotone ph-translate',
    shortBadge: 'Upcoming',
    runtimeBinaries: 'rsloc.exe (Headless Placeholder, Accelerator & Caption L10n Compiler)',
    complianceOutput: 'HTML5 VPAT 2.5 + Token/Mnemonic/CPS Integrity Report',
    problemSolved:
      'Keeps pre-release UI strings, security advisories, and training scripts 100% inside your corporate perimeter while catching broken format placeholders, duplicate Win32 &Key mnemonics, and overflowing localized captions at compile time.',
    capabilities: [
      {
        icon: 'ph-duotone ph-files',
        title: 'Multi-Format Lossless String & Caption Engine',
        description:
          'Edits and compiles .RESX (.NET), XLIFF 2.1 (.xlf), JSON/ARB bundles, Delivery Studio .rslang tables, Training Studio .rstp decks, and multilingual WebVTT (.vtt) captions locally.'
      },
      {
        icon: 'ph-duotone ph-lock-laminated',
        title: 'Compile-Time Format Placeholder & Token Guard',
        description:
          'Verifies that positional and named format tokens ({0}, {1:N2}, %s, %1, $(ARCH), $(VERSION), [INSTALLDIR]) survive every translation intact before binaries compile.'
      },
      {
        icon: 'ph-duotone ph-keyboard',
        title: 'Win32 &Key Keyboard Mnemonic Clash & Coverage Auditor',
        description:
          'Detects missing keyboard accelerators or duplicate &Key collisions within the same menu or dialog across every target locale so localized UIs stay 100% keyboard-accessible.'
      },
      {
        icon: 'ph-duotone ph-globe-hemisphere-east',
        title: 'Pseudo-Localization, RTL Expansion & <= 22 CPS Caption Gates',
        description:
          'Generates instant pseudo-localized builds ([!! Test !!]) and right-to-left (ar, he) layout previews while flagging translated .vtt cues that exceed WCAG reading-speed thresholds.'
      }
    ],
    cliSampleCommand:
      'rsloc.exe suite-strings.rsloc --verify-placeholders --verify-accelerators --emit-vpat',
    manifestFileName: 'suite-strings.rsloc',
    manifestSnippet: `[LocalizationWorkspace]
SourceLocale       = en-US
TargetLocales      = fr-CA, de-DE, es-ES, ja-JP, ar-SA
AuditWin32Mnemonics = true
MaxCaptionCps      = 22

[Bundles]
DeliveryStrings    = .\\delivery\\ui-*.rslang
AppResources       = .\\src\\Resources\\Strings.*.resx
TrainingCaptions   = .\\courses\\captions\\*.vtt`,
    schemaLinks: ['/schemas/v1/rsw-manifest-core.ebnf', '/schemas/v1/cli-diagnostics.schema.json'],
    extraGallery: [
      {
        id: 'l10n-keyart',
        title: 'Localization Studio Polyhedron & Orbital Rings Emblem',
        caption: 'Master studio keyart representing local-first multilingual engineering, token safety, and global accessibility.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/keyart/keyart-localization-studio.jpg',
        alt: 'RaggieSoft Localization Studio master keyart showing a sapphire-indigo crystal polyhedron encircled by brass orbital rings.'
      }
    ],
    ecosystemConnections: [
      {
        targetSlug: 'delivery-studio',
        targetName: 'Delivery Studio',
        targetRoute: '/delivery-studio',
        workflow: 'Validates localized SetupWizard.exe .rslang tables for [INSTALLDIR] token and &Next/&Back mnemonic integrity.'
      },
      {
        targetSlug: 'training-studio',
        targetName: 'Training Studio',
        targetRoute: '/training-studio',
        workflow: 'Audits multilingual SCORM slide translations and localized .vtt closed-caption reading speeds.'
      },
      {
        targetSlug: 'document-studio',
        targetName: 'Document Studio',
        targetRoute: '/document-studio',
        workflow: 'Feeds verified locale bundles into multi-language PDF/UA-1 manuals and accessible forms.'
      }
    ]
  },

  'publishing-studio': {
    tagline: 'Accessible Digital Publications, Branching Narratives & Indie Reader Shelves',
    icon: 'ph-duotone ph-book-open-text',
    shortBadge: 'Free MIT',
    runtimeBinaries: 'rspub.exe (100% Free MIT Publication & Signed Add-On Compiler)',
    complianceOutput: 'HTML5 VPAT 2.5 + RSP030 Contrast & RSP040 Signing Gate',
    problemSolved:
      'Gives independent authors, academic presses, and technical publishers a 100% free, MIT-licensed visual IDE and CLI for compiling WCAG 2.2 AA offline digital books, verified branching narratives, and publisher-signed desktop reader add-ons.',
    capabilities: [
      {
        icon: 'ph-duotone ph-file-arrow-up',
        title: 'Zero-Dependency .EPUB, .DOCX & Markdown Clean-Room Importers',
        description:
          'Converts existing OpenXML Word manuscripts (.docx) and EPUB archives into clean, YAML-frontmatter Markdown chapters using Zip-Slip-safe native C++20 parsers.'
      },
      {
        icon: 'ph-duotone ph-git-branch',
        title: 'Visual Story Crossroads Branch-Graph Canvas & Cycle Auditor',
        description:
          'Wires and simulates interactive branching narratives on the shared 2D visual canvas, halting builds on orphaned chapters, unreachable arcs, or unguarded state transitions (RSP020–RSP025).'
      },
      {
        icon: 'ph-duotone ph-palette',
        title: 'Live Reader Preview & Per-Chapter WCAG 2.2 AA Theme Validator',
        description:
          'Previews Daylight, Sepia, Night, Warm Night, and OpenDyslexic typography side by side while enforcing >= 4.5:1 text contrast (RSP030) and mandatory illustration alt text (RSP012).'
      },
      {
        icon: 'ph-duotone ph-certificate',
        title: 'Static Indie Storefront Shelf & Bring-Your-Own Authenticode (RSP040)',
        description:
          'Generates static SHA-256 publisher-shelf.json web storefronts and compiles desktop Book Reader add-on installers signed strictly with the author or press’s own Authenticode certificate.'
      }
    ],
    cliSampleCommand:
      'rspub.exe pack quarterly-journal.rspub --cert-thumbprint=<SHA1> --emit-shelf --emit-vpat',
    manifestFileName: 'quarterly-journal.rspub',
    manifestSnippet: `[Publication]
Slug            = harbor-press--quarterly-review
Title           = Maritime Systems Quarterly Review
Author          = Harbor Academic Press
ChaptersDir     = .\\manuscript\\chapters
VerifyContrast  = 4.5

[Signing]
RequireAuthorAuthenticode = true`,
    schemaLinks: ['/schemas/v1/rspub.ebnf', '/schemas/v1/crossroads.schema.json', '/schemas/v1/raggiescript-v1.ebnf'],
    extraGallery: [
      {
        id: 'publishing-keyart',
        title: 'Publishing Studio Press & Branching Folio Emblem',
        caption: 'Master studio keyart representing open MIT digital book engineering, accessible typography, and branching narrative design.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/keyart/keyart-publishing-studio.jpg',
        alt: 'RaggieSoft Publishing Studio master keyart depicting a precision brass and harbor-teal printing press above an open crystal book folio.'
      }
    ],
    ecosystemConnections: [
      {
        targetSlug: 'delivery-studio',
        targetName: 'Delivery Studio',
        targetRoute: '/delivery-studio',
        workflow: 'Uses Delivery Studio’s host-verified Add-On packager while requiring independent publisher Authenticode signing (RSP040).'
      },
      {
        targetSlug: 'audio-studio',
        targetName: 'Audio Studio',
        targetRoute: '/audio-studio',
        workflow: 'Embeds synchronized HUMAN_VERIFIED .vtt chapter soundtracks with strict autoplay = false defaults.'
      },
      {
        targetSlug: 'accessibility-studio',
        targetName: 'Accessibility Studio',
        targetRoute: '/accessibility-studio',
        workflow: 'Shares WCAG 2.2 AA contrast math and image alt-text verification across web shelves and chapters.'
      }
    ]
  },

  'audio-studio': {
    tagline: 'Waveform Tap-to-Sync WebVTT Mastering, ISRC Governance & Audio Bundles',
    icon: 'ph-duotone ph-waveform',
    shortBadge: 'Free MIT',
    runtimeBinaries: 'rsaudio.exe (100% Free MIT Waveform Caption, ISRC & Album Compiler)',
    complianceOutput: 'HTML5 VPAT 2.5 + <= 22 CPS Caption & RSA040 Gate',
    problemSolved:
      'Provides independent musicians, podcasters, and instructional audio producers a 100% free, MIT-licensed native Windows workstation for human-verified millisecond WebVTT caption/lyric syncing, ISO 3901 ISRC validation, and signed offline album distribution.',
    capabilities: [
      {
        icon: 'ph-duotone ph-sliders-horizontal',
        title: 'Real-Time WASAPI Waveform Scrubbing & Tap-to-Sync .VTT Studio',
        description:
          'Eliminates AI timestamp drift with 0.5x–1.5x pitch-preserved auditioning, visual waveform transient markers, and tap-to-stamp millisecond WebVTT cue authoring (HUMAN_VERIFIED).'
      },
      {
        icon: 'ph-duotone ph-closed-captioning',
        title: 'Compile-Time WCAG 2.2 AA Caption & Autoplay Compliance Gate',
        description:
          'Audits every timed lyric and narration track for <= 22 CPS reading speed, <= 2 lines per cue, non-overlapping timestamps, and mandatory autoplay = false player behavior.'
      },
      {
        icon: 'ph-duotone ph-barcode',
        title: 'ISO 3901 ISRC Catalog Validator & Multi-Tier Audio Mastering',
        description:
          'Validates track numbering, lossless/streaming tier parity, and ISO 3901 ISRC formatting across album manifests while protecting existing catalog ISRCs against accidental overwrite.'
      },
      {
        icon: 'ph-duotone ph-disc',
        title: 'Accessible Liner-Notes Booklet & Bring-Your-Own Authenticode (RSA040)',
        description:
          'Compiles high-contrast digital liner-notes booklets, static label shelves, and desktop Listening Room add-on installers signed with the artist or label’s own Authenticode certificate.'
      }
    ],
    cliSampleCommand:
      'rsaudio.exe pack studio-session.rsap --verify-vtt --verify-isrc --emit-vpat',
    manifestFileName: 'studio-session.rsap',
    manifestSnippet: `[AudioRelease]
Slug            = harbor-ensemble--autumn-sessions
Title           = Autumn Chamber Sessions
Artist          = Harbor Chamber Ensemble
TracksDir       = .\\masters\\flac
LyricsDir       = .\\captions\\vtt
MaxCaptionCps   = 22

[Signing]
RequireArtistAuthenticode = true`,
    schemaLinks: ['/schemas/v1/rsw-manifest-core.ebnf', '/schemas/v1/cli-diagnostics.schema.json'],
    extraGallery: [
      {
        id: 'audio-keyart',
        title: 'Audio Studio Master Disc & Harmonic Timecode Emblem',
        caption: 'Master studio keyart symbolizing millisecond-verified WebVTT captions, acoustic precision, and open MIT creator tooling.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/keyart/keyart-audio-studio.jpg',
        alt: 'RaggieSoft Audio Studio master keyart depicting an iridescent master disc, golden harmonic waveforms, and a brass timecode ring.'
      }
    ],
    ecosystemConnections: [
      {
        targetSlug: 'training-studio',
        targetName: 'Training Studio',
        targetRoute: '/training-studio',
        workflow: 'Supplies millisecond-accurate HUMAN_VERIFIED .vtt narration captions for SCORM and cmi5 compliance modules.'
      },
      {
        targetSlug: 'publishing-studio',
        targetName: 'Publishing Studio',
        targetRoute: '/publishing-studio',
        workflow: 'Pairs synchronized chapter soundtracks and accessible transcripts with digital book editions.'
      },
      {
        targetSlug: 'delivery-studio',
        targetName: 'Delivery Studio',
        targetRoute: '/delivery-studio',
        workflow: 'Compiles artist-signed HQ album add-on installers (RSA040) via Delivery Studio’s verified host engine.'
      }
    ]
  }
};

/**
 * Returns the complete, co-equal array of all 8 RaggieSoft Studio products
 * (6 Enterprise B2B tools across 3 operational pillars + 2 Free MIT Creator IDEs),
 * enriched with any live `productReleases[<slug>]` entry from `release.json`.
 */
export function getAllStudioProducts(): readonly StudioProductProfile[] {
  const releaseMap = releaseData.productReleases as Readonly<
    Record<string, ShippedProductReleaseInfo | undefined>
  >;

  const enterpriseProducts: StudioProductProfile[] = releaseData.pillars.flatMap((pillar) =>
    pillar.tools.map((tool) => {
      const deep = DEEP_SPECS_BY_SLUG[tool.slug];
      const shipped = tool.hasPublicDownload ? releaseMap[tool.slug] : undefined;
      const gallery: readonly ProductVisualCapture[] = shipped
        ? shipped.screenshots
        : (deep.extraGallery ?? []);

      return {
        slug: tool.slug,
        name: tool.name,
        shortName: tool.name.replace(/^RaggieSoft\s+/, ''),
        tagline: deep.tagline,
        icon: deep.icon,
        route: tool.route,
        categoryKind: 'enterprise',
        pillarId: pillar.id,
        pillarNumber: pillar.number,
        pillarTitle: pillar.title,
        status: tool.status,
        shortBadge: tool.hasPublicDownload ? (shipped?.stage ?? 'Available Now') : deep.shortBadge,
        hasPublicDownload: tool.hasPublicDownload,
        licenseSummary: 'Common Paper SLA v1.1 (Commercial B2B + Free Qualifying Community)',
        licenseUrl: '/licensing',
        ogImageUrl: tool.ogImageUrl,
        boxArtUrl: tool.boxArtUrl,
        keyartUrl: tool.keyartUrl,
        previewImgUrl: tool.previewImgUrl,
        previewAlt: tool.previewAlt,
        ideBinary: tool.ideBinary,
        cliBinary: tool.cliBinary,
        runtimeBinaries: deep.runtimeBinaries,
        manifestExt: tool.manifestExt,
        complianceOutput: deep.complianceOutput,
        executiveSummary: tool.executiveSummary,
        problemSolved: deep.problemSolved,
        capabilities: deep.capabilities,
        cliSampleCommand: deep.cliSampleCommand,
        manifestFileName: deep.manifestFileName,
        manifestSnippet: deep.manifestSnippet,
        schemaLinks: deep.schemaLinks,
        visualGallery: gallery,
        ecosystemConnections: deep.ecosystemConnections,
        releaseInfo: shipped
      };
    })
  );

  const creatorProducts: StudioProductProfile[] = releaseData.creatorProducts.map((tool) => {
    const deep = DEEP_SPECS_BY_SLUG[tool.slug];
    const shipped = tool.hasPublicDownload ? releaseMap[tool.slug] : undefined;
    const gallery: readonly ProductVisualCapture[] = shipped
      ? shipped.screenshots
      : (deep.extraGallery ?? []);

    return {
      slug: tool.slug,
      name: tool.name,
      shortName: tool.name.replace(/^RaggieSoft\s+/, ''),
      tagline: deep.tagline,
      icon: deep.icon,
      route: tool.route,
      categoryKind: 'creator-mit',
      pillarId: 'creator',
      pillarNumber: 'Creator Ecosystem',
      pillarTitle: 'Free Open-Source Digital Publishing & Audio Workstations (MIT License)',
      status: tool.status,
      shortBadge: tool.hasPublicDownload ? (shipped?.stage ?? 'Available Now') : deep.shortBadge,
      hasPublicDownload: tool.hasPublicDownload,
      licenseSummary: '100% Free & Open Source (MIT License)',
      licenseUrl: '/licensing#creator-mit',
      ogImageUrl: tool.ogImageUrl,
      boxArtUrl: tool.boxArtUrl,
      keyartUrl: tool.keyartUrl,
      previewImgUrl: tool.previewImgUrl,
      previewAlt: tool.previewAlt,
      ideBinary: tool.ideBinary,
      cliBinary: tool.cliBinary,
      runtimeBinaries: deep.runtimeBinaries,
      manifestExt: tool.manifestExt,
      complianceOutput: deep.complianceOutput,
      executiveSummary: tool.executiveSummary,
      problemSolved: deep.problemSolved,
      capabilities: deep.capabilities,
      cliSampleCommand: deep.cliSampleCommand,
      manifestFileName: deep.manifestFileName,
      manifestSnippet: deep.manifestSnippet,
      schemaLinks: deep.schemaLinks,
      visualGallery: gallery,
      ecosystemConnections: deep.ecosystemConnections,
      releaseInfo: shipped
    };
  });

  return [...enterpriseProducts, ...creatorProducts];
}

/**
 * Returns only the RaggieSoft Studio products that currently have live public
 * evaluation downloads (`hasPublicDownload === true`).
 */
export function getShippedStudioProducts(): readonly StudioProductProfile[] {
  return getAllStudioProducts().filter((p) => p.hasPublicDownload && p.releaseInfo);
}

/**
 * Returns the RaggieSoft Studio products currently in active engineering ahead
 * of public binary release (`hasPublicDownload === false`).
 */
export function getUpcomingStudioProducts(): readonly StudioProductProfile[] {
  return getAllStudioProducts().filter((p) => !p.hasPublicDownload);
}
