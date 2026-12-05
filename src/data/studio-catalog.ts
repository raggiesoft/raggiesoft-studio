/**
 * ============================================================================
 * FILE: src/data/studio-catalog.ts
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   What is this file, and why does it exist?
 *     Think of **RaggieSoft Studio** the way you think of an integrated office
 *     productivity suite: instead of treating one single application as the
 *     entire company and relegating every other product to a tiny "coming soon"
 *     footnote, `raggiesoftstudio.com` treats **RaggieSoft Studio** as one
 *     unified 10-product software family where every product sits on co-equal
 *     architectural footing.
 *
 *     What feeds into this module?
 *       - `src/data/release.json` holds live release facts: version numbers,
 *         whether a product currently offers public downloadable binaries
 *         (`hasPublicDownload: true | false`), CDN URLs, and SHA-256 digests.
 *       - This TypeScript catalog enriches every one of the 10 Studio products
 *         with equal engineering depth:
 *           1. Taglines, Phosphor icons, and pillar classification.
 *           2. Four concrete capability cards explaining what each IDE and
 *              headless CLI compiler builds and validates.
 *           3. Real command-line switches and plain-text project manifest
 *              snippets (`.rsip`, `.rslp`, `.rssp`, `.a11yproj`, `.rsdp`,
 *              `.rstp`, `.rshp`, `.rsloc`, `.rspub`, `.rsap`).
 *           4. Visual gallery items (screenshots, UI mockups, and 1:1 master
 *              product emblems) for interactive `<dialog>` inspection.
 *           5. Cross-suite interoperability workflows showing how sibling
 *              Studio tools feed into one another.
 *
 *     How does future launch promotion work?
 *       Whenever a sibling Studio product graduates from active development to
 *       public release, flipping `"hasPublicDownload": true` and adding its
 *       artifact block under `"productReleases"` in `src/data/release.json`
 *       lights up its download buttons and SHA-256 tables automatically—without
 *       reorganizing a single page or URL!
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
 * Complete, co-equal specification for any of the 10 RaggieSoft Studio products.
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
 * Complete index of all 13 public `CC BY 4.0` grammar & JSON Schema files
 * published inside `public/schemas/v1/` across the RaggieSoft Studio suite.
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
    path: '/schemas/v1/rsip.ebnf',
    format: 'EBNF Grammar',
    productLabel: 'Installer Studio (.rsip)',
    summary: 'Complete 29-section Windows MSI, Add-On, SFX, and RaggieScript project grammar.'
  },
  {
    path: '/schemas/v1/rsis.ebnf',
    format: 'EBNF Grammar',
    productLabel: 'Installer Studio Suite (.rsis)',
    summary: 'Multi-project workload suite chainer and coordinated build manifest grammar.'
  },
  {
    path: '/schemas/v1/rsip-ast.schema.json',
    format: 'JSON Schema',
    productLabel: 'Installer Studio AST',
    summary: 'Lossless Abstract Syntax Tree JSON representation for .rsip automated refactoring.'
  },
  {
    path: '/schemas/v1/apps-manifest.schema.json',
    format: 'JSON Schema',
    productLabel: 'Launcher Studio & RsUpdate',
    summary: 'Static-CDN software release shelf and SHA-256 update feed schema.'
  },
  {
    path: '/schemas/v1/rssp.ebnf',
    format: 'EBNF Grammar',
    productLabel: 'Showcase Studio (.rssp)',
    summary: 'Dual-era Windows 11 FluentMica launchpad, kiosk, and accessible autorun menu grammar.'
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
 * Every entry here receives identical structural treatment on its product route!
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
  'installer-studio': {
    tagline: 'Install Without Limits — Deterministic Windows Packaging & Servicing',
    icon: 'ph-duotone ph-package',
    shortBadge: 'Preview 1',
    runtimeBinaries: 'SetupWizard.exe, RsscMsiCa.dll, RsPatch.exe, RsUpdate.exe, DialogSampler.exe',
    complianceOutput: 'HTML5 VPAT 2.5 (--emit-vpat) + ICE Validation',
    problemSolved:
      'Replaces opaque binary installer projects,cloud-tethered build dongles, and inaccessible fixed-pixel setup dialogs with plain-text Git manifests, native x64/ARM64 Windows Installer compilation, and automated Section 508 / WCAG 2.2 AA VPAT 2.5 conformance.',
    capabilities: [
      {
        icon: 'ph-duotone ph-cpu',
        title: 'Native x64 & ARM64 MSI, MSM, MST, MSP & Universal Setup.exe',
        description:
          'Compiles standard relational Windows Installer databases, Merge Modules, GPO Transforms, binary-delta patches, and smart Universal Web/Offline bootstrappers from human-readable .rsip manifests.'
      },
      {
        icon: 'ph-duotone ph-wheelchair',
        title: '11 Accessible Wizard Styles & Deferred-UAC Screen-Reader Tree',
        description:
          'Runs SetupWizard.exe un-elevated (asInvoker) via MsiSetExternalUIRecord so non-elevated screen readers traverse every step cleanly, syncing live with OS Dark, Light, and High-Contrast themes.'
      },
      {
        icon: 'ph-duotone ph-code',
        title: 'Type-Checked RaggieScript MSI & Atomic LIFO Rollback',
        description:
          'Pairs un-elevated wizard logic with static /MT C++20 Type 1 Custom Actions (RsscMsiCa.dll) and .rsw-rollback.jnl undo journaling while preserving 100% msiexec /qn silent Intune/GPO parity.'
      },
      {
        icon: 'ph-duotone ph-squares-four',
        title: 'Multi-Product Unified Suites (.rsis) & Companion MPL-2.0 Tools',
        description:
          'Chains multi-workload enterprise suites with monotonic dual-bar progress and single Installed Apps governance—and includes open-source RaggieSoft Prism (msiprism.exe) and Capsule (rswsfx.exe).'
      }
    ],
    cliSampleCommand:
      'instbuild.exe app.rsip --arch=x64 --universal --emit-vpat --diagnostics=json',
    manifestFileName: 'app.rsip',
    manifestSnippet: `[Package]
Name           = Contoso Endpoint Telemetry Service
Version        = 2.4.0
Manufacturer   = Contoso Corporation
UpgradeCode    = {8F4C2A10-9B3E-4D71-A211-524147474950}
Architecture   = $(ARCH)
Scope          = machine

[UI]
WizardLayout   = aerowizard
RespectOsTheme = true

[Feature.Core]
Title          = Core Windows Service & CLI
Required       = true`,
    schemaLinks: ['/schemas/v1/rsip.ebnf', '/schemas/v1/rsis.ebnf', '/schemas/v1/rsip-ast.schema.json'],
    ecosystemConnections: [
      {
        targetSlug: 'help-studio',
        targetName: 'Help Studio',
        targetRoute: '/help-studio',
        workflow: 'Bundles compiled .rshm.json offline F1 help modules directly into workstation MSI installs.'
      },
      {
        targetSlug: 'localization-studio',
        targetName: 'Localization Studio',
        targetRoute: '/localization-studio',
        workflow: 'Verifies translated .rslang wizard tables for placeholder and &Key accelerator safety.'
      },
      {
        targetSlug: 'showcase-studio',
        targetName: 'Showcase Studio',
        targetRoute: '/showcase-studio',
        workflow: 'Pairs multi-product .rsis suite installers with accessible offline USB/ISO front-door stubs.'
      },
      {
        targetSlug: 'launcher-studio',
        targetName: 'Launcher Studio',
        targetRoute: '/launcher-studio',
        workflow: 'Emits deterministic SHA-256 apps-manifest.json update feeds for static-CDN enterprise hubs.'
      }
    ]
  },

  'launcher-studio': {
    tagline: 'Zero-Backend Enterprise App Hubs & Static-CDN Software Shelves',
    icon: 'ph-duotone ph-rocket-launch',
    shortBadge: 'Upcoming',
    runtimeBinaries: 'LauncherRuntime.exe (White-Label Static-CDN Desktop Hub)',
    complianceOutput: 'HTML5 VPAT 2.5 + SHA-256 / WinVerifyTrust Gate',
    problemSolved:
      'Eliminates custom update-server maintenance, SQL databases, and forced employee login accounts when distributing internal desktop tools across corporate intranets, air-gapped shares, or static cloud object storage.',
    capabilities: [
      {
        icon: 'ph-duotone ph-cloud-arrow-down',
        title: '100% Static Object-Storage & SMB Intranet Distribution',
        description:
          'Publishes branded Windows 11 x64 & ARM64 application shelves backed by a static catalog.json file on S3, Cloudflare R2, DigitalOcean Spaces, GitHub Releases, or an internal SMB share.'
      },
      {
        icon: 'ph-duotone ph-fingerprint',
        title: 'Dual SHA-256 & WinVerifyTrust Authenticode Verification',
        description:
          'Verifies cryptographic file hashes and OS Authenticode certificate chains in memory before launching any installer or patch—preventing tampered CDN or share payloads from executing.'
      },
      {
        icon: 'ph-duotone ph-arrows-clockwise',
        title: 'Live Windows Installer UpgradeCode State Detection',
        description:
          'Queries MsiEnumRelatedProductsW and registry fingerprints locally in microseconds to switch action buttons cleanly between Install, Update Available, Repair, and Launch.'
      },
      {
        icon: 'ph-duotone ph-shield-check',
        title: 'Air-Gapped Offline Library Mode & Auto-VPAT 2.5',
        description:
          'Operates seamlessly inside disconnected defense, lab, and manufacturing networks using local directory mirrors while compiling an audit-ready Section 508 HTML5 VPAT 2.5 report.'
      }
    ],
    cliSampleCommand:
      'rslpbuild.exe internal-hub.rslp --arch=x64 --arch=arm64 --emit-catalog --emit-vpat',
    manifestFileName: 'internal-hub.rslp',
    manifestSnippet: `[Hub]
Title            = Contoso Engineering Workstation Shelf
Publisher        = Contoso IT Infrastructure
CatalogUrl       = https://downloads.internal.contoso.com/catalog.json
OfflineFallback  = \\\\fileserver\\software\\contoso-shelf
RequireSignature = true

[Channel.InstallerStudio]
UpgradeCode      = {6C9D8B12-4F2A-4E19-9A77-524147474901}
Category         = Build & Release Engineering`,
    schemaLinks: ['/schemas/v1/apps-manifest.schema.json', '/schemas/v1/rsw-manifest-core.ebnf'],
    extraGallery: [
      {
        id: 'launcher-ide-preview',
        title: 'Launcher Studio Hub Designer & Static Feed Compiler',
        caption: 'Configure application channels, UpgradeCode detection rules, and Authenticode trust policies without running a backend database.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/mockups/mockup-launcher-studio-ide.png',
        alt: 'Preview of RaggieSoft Launcher Studio IDE configuring static software channels and cryptographic verification policies.'
      },
      {
        id: 'launcher-keyart',
        title: 'Launcher Studio Product Emblem',
        caption: 'Ray-traced studio keyart representing zero-infrastructure desktop software distribution across global and air-gapped networks.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/keyart/keyart-launcher-studio.jpg',
        alt: 'RaggieSoft Launcher Studio master keyart showing a precision chrome and cyan-glass gyroscopic astrolabe.'
      }
    ],
    ecosystemConnections: [
      {
        targetSlug: 'installer-studio',
        targetName: 'Installer Studio',
        targetRoute: '/installer-studio',
        workflow: 'Ingests signed .msi / Setup.exe deliverables and UpgradeCode metadata directly from .rsip builds.'
      },
      {
        targetSlug: 'localization-studio',
        targetName: 'Localization Studio',
        targetRoute: '/localization-studio',
        workflow: 'Localizes shelf categories, release notes, and accessible button labels across global offices.'
      },
      {
        targetSlug: 'help-studio',
        targetName: 'Help Studio',
        targetRoute: '/help-studio',
        workflow: 'Links per-application offline F1 manuals directly from each hub tile.'
      }
    ]
  },

  'showcase-studio': {
    tagline: 'Accessible Deployment Launchpads, Suite Front-Doors & Facility Kiosks',
    icon: 'ph-duotone ph-monitor-play',
    shortBadge: 'Upcoming',
    runtimeBinaries: 'ShowcaseStub.exe (< 1 MB, < 40ms Cold-Start Win32 Runtime)',
    complianceOutput: 'HTML5 VPAT 2.5 + RSS030 Audio & UIA Gate',
    problemSolved:
      'Gives field-deployment teams, multi-product enterprise suites, offline USB/ISO distribution media, and locked-down facility kiosks a sub-megabyte, instant-start visual launchpad with 100% keyboard, D-pad, High-Contrast, and screen-reader accessibility.',
    capabilities: [
      {
        icon: 'ph-duotone ph-layout',
        title: 'Modern Windows 11 FluentMica 16:9 Launchpad & Kiosk Shell',
        description:
          'Renders Per-Monitor V2 DPI Mica launchpads with category rails, live MsiEnumRelatedProductsW Install/Launch state badges, and optional full-screen Kiosk lock for shared terminals.'
      },
      {
        icon: 'ph-duotone ph-disc',
        title: 'WCAG-Upgraded Painted Bitmap & Collector Media Mode',
        description:
          'Supports classic painted bitmap autorun layouts backed by genuine Win32 UI Automation button peers, dual-ring focus frames, Alt+Key mnemonics, and High-Contrast theme fallback.'
      },
      {
        icon: 'ph-duotone ph-lightning',
        title: 'Sub-1 MB, Sub-40ms Zero-Dependency Single-EXE Runtime',
        description:
          'Compiles into a standalone LZMS-compressed executable or offline USB/ISO folder tree with zero .NET, zero VCRUNTIME, and zero embedded browser engine overhead.'
      },
      {
        icon: 'ph-duotone ph-selection-plus',
        title: 'Shared 2D WYSIWYG Canvas & Bespoke _support\\ Staging',
        description:
          'Uses the cross-suite RaggieSoftVisualCanvas.hpp designer with 8-grip snap guides, keyboard-only arrow nudging, and optional RaggieScript _support\\ installer orchestration.'
      }
    ],
    cliSampleCommand:
      'rssbuild.exe field-media.rssp --target=disc-folder --arch=universal --emit-vpat',
    manifestFileName: 'field-media.rssp',
    manifestSnippet: `[Showcase]
Title          = Contoso Field Technician Deployment Media
Mode           = fluentmica_16x9
AutoPlayAudio  = false
RespectOsTheme = true

[Action.InstallSuite]
Label          = &Install Workstation Suite
DetectUpgrade  = {3A19C042-8D11-4B70-9E22-524147474910}
Command        = .\\packages\\contoso-suite-setup.exe`,
    schemaLinks: ['/schemas/v1/rssp.ebnf', '/schemas/v1/raggiescript-v1.ebnf'],
    extraGallery: [
      {
        id: 'showcase-fluent-preview',
        title: 'Windows 11 FluentMica 16:9 Enterprise Suite Launchpad',
        caption: 'Modern Per-Monitor V2 DPI deployment launchpad with live installed-state detection and full keyboard/screen-reader semantics.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/mockups/mockup-showcase-modern-fluent.png',
        alt: 'Preview of RaggieSoft Showcase Studio compiled FluentMica 16:9 launchpad on Windows 11.'
      },
      {
        id: 'showcase-ide-preview',
        title: 'Showcase Studio 2D Visual Canvas & Focus-Matrix IDE',
        caption: 'Author interactive launchpad cards, polygon hotspots, tab order, and Alt+Key mnemonics on the shared C++20 visual canvas.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/mockups/mockup-showcase-studio-ide.png',
        alt: 'Preview of RaggieSoft Showcase Studio IDE showing the visual hotspot canvas and accessibility inspector.'
      },
      {
        id: 'showcase-retro-a11y',
        title: 'Painted Bitmap Media Mode (Upgraded for WCAG 2.2 AA)',
        caption: 'Pairs custom artwork with genuine Win32 UI Automation peers, high-visibility focus rings, and muted-by-default captioned audio.',
        url: 'https://assets.raggiesoft.com/raggiesoft-studio/mockups/mockup-showcase-1990s-bmp-a11y.png',
        alt: 'Preview of Showcase Studio painted bitmap autorun mode showing high-contrast keyboard focus rings and UI Automation labels.'
      }
    ],
    ecosystemConnections: [
      {
        targetSlug: 'installer-studio',
        targetName: 'Installer Studio',
        targetRoute: '/installer-studio',
        workflow: 'Provides the interactive front-door menu for offline multi-product .rsis suite media.'
      },
      {
        targetSlug: 'help-studio',
        targetName: 'Help Studio',
        targetRoute: '/help-studio',
        workflow: 'Opens offline release notes and workstation administration guides in RaggieSoftHelp.exe.'
      },
      {
        targetSlug: 'audio-studio',
        targetName: 'Audio Studio',
        targetRoute: '/audio-studio',
        workflow: 'Shares WebVTT caption rules and strict AutoPlayAudio = false accessibility enforcement.'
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
    runtimeBinaries: 'rsdbuild.exe (Deterministic PDF/UA-1 & Matterhorn Verifier)',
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
          'Generates a responsive WCAG 2.2 AA HTML5 web edition and an HTML5 VPAT 2.5 conformance report from the exact same .rsdp manifest in a single headless build.'
      }
    ],
    cliSampleCommand:
      'rsdbuild.exe operations-manual.rsdp --verify-matterhorn --emit-html --emit-vpat',
    manifestFileName: 'operations-manual.rsdp',
    manifestSnippet: `[Document]
Title           = Enterprise Security & Operations Guide
Language        = en-US
Standard        = PDF_UA_1
DisplayDocTitle = true

[Content]
Chapters        = .\\chapters\\*.md
Forms           = .\\forms\\onboarding-acroform.rsdf
VerifyContrast  = 4.5`,
    schemaLinks: ['/schemas/v1/rsw-manifest-core.ebnf', '/schemas/v1/cli-diagnostics.schema.json'],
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
        targetSlug: 'installer-studio',
        targetName: 'Installer Studio',
        targetRoute: '/installer-studio',
        workflow: 'Compiles compliant PDF/UA-1 administrator guides bundled inside air-gapped .msi packages.'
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
        title: 'Sub-5ms Named Pipe F1 IPC & Cross-Suite Federated Search',
        description:
          'Routes WM_HELP numeric and symbolic Context IDs in under 5 milliseconds into RaggieSoftHelp.exe, with instant full-text search across all installed HelpModules.'
      },
      {
        icon: 'ph-duotone ph-brackets-angle',
        title: 'Multi-Language F1 Context-ID SDK & use help; RaggieScript',
        description:
          'Emits type-safe C/C++, C#, Classic VB6, and TypeScript context-ID headers alongside sandboxed RaggieScript hooks for conditional topics and search aliases.'
      },
      {
        icon: 'ph-duotone ph-globe',
        title: 'Three-Column WCAG 2.2 AA Web Portals & AI Spec Generation',
        description:
          'Compiles the exact same .rshp source into standalone LZMS single-EXE viewers, modular .rshm.json packs, and static web reference portals with built-in /llms-full.txt output.'
      }
    ],
    cliSampleCommand:
      'rshbuild.exe workstation-manual.rshp --emit-module --emit-web-portal --emit-vpat',
    manifestFileName: 'workstation-manual.rshp',
    manifestSnippet: `[HelpProject]
ModuleId        = contoso.endpoint.agent
Title           = Contoso Endpoint Agent Administration Reference
DefaultTopic    = welcome.md
EmitHeaderCpp   = .\\include\\HelpContextIds.h

[Portal]
Theme           = dual_light_dark
EmitLlmsFullTxt = true`,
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
        targetSlug: 'installer-studio',
        targetName: 'Installer Studio',
        targetRoute: '/installer-studio',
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
          'Edits and compiles .RESX (.NET), XLIFF 2.1 (.xlf), JSON/ARB bundles, Installer Studio .rslang tables, Training Studio .rstp decks, and multilingual WebVTT (.vtt) captions locally.'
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
InstallerStrings   = .\\installer\\ui-*.rslang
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
        targetSlug: 'installer-studio',
        targetName: 'Installer Studio',
        targetRoute: '/installer-studio',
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
        targetSlug: 'installer-studio',
        targetName: 'Installer Studio',
        targetRoute: '/installer-studio',
        workflow: 'Uses Installer Studio’s host-verified Add-On packager while requiring independent publisher Authenticode signing (RSP040).'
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
        targetSlug: 'installer-studio',
        targetName: 'Installer Studio',
        targetRoute: '/installer-studio',
        workflow: 'Compiles artist-signed HQ album add-on installers (RSA040) via Installer Studio’s verified host engine.'
      }
    ]
  }
};

/**
 * Returns the complete, co-equal array of all 10 RaggieSoft Studio products
 * (8 Enterprise B2B tools across 3 operational pillars + 2 Free MIT Creator IDEs),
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
 * Returns all RaggieSoft Studio products currently in active engineering
 * (`hasPublicDownload === false`).
 */
export function getUpcomingStudioProducts(): readonly StudioProductProfile[] {
  return getAllStudioProducts().filter((p) => !p.hasPublicDownload);
}
