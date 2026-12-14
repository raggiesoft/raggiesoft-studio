#!/usr/bin/env node
/**
 * ============================================================================
 * FILE: scripts/build.mjs
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * STACK: Astro Static Config + Tailwind CSS v4 + TypeScript + Vanilla ES6+
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   What does this Static Site Generator (SSG) script do during `npm run build`?
 *     1. Compiles `src/styles/global.css` through Tailwind CSS v4's native
 *        compiler (`@tailwindcss/node` + `@tailwindcss/oxide` Rust scanner),
 *        producing a minified `dist/assets/studio.css` bundle containing only
 *        the utility classes actually used across `src/`.
 *     2. Loads `src/index.ts` via `jiti` and renders all 20 static HTML5 routes:
 *          - `/`          (RaggieSoft Studio Ecosystem Homepage)
 *          - `/products`  (Co-Equal 10-Product Directory & Comparison Matrix)
 *          - `/platform`  (Shared C++20, UI Shell & RaggieScript Architecture)
 *          - `/why-switch`(Suite-Wide Executive & Procurement Brief)
 *          - `/trust`     (InfoSec, VRM, Air-Gap & SHA-256 Verification Center)
 *          - `/licensing` (Suite & Per-Product Licensing + Path to v1.0 GA)
 *          - `/docs`      (Suite-Wide Developer CLI, RaggieScript & 15 Schemas)
 *          - `/download`  (Studio Ecosystem Release & Download Center)
 *          - `/about`     (About RaggieSoft Studio, Architect & Ecosystem Map)
 *          - All 10 Studio Product Routes (`/installer-studio`,
 *            `/launcher-studio`, `/showcase-studio`, `/accessibility-studio`,
 *            `/document-studio`, `/training-studio`, `/help-studio`,
 *            `/localization-studio`, `/publishing-studio`, `/audio-studio`)
 *          - `/404.html`  (`noindex,follow` error page)
 *     3. Runs automated build-time QA gates on every rendered page:
 *          - Enforces `<title>` <= 60 chars and `<meta description>` <= 155 chars.
 *          - Verifies zero competitor product/vendor names appear in copy.
 *          - Verifies zero banned AI-sparkle glyphs or false DBA claims appear.
 *          - Verifies zero consumer RaggieSoft Network header bleed.
 *          - Verifies complete OpenGraph, Twitter Card & Schema.org JSON-LD.
 *     4. Copies `public/*` (`/scripts/studio-ui.js` and `/schemas/v1/*`),
 *        publishes the compiled HTML5 VPAT 2.5 report, generates ecosystem-wide
 *        `/llms.txt`, `/llms-full.txt`, and `/SKILL.md` PLUS co-equal per-product
 *        `/<slug>/llms-full.txt` and `/<slug>/SKILL.md` specs across all 10
 *        Studio products, and writes `/sitemap.xml` & `/robots.txt`.
 * ============================================================================
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile, optimize } from '@tailwindcss/node';
import { Scanner } from '@tailwindcss/oxide';
import { createJiti } from 'jiti';
import astroConfig from '../astro.config.mjs';

// Resolve workspace paths relative to `raggiesoftstudio.com/www/scripts/build.mjs`.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const srcDir = path.join(projectRoot, 'src');
const publicDir = path.join(projectRoot, 'public');
const distDir = path.resolve(projectRoot, astroConfig.outDir || './dist');

// Locate companion workspace VPAT 2.5 HTML5 artifact for static bundling.
const vpatSourceCandidates = [
  path.resolve(
    projectRoot,
    '../../raggiesoft-assets/desktop-apps/windows/apps/delivery-studio/releases/v0.1.0/raggiesoft-delivery-studio-vpat-2.5.html'
  ),
  '/var/www/raggiesoft-assets/desktop-apps/windows/apps/delivery-studio/releases/v0.1.0/raggiesoft-delivery-studio-vpat-2.5.html',
  path.resolve(
    projectRoot,
    '../../raggiesoft-assets/desktop-apps/windows/apps/installer-studio/releases/v0.1.0/raggiesoft-installer-studio-installer-vpat-2.5.html'
  ),
  '/var/www/raggiesoft-assets/desktop-apps/windows/apps/installer-studio/releases/v0.1.0/raggiesoft-installer-studio-installer-vpat-2.5.html'
];

const INDEXNOW_KEY = '726167676965736f6674696e6465786e';

/**
 * Recursively copies all static files from `srcFolder` into `destFolder`
 * (used to copy `public/scripts/studio-ui.js` and `public/schemas/v1/*`).
 */
