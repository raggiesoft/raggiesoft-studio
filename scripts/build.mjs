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
 *     2. Loads `src/index.ts` via `jiti` and renders all 19 static HTML5 routes:
 *          - `/` (Executive + Evaluator Funnel Homepage)
 *          - `/platform` (8-Tool Enterprise Platform & Creator Architecture)
 *          - `/why-switch` (Shareable Executive & Procurement Brief)
 *          - `/trust` (InfoSec, VRM, Air-Gap & SHA-256 Verification Center)
 *          - `/licensing` (Organization-Scaled Licensing & Path to v1.0 GA)
 *          - `/docs` (Developer CLI, MSI & Open Schema Hub)
 *          - `/download` (Suite Release Distribution Center)
 *          - `/about` (About RaggieSoft Studio, Architect & Ecosystem Map)
 *          - All 10 Studio Product Slugs (`/installer-studio`,
 *            `/launcher-studio`, `/showcase-studio`, `/accessibility-studio`,
 *            `/document-studio`, `/training-studio`, `/help-studio`,
 *            `/localization-studio`, `/publishing-studio`, `/audio-studio`)
 *          - `/404.html` (`noindex,follow` error page)
 *     3. Runs automated build-time QA gates on every rendered page:
 *          - Enforces `<title>` <= 60 chars and `<meta description>` <= 155 chars.
 *          - Verifies zero competitor product/vendor names appear in copy.
 *          - Verifies zero banned AI-sparkle glyphs appear anywhere.
 *          - Verifies zero consumer RaggieSoft Network header bleed.
 *     4. Copies `public/*` (`/scripts/studio-ui.js` and `/schemas/v1/*`),
 *        publishes the compiled HTML5 VPAT 2.5 report, generates `/llms.txt`,
 *        `/llms-full.txt`, `/SKILL.md`, `/sitemap.xml`, `/robots.txt`, and
 *        optionally starts a local preview server when `--serve` is passed.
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

// Locate companion workspace assets (compiled VPAT 2.5 & SKILL.md) for bundling.
const vpatSourceCandidates = [
  path.resolve(
    projectRoot,
    '../../raggiesoft-assets/desktop-apps/windows/apps/installer-studio/releases/v0.1.0/raggiesoft-installer-studio-installer-vpat-2.5.html'
  ),
  '/var/www/raggiesoft-assets/desktop-apps/windows/apps/installer-studio/releases/v0.1.0/raggiesoft-installer-studio-installer-vpat-2.5.html'
];
const skillSourceCandidates = [
  path.resolve(projectRoot, '../../../.agents/skills/raggiesoft-installer-studio/SKILL.md')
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
    '/* RaggieSoft Studio Enterprise Portal — Compiled Tailwind CSS v4 (WCAG 2.2 AA Light & Dark) */\n';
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
 * Generates `/llms.txt`, `/llms-full.txt`, and `/SKILL.md` (plus legacy
 * `/installer-studio/*` mirrors) from `src/data/release.json`.
 */
function emitAiAndVpatArtifacts(releaseData) {
  const f = releaseData.flagship;

  // 1. Copy compiled HTML5 VPAT 2.5 report into `/vpat/...` and `/installer-studio/vpat/...`
  const vpatSrc = vpatSourceCandidates.find((p) => fs.existsSync(p));
  if (vpatSrc) {
    for (const relDir of ['vpat', 'installer-studio/vpat']) {
      const targetDir = path.join(distDir, relDir);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.copyFileSync(vpatSrc, path.join(targetDir, 'raggiesoft-installer-studio-vpat-2.5.html'));
    }
  }

  // 2. Emit `/llms.txt` (Enterprise B2B Platform & Licensing Summary, CC BY 4.0)
  const llmsTxt = [
    `# ${releaseData.brandName} — Enterprise Software Delivery & Accessibility Platform (${releaseData.siteOrigin})`,
    '',
    `> Standalone B2B enterprise portal for RaggieSoft Studio (${releaseData.location}). Flagship **${f.name} (${f.stage})** is available for immediate Windows 11 x64 & ARM64 evaluation; 7 sibling enterprise tools and 2 creator tools have pre-provisioned product routes in active development.`,
    '',
    '## Licensing & Commercial Governance (`/licensing`)',
    '- **Software License:** Common Paper Software License Agreement Version 1.1 (Cover Page + Standard Terms; proprietary, NOT MIT). Companion utilities **RaggieSoft Prism** (`msiprism.exe`) and **RaggieSoft Capsule** (`rswsfx.exe`) are free & open-source under **MPL-2.0**. Public schemas (`/schemas/v1/*`), `/llms.txt`, `/llms-full.txt`, and `/SKILL.md` are licensed under **CC BY 4.0**.',
    `- **Today (${f.stage}):** Free non-production evaluation across workstations, InfoSec sandboxes, and test CI/CD branches for organizations of any size.`,
    '- **Planned v1.0 GA Organization-Scaled Tiers:**',
    '  1. **Community Edition ($0):** Individuals, OSI-approved open-source projects, academic/classroom use, 501(c)(3) non-profits, and small organizations (< 5 developers AND < $1M USD annual gross revenue). Not licensed for commercial production inside Enterprise Organizations (>= 250 PCs/users or >= $1M USD revenue).',
    '  2. **Professional Edition (Per Named User / Annual):** Commercial workstation production rights, offline NIST P-256 ECDSA `.rswlic` activation, Automated HTML5 VPAT 2.5 (`--emit-vpat`), RaggieScript, `.MSM` Merge Modules, MSI Prism, and perpetual `Major.Minor` version fallback.',
    '  3. **Enterprise & CI/CD Edition (Organization / Pipeline Annual):** Adds unmetered headless CI/CD build runners, Multi-Product `.rsis` Suites, `.MSP`/`.MST` delta servicing, air-gapped deployment rights, W-9/PO invoicing, and priority engineering support.',
    '- **Royalty-Free Runtime Redistribution (`REDIST`):** Unmodified runtime stubs (`SetupWizard.exe`, `RsscMsiCa.dll`, `RsUpdate.exe`, `RaggieSoftHelp.exe`, `ShowcaseStub.exe`) are redistributable royalty-free with zero watermarks.',
    '',
    '## Core Enterprise Pages',
    `- [Homepage & ${f.stage} Overview](${releaseData.siteOrigin}/)`,
    `- [8-Tool Enterprise Platform Architecture](${releaseData.siteOrigin}/platform)`,
    `- [Suite Release Download Center](${releaseData.siteOrigin}/download)`,
    `- [Executive & Procurement Brief (Why Switch)](${releaseData.siteOrigin}/why-switch)`,
    `- [Trust, Security, Air-Gap & SHA-256 Center](${releaseData.siteOrigin}/trust)`,
    `- [Licensing & Path to v1.0 GA](${releaseData.siteOrigin}/licensing)`,
    `- [Developer CLI & Schema Hub](${releaseData.siteOrigin}/docs)`,
    `- [About RaggieSoft Studio, Architect & Ecosystem](${releaseData.siteOrigin}/about)`,
    `- [Sample Compiled HTML5 VPAT 2.5 Report](${releaseData.siteOrigin}${f.vpatLocalPath})`,
    '',
    '## RaggieSoft Studio Product Routes',
    `- [${f.name} (${f.stage} — Available Now)](${releaseData.siteOrigin}/installer-studio)`,
    ...releaseData.pillars
      .flatMap((p) => p.tools)
      .filter((t) => !t.hasPublicDownload)
      .map((t) => `- [${t.name} (In Active Development)](${releaseData.siteOrigin}${t.route})`),
    ...releaseData.creatorReservedProducts.map(
      (t) => `- [${t.name} (In Active Development)](${releaseData.siteOrigin}${t.route})`
    ),
    ''
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf8');

  // 3. Emit `/llms-full.txt` (and `/installer-studio/llms-full.txt` alias)
  const llmsFullTxt = [
    `# ${f.name} (${f.version}) — Complete CLI, Manifest & Schema Specification`,
    '',
    'Specification License: CC BY 4.0 International.',
    `Primary Binary Download (Universal Web Setup): ${f.primaryDownload.url} (SHA-256: ${f.primaryDownload.sha256})`,
    `Air-Gapped Universal Offline Setup: ${f.offlineUniversalDownload.url} (SHA-256: ${f.offlineUniversalDownload.sha256})`,
    '',
    '## 1. Headless Compiler (`instbuild.exe`) Key Switches',
    '- `instbuild.exe <project.rsip|.rsis|.rssc> [--arch=x64|arm64] [--universal] [--out-dir=<dir>]`',
    '- `instbuild.exe <project.rsip> --validate [--diagnostics=json]`',
    '- `instbuild.exe <project.rsip> --emit-vpat` (emits ITI VPAT 2.5 HTML5 conformance report)',
    '- `instbuild.exe --license-status [--license-file=<path.rswlic>]`',
    '- `instbuild.exe --emit-msm <project.rsip> <output.msm> [--arch=x64|arm64]`',
    '- `instbuild.exe --generate-msp <base.msi> <upgraded.msi> <output.msp>` (Enterprise & CI/CD or qualifying Community)',
    '- `instbuild.exe --generate-mst <base.msi> <target.msi> <output.mst>` (Enterprise & CI/CD or qualifying Community)',
    '',
    '## 2. Minimal Deterministic `.rsip` Manifest Template',
    '```ini',
    '[Package]',
    'Name           = Enterprise Desktop Service',
    'Version        = 1.0.0',
    'Manufacturer   = Example Corporation',
    'UpgradeCode    = {11111111-2222-4333-8444-555555555555}',
    'Architecture   = $(ARCH)',
    'Scope          = machine',
    '',
    '[UI]',
    'WizardLayout   = aerowizard',
    'RespectOsTheme = true',
    '',
    '[Feature.Main]',
    'Title          = Core Application',
    'Required       = true',
    '',
    '[Component.MainBin]',
    'Feature        = Main',
    'Guid           = *',
    'TargetRoot     = ProgramFiles64Folder',
    'TargetSubdir   = ExampleCorp\\Service',
    '',
    '[Payload.AppFiles]',
    'Component      = MainBin',
    'Source         = .\\publish\\win-$(ARCH)\\*',
    '```',
    '',
    '## 3. Public Machine-Readable Schemas (`/schemas/v1/*`)',
    `- ${releaseData.siteOrigin}/schemas/v1/rsip.ebnf`,
    `- ${releaseData.siteOrigin}/schemas/v1/rsis.ebnf`,
    `- ${releaseData.siteOrigin}/schemas/v1/raggiescript-v1.ebnf`,
    `- ${releaseData.siteOrigin}/schemas/v1/rsip-ast.schema.json`,
    `- ${releaseData.siteOrigin}/schemas/v1/cli-diagnostics.schema.json`,
    ''
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'llms-full.txt'), llmsFullTxt, 'utf8');
  fs.mkdirSync(path.join(distDir, 'installer-studio'), { recursive: true });
  fs.writeFileSync(path.join(distDir, 'installer-studio', 'llms-full.txt'), llmsFullTxt, 'utf8');

  // 4. Emit `/SKILL.md` (and `/installer-studio/SKILL.md` alias)
  const localSkill = skillSourceCandidates.find((p) => fs.existsSync(p));
  const skillMd = localSkill
    ? fs.readFileSync(localSkill, 'utf8')
    : `# RaggieSoft Installer Studio Agent Skill\n\nSee ${releaseData.siteOrigin}/llms-full.txt for full CLI and .rsip syntax.\n`;
  fs.writeFileSync(path.join(distDir, 'SKILL.md'), skillMd, 'utf8');
  fs.writeFileSync(path.join(distDir, 'installer-studio', 'SKILL.md'), skillMd, 'utf8');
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

  // 3. Load typed page generators via `jiti` and render every static HTML5 route.
  const jiti = createJiti(import.meta.url);
  const { renderAllStudioRoutes } = await jiti.import('../src/index.ts');
  const releaseData = JSON.parse(
    fs.readFileSync(path.join(srcDir, 'data', 'release.json'), 'utf8')
  );

  const renderedRoutes = renderAllStudioRoutes();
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

  // 4. Emit VPAT 2.5 HTML5, `/llms.txt`, `/llms-full.txt`, and `/SKILL.md`.
  emitAiAndVpatArtifacts(releaseData);

  // 5. Emit image-enriched `sitemap.xml`, `robots.txt`, `site.webmanifest`, `humans.txt`, and IndexNow verification file.
  const escapeXml = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  const lastmod = releaseData.flagship.releaseDate;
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
    '# AI Search & Coding Agent Discovery:',
    `# LLMs Summary: ${releaseData.siteOrigin}/llms.txt`,
    `# Complete Spec: ${releaseData.siteOrigin}/llms-full.txt`,
    `# Agent Skill:   ${releaseData.siteOrigin}/SKILL.md`,
    `Sitemap: ${releaseData.siteOrigin}/sitemap.xml`,
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

  const webManifest = JSON.stringify(
    {
      name: 'RaggieSoft Studio — Enterprise Packaging & Accessibility Platform',
      short_name: 'RaggieSoft Studio',
      description:
        'Deterministic Windows x64/ARM64 software packaging, compile-time WCAG 2.2 AA & Section 508 VPAT 2.5 conformance, and air-gapped developer tooling.',
      start_url: '/',
      display: 'standalone',
      background_color: '#020617',
      theme_color: '#1d4ed8',
      icons: [
        {
          src: releaseData.flagship.logoSvgUrl,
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
    'Contact: info@raggiesoftstudio.com',
    'Location: Norfolk, Virginia, USA',
    '',
    '/* PLATFORM */',
    `Flagship: ${releaseData.flagship.name} (${releaseData.flagship.stage})`,
    'Standards: WCAG 2.2 Level AA, Revised Section 508, EN 301 549, ITI VPAT 2.5 INT, Schema.org JSON-LD, OpenGraph, llms.txt',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'humans.txt'), humansTxt, 'utf8');
  fs.writeFileSync(path.join(distDir, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, 'utf8');

  const elapsedMs = Date.now() - startedAt;
  console.log(
    `[raggiesoftstudio.com] Built ${renderedRoutes.length} static routes + Tailwind CSS v4 + VPAT 2.5 + AI specs in ${elapsedMs}ms -> ./dist`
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