function copyDirectoryRecursive(srcFolder, destFolder) {
  if (!fs.existsSync(srcFolder)) return;
  fs.mkdirSync(destFolder, { recursive: true });
  for (const entry of fs.readdirSync(srcFolder, { withFileTypes: true })) {
    const fromPath = path.join(srcFolder, entry.name);
    const toPath = path.join(destFolder, entry.name);
    if (entry.isDirectory()) {
      copyDirectoryRecursive(fromPath, toPath);
    } else {
      fs.copyFileSync(fromPath, toPath);
    }
  }
}

/**
 * Compiles `src/styles/global.css` via Tailwind CSS v4 (`@tailwindcss/node`)
 * and minifies the generated CSS into `dist/assets/studio.css`.
 */
async function buildTailwindCss() {
  const cssInputPath = path.join(srcDir, 'styles', 'global.css');
  const rawCss = fs.readFileSync(cssInputPath, 'utf8');
  const compiler = await compile(rawCss, {
    base: path.dirname(cssInputPath),
    onDependency: () => {}
  });

  const scanner = new Scanner({
    sources: [
      { base: srcDir, pattern: '**/*.{ts,js,html}', negated: false },
      { base: publicDir, pattern: '**/*.js', negated: false },
      ...compiler.sources
    ]
  });

  const candidates = scanner.scan();
  const builtCss = compiler.build(candidates);
  const optimized = optimize(builtCss, { file: 'studio.css', minify: true });

  const assetsDir = path.join(distDir, 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });
  const headerComment =
    '/* RaggieSoft Studio 8-Product Ecosystem Portal — Compiled Tailwind CSS v4 (WCAG 2.2 AA Light & Dark) */\n';
  fs.writeFileSync(path.join(assetsDir, 'studio.css'), headerComment + optimized.code, 'utf8');
}

/**
 * Enforces SEO character caps, non-disparagement rules (zero competitor names),
 * B2B brand isolation, and zero banned AI-sparkle glyphs across rendered HTML.
 */
function verifyRenderedPageQa(route) {
  if (route.seoTitle.length > 60) {
    throw new Error(
      `[SEO QA FAIL] Route "${route.routePath}" <title> exceeds 60 chars (${route.seoTitle.length}): "${route.seoTitle}"`
    );
  }
  if (route.seoDescription.length > 155) {
    throw new Error(
      `[SEO QA FAIL] Route "${route.routePath}" <meta description> exceeds 155 chars (${route.seoDescription.length}): "${route.seoDescription}"`
    );
  }

  // Verify zero competitor names appear in any rendered page.
  const forbiddenCompetitorPattern =
    /\b(InstallShield|InstallAware|Advanced\s+Installer|WiX\s+Toolset|Inno\s+Setup|NSIS|Adobe\s+Acrobat|Articulate\s+360|MadCap\s+Flare|RoboHelp)\b/i;
  const compMatch = route.html.match(forbiddenCompetitorPattern);
  if (compMatch) {
    throw new Error(
      `[COMPETITOR GUARDRAIL FAIL] Route "${route.routePath}" mentions forbidden competitor "${compMatch[0]}"!`
    );
  }

  // Verify zero banned AI-shorthand glyphs or banned CYOA trademark phrases.
  if (
    /ph-[s]parkles?|ph-[m]agic-wand|fa-[s]parkles?|lucide-[s]parkles|\u2728|\bCYOA\b|Choose\s+Your\s+Own\s+Adventure/i.test(
      route.html
    )
  ) {
    throw new Error(
      `[GLYPH / TRADEMARK QA FAIL] Route "${route.routePath}" contains a banned shorthand glyph or CYOA phrase!`
    );
  }

  // Verify zero consumer network bar bleed or false corporate/DBA registration labels.
  if (/rs-network-bar|\bd\/b\/a\b|\bdba\b|raggiesoft\s+media\s+enterprise/i.test(route.html)) {
    throw new Error(
      `[BRAND / ENTITY QA FAIL] Route "${route.routePath}" contains consumer network bar or forbidden DBA/entity claim!`
    );
  }

  // Verify complete OpenGraph, Twitter Card, and valid Schema.org JSON-LD on every route!
  for (const requiredMeta of [
    'property="og:title"',
    'property="og:description"',
    'property="og:image"',
    'property="og:image:alt"',
    'name="twitter:card"',
    'name="twitter:image"',
    'rel="canonical"'
  ]) {
    if (!route.html.includes(requiredMeta)) {
      throw new Error(`[SEO / OG QA FAIL] Route "${route.routePath}" is missing ${requiredMeta}!`);
    }
  }
  const ldMatch = route.html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!ldMatch) {
    throw new Error(`[JSON-LD QA FAIL] Route "${route.routePath}" is missing application/ld+json!`);
  }
  const parsedLd = JSON.parse(ldMatch[1]);
  if (!parsedLd['@graph'] || !Array.isArray(parsedLd['@graph']) || parsedLd['@graph'].length < 4) {
    throw new Error(`[JSON-LD QA FAIL] Route "${route.routePath}" has an incomplete @graph!`);
  }
}

/**
 * Generates suite-wide `/llms.txt`, `/llms-full.txt`, and `/SKILL.md` PLUS
 * co-equal per-product `/<slug>/llms-full.txt` and `/<slug>/SKILL.md` specs
 * across all 10 RaggieSoft Studio products!
 */
function emitAiAndVpatArtifacts(releaseData, allProducts, publishedSchemas) {
  const origin = releaseData.siteOrigin;
  const s = releaseData.suite;

  // 1. Copy compiled HTML5 VPAT 2.5 report into `/vpat/...` and `/delivery-studio/vpat/...`
  const vpatSrc = vpatSourceCandidates.find((p) => fs.existsSync(p));
  if (vpatSrc) {
    for (const relDir of ['vpat', 'delivery-studio/vpat']) {
      const targetDir = path.join(distDir, relDir);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.copyFileSync(vpatSrc, path.join(targetDir, 'raggiesoft-delivery-studio-vpat-2.5.html'));
      fs.copyFileSync(vpatSrc, path.join(targetDir, 'raggiesoft-installer-studio-vpat-2.5.html'));
    }
  }

  // 2. Emit `/llms.txt` — Complete 8-Product RaggieSoft Studio Ecosystem Index (CC BY 4.0)
  const llmsTxt = [
    `# ${releaseData.brandName} — 8-Product Software Delivery, Accessibility & Documentation Ecosystem (${origin})`,
    '',
    `> Official enterprise & developer portal for **${releaseData.brandName}** (${releaseData.location}), an unincorporated personal software brand of Michael P. Ragsdale. RaggieSoft Studio is a cohesive family of 8 native Windows 11 x64 & ARM64 workstations and headless CI/CD compilers sharing plain-text Git manifests, zero outbound telemetry, offline ECDSA licensing, and compile-time WCAG 2.2 AA / Section 508 HTML5 VPAT 2.5 reporting.`,
    '',
    '## Core Ecosystem Pages',
    `- [RaggieSoft Studio Ecosystem Overview](${origin}/)`,
    `- [All 8 Studio Products & Comparison Matrix](${origin}/products)`,
    `- [Shared Static C++20, Switchable UI Shell & RaggieScript Architecture](${origin}/platform)`,
    `- [Studio Release & Download Center](${origin}/download)`,
    `- [Suite Executive & Procurement Brief (Why Switch)](${origin}/why-switch)`,
    `- [Trust, InfoSec, Air-Gap & SHA-256 Verification Center](${origin}/trust)`,
    `- [Suite & Per-Product Licensing Roadmap](${origin}/licensing)`,
    `- [Suite CLI, RaggieScript & 16 Open Schemas Hub](${origin}/docs)`,
    `- [About RaggieSoft Studio & Principal Architect](${origin}/about)`,
    `- [Sample Compiled HTML5 VPAT 2.5 Conformance Report](${origin}${s.sampleVpatLocalPath})`,
    '',
    '## Complete 8-Product RaggieSoft Studio Family (Co-Equal Product Routes & AI Specs)',
    ...allProducts.map(
      (p) =>
        `- [${p.name} (${p.status})](${origin}${p.route}) — IDE: \`${p.ideBinary}\`, CLI: \`${p.cliBinary}\`, Schema: \`${p.manifestExt}\` ([llms-full.txt](${origin}${p.route}/llms-full.txt) | [SKILL.md](${origin}${p.route}/SKILL.md))`
    ),
    '',
    '## Licensing & Governance (`/licensing`)',
    '- **6 Commercial Enterprise B2B Workstations** (`Delivery`, `Help`, `Accessibility`, `Document`, `Training`, `Localization Studio`): Proprietary commercial software governed by the **Common Paper Software License Agreement v1.1** (free non-production evaluation during pre-1.0 Open Technical Previews; 3-tier `Community` $0 / `Professional` / `Enterprise & CI/CD` per-product or full-suite licensing at v1.0 GA).',
    '- **2 Creator Workstations** (`Publishing Studio` & `Audio Studio`): 100% Free & Open Source under the **MIT License**.',
    '- **2 Companion Desktop Utilities** (`RaggieSoft Prism` `msiprism.exe` & `RaggieSoft Capsule` `rswsfx.exe`): 100% Free & Open Source under **MPL-2.0**.',
    '- **Runtime Stubs & Schemas**: Unmodified runtime binaries carry a royalty-free `REDIST` grant; all `/schemas/v1/*`, `/llms*.txt`, and `/SKILL.md` files are **CC BY 4.0**.',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf8');

  // 3. Emit `/llms-full.txt` — Suite-Wide Technical Compiler, Manifest & Schema Specification
  const llmsFullTxt = [
    `# ${releaseData.brandName} — Complete 8-Product Suite CLI, Manifest & Schema Specification`,
    '',
    'Specification License: CC BY 4.0 International.',
    `Target Platforms: ${s.platforms}`,
    `Enterprise & Procurement Contact: ${releaseData.contacts.primary}`,
    '',
    '## 1. Shared Headless CLI Flags Across Studio Compilers',
    '- `<compiler>.exe <project-manifest> --validate [--diagnostics=json]`',
    '- `<compiler>.exe <project-manifest> --emit-vpat` (emits ITI VPAT 2.5 INT HTML5 conformance report)',
    '- `<compiler>.exe --emit-ai-spec` (emits machine-readable CLI & manifest grammar)',
    '- `<compiler>.exe --license-status [--license-file=<path.rswlic>]`',
    '',
    '## 2. All 8 RaggieSoft Studio Products & Manifest Examples',
    ...allProducts.flatMap((p) => [
      `### ${p.name} (\`${origin}${p.route}\`)`,
      `- **Status:** ${p.status}`,
      `- **License:** ${p.licenseSummary}`,
      `- **IDE / Headless CLI:** \`${p.ideBinary}\` / \`${p.cliBinary}\``,
      `- **Manifest Extensions:** \`${p.manifestExt}\``,
      `- **Sample CLI Invocation:** \`${p.cliSampleCommand}\``,
      ...(p.hasPublicDownload && p.releaseInfo
        ? [
            `- **Primary Signed Download:** ${p.releaseInfo.primaryDownload.url} (SHA-256: \`${p.releaseInfo.primaryDownload.sha256}\`)`,
            `- **Offline Air-Gapped Download:** ${p.releaseInfo.offlineUniversalDownload.url} (SHA-256: \`${p.releaseInfo.offlineUniversalDownload.sha256}\`)`
          ]
        : []),
      '```ini',
      p.manifestSnippet,
      '```',
      ''
    ]),
    '## 3. Published Machine-Readable Schemas (`/schemas/v1/*`)',
    ...publishedSchemas.map((sc) => `- ${origin}${sc.path} — ${sc.productLabel}: ${sc.summary}`),
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'llms-full.txt'), llmsFullTxt, 'utf8');

  // 4. Emit umbrella `/SKILL.md` for the 10-product RaggieSoft Studio ecosystem
  const rootSkillMd = [
    '---',
    'name: raggiesoft-studio',
    'description: Author, validate (--validate --diagnostics=json), and compile plain-text manifests across all 8 RaggieSoft Studio Windows x64/ARM64 toolchains (Delivery, Help, Accessibility, Document, Training, Localization, Publishing, and Audio Studio) with automated WCAG 2.2 AA / Section 508 HTML5 VPAT 2.5 reporting.',
    '---',
    '',
    '# RaggieSoft Studio Ecosystem Agent Skill (`CC BY 4.0`)',
    '',
    'Use this skill whenever working with any of the 8 **RaggieSoft Studio** project manifest formats or headless CLI compilers:',
    '',
    ...allProducts.map(
      (p) =>
        `- **${p.name}** (\`${p.manifestExt}\` via \`${p.cliBinary}\`): See ${origin}${p.route}/SKILL.md and ${origin}${p.route}/llms-full.txt`
    ),
    '',
    '## Universal Agent Rules Across All 8 Studio Compilers',
    '1. Keep all Studio manifests in clean UTF-8 plain text; preserve `;` and `#` inline comments.',
    '2. Validate manifests non-interactively with `--validate --diagnostics=json` before packaging.',
    '3. Pass `--emit-vpat` to generate an HTML5 ITI VPAT 2.5 accessibility conformance report alongside deliverables.',
    '4. Import only documented OS, ISO, and open-source formats (`.msi`, `.msm`, `.slnx`, `.vcxproj`, `.vbp`, `.chm`, `.hlp`, `.pptx`, `.docx`, `.epub`, `.xlf`, `.resx`, `.md`).',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'SKILL.md'), rootSkillMd, 'utf8');

  // 5. Emit co-equal `/<slug>/llms-full.txt` & `/<slug>/SKILL.md` for ALL 10 Studio products!
  for (const prod of allProducts) {
    const prodDir = path.join(distDir, prod.slug);
    fs.mkdirSync(prodDir, { recursive: true });

    const prodLlmsTxt = [
      `# ${prod.name} — Technical CLI, Manifest & Compliance Specification`,
      '',
      `Part of the 8-Product **${releaseData.brandName}** Ecosystem (${origin}${prod.route})`,
      'Specification License: CC BY 4.0 International.',
      `Current Status: ${prod.status}`,
      `Software License: ${prod.licenseSummary}`,
      `Target Platforms: ${s.platforms}`,
      '',
      ...(prod.hasPublicDownload && prod.releaseInfo
        ? [
            '## Signed Public Evaluation Downloads',
            `- Universal Web Setup: ${prod.releaseInfo.primaryDownload.url} (SHA-256: ${prod.releaseInfo.primaryDownload.sha256})`,
            `- Air-Gapped Offline Setup: ${prod.releaseInfo.offlineUniversalDownload.url} (SHA-256: ${prod.releaseInfo.offlineUniversalDownload.sha256})`,
            `- Checksums Ledger: ${prod.releaseInfo.checksumsTxtUrl}`,
            ''
          ]
        : []),
      '## Binaries & Schemas',
      `- Visual Workstation IDE: \`${prod.ideBinary}\``,
      `- Headless CI/CD Compiler: \`${prod.cliBinary}\``,
      `- Runtime / Output Engine: \`${prod.runtimeBinaries}\``,
      `- Plain-Text Manifests: \`${prod.manifestExt}\``,
      `- Compliance Output: ${prod.complianceOutput}`,
      '',
      '## Core Capabilities',
      ...prod.capabilities.map((c) => `- **${c.title}:** ${c.description}`),
      '',
      `## Sample CLI & Manifest (\`${prod.manifestFileName}\`)`,
      '```bash',
      prod.cliSampleCommand,
      '```',
      '',
      '```ini',
      prod.manifestSnippet,
      '```',
      '',
      '## Published Schemas',
      ...prod.schemaLinks.map((lnk) => `- ${origin}${lnk}`),
      ''
    ].join('\n');

    const prodSkillMd = [
      '---',
      `name: raggiesoft-${prod.slug}`,
      `description: Author, validate, and compile ${prod.manifestExt} projects using ${prod.name} (${prod.cliBinary} & ${prod.ideBinary}) as part of the RaggieSoft Studio ecosystem.`,
      '---',
      '',
      `# ${prod.name} Agent Skill`,
      '',
      `Canonical Product Page: ${origin}${prod.route}`,
      `Complete Technical Spec: ${origin}${prod.route}/llms-full.txt`,
      '',
      '## Workflow',
      `1. Author or update \`${prod.manifestFileName}\` (\`${prod.manifestExt}\`) in UTF-8 plain text while preserving comments.`,
      `2. Run \`${prod.cliSampleCommand}\` in headless CI/CD or workstation terminals.`,
      `3. Inspect structured JSON diagnostics (\`--diagnostics=json\`) and verify generated HTML5 VPAT 2.5 compliance output.`,
      ''
    ].join('\n');

    fs.writeFileSync(path.join(prodDir, 'llms-full.txt'), prodLlmsTxt, 'utf8');
    fs.writeFileSync(path.join(prodDir, 'SKILL.md'), prodSkillMd, 'utf8');
  }
}

/**
 * Full static build pipeline (`npm run build`).
 */
async function buildSite() {
  const startedAt = Date.now();
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });

  // 1. Copy static `public/` assets (`scripts/studio-ui.js`, `schemas/v1/*`).
  copyDirectoryRecursive(publicDir, distDir);

  // 2. Compile Tailwind CSS v4 (`src/styles/global.css` -> `dist/assets/studio.css`).
  await buildTailwindCss();

  // Compute deterministic 10-char SHA-256 cache-busting query hashes so browsers
  // and CDN edges NEVER mix newly deployed HTML with an older cached stylesheet!
  const cssBytes = fs.readFileSync(path.join(distDir, 'assets', 'studio.css'));
  const cssHash = crypto.createHash('sha256').update(cssBytes).digest('hex').slice(0, 10);
  const jsPath = path.join(distDir, 'scripts', 'studio-ui.js');
  const jsHash = fs.existsSync(jsPath)
    ? crypto.createHash('sha256').update(fs.readFileSync(jsPath)).digest('hex').slice(0, 10)
    : cssHash;

  // 3. Load typed page generators & catalog via `jiti` and render every static HTML5 route.
  const jiti = createJiti(import.meta.url);
  const { renderAllStudioRoutes } = await jiti.import('../src/index.ts');
  const { getAllStudioProducts, PUBLISHED_STUDIO_SCHEMAS } = await jiti.import(
    '../src/data/studio-catalog.ts'
  );
  const releaseData = JSON.parse(
    fs.readFileSync(path.join(srcDir, 'data', 'release.json'), 'utf8')
  );

  const renderedRoutes = renderAllStudioRoutes();
  const allProducts = getAllStudioProducts();
  const indexableUrls = [];

  for (const rawRoute of renderedRoutes) {
    const versionedHtml = rawRoute.html
      .replace('href="/assets/studio.css"', `href="/assets/studio.css?v=${cssHash}"`)
      .replace('src="/scripts/studio-ui.js"', `src="/scripts/studio-ui.js?v=${jsHash}"`);
    const route = { ...rawRoute, html: versionedHtml };
    verifyRenderedPageQa(route);

    if (route.routePath === '/404') {
      fs.writeFileSync(path.join(distDir, '404.html'), route.html, 'utf8');
      continue;
    }

    const outFile =
      route.routePath === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.routePath.replace(/^\//, ''), 'index.html');
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, route.html, 'utf8');

    if (!route.noIndex) {
      indexableUrls.push({
        loc:
          route.routePath === '/'
            ? `${releaseData.siteOrigin}/`
            : `${releaseData.siteOrigin}${route.routePath}`,
        img: route.ogImageUrl,
        title: route.seoTitle
      });
    }
  }

  // 4. Emit VPAT 2.5 HTML5, `/llms.txt`, `/llms-full.txt`, `/SKILL.md`, and per-product AI specs.
  emitAiAndVpatArtifacts(releaseData, allProducts, PUBLISHED_STUDIO_SCHEMAS);

  // 5. Emit image-enriched `sitemap.xml`, `robots.txt`, `site.webmanifest`, `humans.txt`, and IndexNow verification file.
  const escapeXml = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  const lastmod = releaseData.suite.lastUpdated;
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...indexableUrls.map(
      (u) =>
        `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <image:image>\n      <image:loc>${escapeXml(u.img)}</image:loc>\n      <image:title>${escapeXml(u.title)}</image:title>\n    </image:image>\n  </url>`
    ),
    '</urlset>',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    '',
    '# AI Search & Coding Agent Discovery (8-Product RaggieSoft Studio Ecosystem):',
    `# Ecosystem Summary: ${releaseData.siteOrigin}/llms.txt`,
    `# Complete Suite Spec: ${releaseData.siteOrigin}/llms-full.txt`,
    `# Ecosystem Agent Skill: ${releaseData.siteOrigin}/SKILL.md`,
    `Sitemap: ${releaseData.siteOrigin}/sitemap.xml`,
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

  const webManifest = JSON.stringify(
    {
      name: 'RaggieSoft Studio — 8-Product Delivery, Accessibility & Documentation Suite',
      short_name: 'RaggieSoft Studio',
      description:
        'Eight integrated Windows x64/ARM64 workstations and headless CI/CD compilers for software delivery, launchpads, WCAG 2.2 AA & PDF/UA-1 compliance, SCORM training, offline F1 help, localization, and digital publishing.',
      start_url: '/',
      display: 'standalone',
      background_color: '#020617',
      theme_color: '#1d4ed8',
      icons: [
        {
          src: releaseData.suite.logoSvgUrl,
          sizes: 'any',
          type: 'image/svg+xml'
        }
      ]
    },
    null,
    2
  );
  fs.writeFileSync(path.join(distDir, 'site.webmanifest'), webManifest + '\n', 'utf8');

  const humansTxt = [
    '/* TEAM */',
    'Author & Systems Architect: Michael P. Ragsdale',
    'Brand: RaggieSoft Studio (Unincorporated Personal Software Brand)',
    'Contact: info@raggiesoftstudio.com (English / en-US correspondence only)',
    'Location: Norfolk, Virginia, USA',
    '',
    '/* ECOSYSTEM */',
    `Suite: ${releaseData.suite.name} (8 Native Windows x64 & ARM64 Workstations & Compilers)`,
    'Products: Delivery Studio, Help Studio, Accessibility Studio, Document Studio, Training Studio, Localization Studio, Publishing Studio (MIT), Audio Studio (MIT)',
    'Standards: WCAG 2.2 Level AA, Revised Section 508, ISO 14289-1 (PDF/UA-1), EN 301 549, ITI VPAT 2.5 INT, Schema.org JSON-LD, OpenGraph, llms.txt',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'humans.txt'), humansTxt, 'utf8');
  fs.writeFileSync(path.join(distDir, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, 'utf8');

  const elapsedMs = Date.now() - startedAt;
  console.log(
    `[raggiesoftstudio.com] Built ${renderedRoutes.length} static routes + Tailwind CSS v4 + VPAT 2.5 + 8-product AI specs in ${elapsedMs}ms -> ./dist`
  );
}

/**
 * Optional zero-dependency local HTTP preview server (`npm run preview` / `npm run dev`).
 */
function serveDistLocally(port = 4340) {
  const mimeMap = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.md': 'text/markdown; charset=utf-8',
    '.ebnf': 'text/plain; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.svg': 'image/svg+xml'
  };

  const server = http.createServer((req, res) => {
    const reqUrl = (req.url || '/').split('?')[0];
    const cleanPath = reqUrl === '/' ? '/index.html' : reqUrl.replace(/\/$/, '');
    const candidates = [
      path.join(distDir, cleanPath),
      path.join(distDir, `${cleanPath}.html`),
      path.join(distDir, cleanPath, 'index.html')
    ];
    const found = candidates.find((p) => fs.existsSync(p) && fs.statSync(p).isFile());
    if (!found) {
      const err404 = path.join(distDir, '404.html');
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(fs.existsSync(err404) ? fs.readFileSync(err404) : '404 Not Found');
      return;
    }
    const ext = path.extname(found).toLowerCase();
    res.writeHead(200, { 'Content-Type': mimeMap[ext] || 'application/octet-stream' });
    res.end(fs.readFileSync(found));
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`[raggiesoftstudio.com] Local preview running at http://127.0.0.1:${port}`);
  });
}

await buildSite();
if (process.argv.includes('--serve')) {
  serveDistLocally(4340);
}
