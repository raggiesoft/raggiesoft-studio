#!/usr/bin/env node
/**
 * @license MIT
 * ============================================================================
 * scripts/prerender.mjs — Static Site Generator, OpenGraph, AI Spec & VPAT Publisher
 * Property: https://raggiesoftstudio.com (RaggieSoft Studio Suite Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL NODE.JS SSG BUILD SCRIPT):
 *   What does this script do at the end of `npm run build`?
 *     1. Compiles `src/entry-server.ts` into `.ssr-temp/` via Vite so Node.js
 *        can execute our TypeScript route renderers cleanly.
 *     2. Pre-renders all Suite-level and `/installer-studio/*` routes defined
 *        in `STUDIO_ROUTES` (`/`, `/launcher-studio`, `/showcase-studio`,
 *        `/installer-studio`, `/installer-studio/editions`,
 *        `/installer-studio/screenshots`, `/installer-studio/roadmap`,
 *        `/installer-studio/docs`, `/installer-studio/faq`,
 *        `/installer-studio/changelog`, `/installer-studio/vpat`,
 *        `/installer-studio/accessibility`, and `/installer-studio/security`)
 *        PLUS `/404.html` into static HTML5!
 *     3. Enforces `<= 60` character `<title>` and `<= 155` character
 *        `<meta description>`, emits OpenGraph + Twitter Card tags and
 *        Schema.org `SoftwareApplication` / `ItemList` JSON-LD.
 *     4. Publishes `/installer-studio/docs/<topicId>` chapters directly from
 *        `desktop-apps/installer-studio/help/raggiesoft.installer-studio/`,
 *        copies `llms-full.txt`, `SKILL.md`, `ROADMAP.md`, and VPAT 2.5 HTML5
 *        into both `/installer-studio/*` and `/` for zero broken bookmarks,
 *        and emits a comprehensive Suite-Wide `/llms.txt` indexing all 4
 *        RaggieSoft Studio tools!
 *     5. Mounts the pre-compiled IBM Carbon Design System Accessibility Studio
 *        sub-portal (`subdomains/a11y/dist`) under `dist/accessibility-studio/`,
 *        and emits `dist/sitemap.xml`, `dist/robots.txt`, and IndexNow!
 * ============================================================================
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Resolve workspace paths relative to `raggiesoftstudio.com/www/scripts/prerender.mjs`.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const ssrDir = path.join(projectRoot, '.ssr-temp');
const installerStudioRoot = path.resolve(projectRoot, '../../../desktop-apps/installer-studio');
const trainingStudioRoot = path.resolve(projectRoot, '../../../desktop-apps/training-studio');
const helpStudioRoot = path.resolve(projectRoot, '../../../desktop-apps/help-studio');
const showcaseStudioRoot = path.resolve(projectRoot, '../../../desktop-apps/showcase-studio');
const publishingStudioRoot = path.resolve(projectRoot, '../../../desktop-apps/publishing-studio');
const publishingSkillsDir = path.resolve(projectRoot, '../../../.agents/skills/raggiesoft-publishing-studio');
const workspaceLlmsDir = path.resolve(projectRoot, '../../../llms');
const a11yDistDir = path.resolve(projectRoot, '../../raggiesoft.com/subdomains/a11y/dist');

/**
 * Recursively copies a pre-built sub-application directory (such as the IBM Carbon
 * Design System Accessibility Studio bundle from `subdomains/a11y/dist`) into
 * `dist/accessibility-studio/`, skipping root-only crawler manifests (`robots.txt`,
 * `sitemap.xml`, and the IndexNow key file) that belong exclusively at `dist/`!
 */
function copyDirRecursive(srcDir, destDir, skipNames = new Set()) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (skipNames.has(entry.name)) continue;
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath, skipNames);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Canonical production origin, OpenGraph imagery, favicon, and IndexNow verification key.
const SITE_ORIGIN = 'https://raggiesoftstudio.com';
const BOXES_CDN_BASE = 'https://assets.raggiesoft.com/raggiesoft-studio/boxes';
const SUITE_OG_IMAGE = `${BOXES_CDN_BASE}/og-raggiesoft-studio-suite.jpg`;
const INSTALLER_OG_IMAGE = `${BOXES_CDN_BASE}/og-installer-studio.jpg`;
const A11Y_OG_IMAGE = `${BOXES_CDN_BASE}/og-accessibility-studio.jpg`;
const TRAINING_OG_IMAGE = `${BOXES_CDN_BASE}/og-training-studio.jpg`;
const HELP_OG_IMAGE = `${BOXES_CDN_BASE}/og-help-studio.jpg`;
const DOCUMENT_OG_IMAGE = `${BOXES_CDN_BASE}/og-document-studio.jpg`;
const LOCALIZATION_OG_IMAGE = `${BOXES_CDN_BASE}/og-localization-studio.jpg`;
const LAUNCHER_OG_IMAGE = `${BOXES_CDN_BASE}/og-launcher-studio.jpg`;
const SHOWCASE_OG_IMAGE = `${BOXES_CDN_BASE}/og-showcase-studio.jpg`;
const PUBLISHING_OG_IMAGE = `${BOXES_CDN_BASE}/og-publishing-studio.jpg`;
const AUDIO_OG_IMAGE = `${BOXES_CDN_BASE}/og-audio-studio.jpg`;
const FAVICON_SVG = 'https://assets.raggiesoft.com/raggiesoft-studio/logo/raggiesoft-studio-logo.svg';
const INDEXNOW_KEY = '726167676965736f6674696e6465786e';

/**
 * Escapes `<`, `>`, `&`, and `"` so dynamic strings inside HTML attributes and
 * `<title>` tags can never break HTML5 syntax or introduce markup injection.
 */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Truncates long strings cleanly on a word boundary so auto-generated chapter
 * `<title>` (`<= 60`) and `<meta description>` (`<= 155`) tags always pass SEO gates.
 */
function truncateClean(text, maxLen) {
  const s = String(text).trim();
  if (s.length <= maxLen) return s;
  return s.slice(0, maxLen - 1).replace(/\s+\S*$/, '').trim() + '…';
}

/**
 * Extracts inner `<body>...</body>` HTML from offline help topics, strips raw HTML
 * comments (so `--` inside source teaching headers never trips strict web validators),
 * rewrites any root `/docs` references to `/installer-studio/docs`, and removes the
 * duplicate bottom `<blockquote>` Fictitious Disclaimer (already rendered in `<footer>`).
 */
function extractBodyInnerHtml(rawTopicHtml) {
  const bodyMatch = rawTopicHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyHtml = bodyMatch ? bodyMatch[1] : rawTopicHtml;
  return bodyHtml
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/href="\/docs(?=\/|#|"|$)/g, 'href="/installer-studio/docs')
    .replace(/<hr\s*\/?>\s*<blockquote>\s*Fictitious Persons[\s\S]*?<\/blockquote>/i, '')
    .trim();
}

/**
 * Selects route-appropriate 1200x630 3D boxed-software OpenGraph artwork and alt text
 * across the RaggieSoft Studio Suite (`/`, `/installer-studio/*`, `/launcher-studio`, `/showcase-studio`).
 */
function resolveOgMedia(routePath) {
  if (routePath === '/training-studio') {
    return {
      url: TRAINING_OG_IMAGE,
      mime: 'image/jpeg',
      width: '1200',
      height: '630',
      alt: '3D boxed software showcase of RaggieSoft Training Studio — Bandwidth-Proof WCAG 2.2 AA SCORM 1.2 and 2004 Courseware Compiler.'
    };
  }
  if (routePath === '/help-studio') {
    return {
      url: HELP_OG_IMAGE,
      mime: 'image/jpeg',
      width: '1200',
      height: '630',
      alt: '3D boxed software showcase of RaggieSoft Help Studio — Modern Offline F1 Help and Turnkey HTML Help .CHM Migration.'
    };
  }
  if (routePath === '/document-studio') {
    return {
      url: DOCUMENT_OG_IMAGE,
      mime: 'image/jpeg',
      width: '1200',
      height: '630',
      alt: '3D boxed software showcase of RaggieSoft Document Studio — Deterministic ISO 14289-1 Tagged PDF/UA-1 and Section 508 Compiler.'
    };
  }
  if (routePath === '/localization-studio') {
    return {
      url: LOCALIZATION_OG_IMAGE,
      mime: 'image/jpeg',
      width: '1200',
      height: '630',
      alt: '3D boxed software showcase of RaggieSoft Localization Studio — Multilingual .RESX, XLIFF, and WebVTT Compliance IDE.'
    };
  }
  if (routePath === '/launcher-studio') {
    return {
      url: LAUNCHER_OG_IMAGE,
      mime: 'image/jpeg',
      width: '1200',
      height: '630',
      alt: '3D boxed software showcase of RaggieSoft Launcher Studio — Custom Desktop App Hubs and Static-CDN Delta Updaters for Windows 11 x64 and ARM64.'
    };
  }
  if (routePath === '/showcase-studio') {
    return {
      url: SHOWCASE_OG_IMAGE,
      mime: 'image/jpeg',
      width: '1200',
      height: '630',
      alt: '3D boxed software showcase of RaggieSoft Showcase Studio — 1990s Painted .BMP CD-ROM Menus with WCAG 2.2 AA Safeguards and Modern Windows 11 FluentMica Launchpads.'
    };
  }
  if (routePath === '/publishing-studio') {
    return {
      url: PUBLISHING_OG_IMAGE,
      mime: 'image/jpeg',
      width: '1200',
      height: '630',
      alt: '3D boxed software showcase of RaggieSoft Publishing Studio v1.0.1 — Literary and Story Crossroads Interactive Novel IDE and Bring-Your-Own Authenticode Packager.'
    };
  }
  if (routePath === '/audio-studio') {
    return {
      url: AUDIO_OG_IMAGE,
      mime: 'image/jpeg',
      width: '1200',
      height: '630',
      alt: '3D boxed software showcase of RaggieSoft Audio Studio — Visual Waveform Timed Lyrics, Booklet Designer, and HQ Album Add-On Packager for The Listening Room.'
    };
  }
  if (routePath === '/press' || routePath === '/installer-studio' || routePath.startsWith('/installer-studio/')) {
    return {
      url: INSTALLER_OG_IMAGE,
      mime: 'image/jpeg',
      width: '1200',
      height: '630',
      alt: '3D boxed software showcase of RaggieSoft Installer Studio v1.0.0 GA — Install Without Limits (Zero-Dependency Win32 C++20 for Windows 11 x64 and ARM64).'
    };
  }
  return {
    url: SUITE_OG_IMAGE,
    mime: 'image/jpeg',
    width: '1200',
    height: '630',
    alt: '3D Collector’s Edition boxed software showcase of RaggieSoft Studio Suite — Ten Cohesive Windows 11 Developer, Compliance, and Creator Publishing Tools.'
  };
}

/**
 * Builds `<head>` metadata (strictly validated `<title>`, `<meta name="description">`,
 * canonical URL, OpenGraph, Twitter Card, and Schema.org JSON-LD without comments).
 */
function buildSeoHead({ seoTitle, seoDescription, canonicalUrl, routePath = '/', noindex = false }) {
  if (seoTitle.length > 60) {
    throw new Error(`SEO Title exceeds 60 chars (${seoTitle.length}): "${seoTitle}"`);
  }
  if (seoDescription.length > 155) {
    throw new Error(`SEO Description exceeds 155 chars (${seoDescription.length}): "${seoDescription}"`);
  }

  const ogMedia = resolveOgMedia(routePath);
  const robots = noindex ? 'noindex,follow' : 'index,follow';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_ORIGIN}/installer-studio#software`,
        name: 'RaggieSoft Installer Studio',
        alternateName: 'Install Without Limits',
        url: `${SITE_ORIGIN}/installer-studio`,
        image: INSTALLER_OG_IMAGE,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Windows 11 (x64, ARM64)',
        softwareVersion: '1.0.0',
        license: 'https://opensource.org/licenses/MIT',
        author: {
          '@type': 'Person',
          name: 'Michael P. Ragsdale',
          url: 'https://michaelpragsdale.com'
        },
        offers: {
          '@type': 'Offer',
          name: 'Community Edition (Free — 100% Architect Parity) & Commercial Editions',
          price: '0',
          priceCurrency: 'USD'
        }
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_ORIGIN}/accessibility-studio#software`,
        name: 'RaggieSoft Accessibility Studio',
        url: `${SITE_ORIGIN}/accessibility-studio`,
        image: A11Y_OG_IMAGE,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Windows 11 (x64, ARM64)',
        softwareVersion: '1.0.1',
        license: 'https://opensource.org/licenses/MIT',
        author: {
          '@type': 'Person',
          name: 'Michael P. Ragsdale',
          url: 'https://michaelpragsdale.com'
        }
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        url: `${SITE_ORIGIN}/`,
        name: 'RaggieSoft Studio'
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: seoTitle,
        description: seoDescription,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        about: { '@id': `${SITE_ORIGIN}/installer-studio#software` }
      }
    ]
  };

  return [
    `<title>${escapeHtml(seoTitle)}</title>`,
    `<meta name="description" content="${escapeHtml(seoDescription)}" />`,
    `<meta name="robots" content="${robots}" />`,
    ...(noindex ? [] : [`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`]),
    `<link rel="llms-txt" href="${SITE_ORIGIN}/llms.txt" />`,
    `<link rel="icon" type="image/svg+xml" href="${escapeHtml(FAVICON_SVG)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="RaggieSoft Studio" />`,
    `<meta property="og:title" content="${escapeHtml(seoTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(seoDescription)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogMedia.url)}" />`,
    `<meta property="og:image:type" content="${escapeHtml(ogMedia.mime)}" />`,
    `<meta property="og:image:width" content="${escapeHtml(ogMedia.width)}" />`,
    `<meta property="og:image:height" content="${escapeHtml(ogMedia.height)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(ogMedia.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seoTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seoDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogMedia.url)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(ogMedia.alt)}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  ].join('\n    ');
}

/**
 * Writes a pre-rendered HTML5 string to both `<dist>/<subPath>/index.html` AND
 * `<dist>/<subPath>.html` (handling nested paths like `installer-studio/screenshots`
 * automatically by creating parent directories first!).
 */
function writeStaticRouteHtml(routePath, finalHtml) {
  if (routePath === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), finalHtml, 'utf8');
    return;
  }
  const relClean = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const folderPath = path.join(distDir, relClean);
  const htmlFilePath = path.join(distDir, `${relClean}.html`);
  fs.mkdirSync(folderPath, { recursive: true });
  fs.mkdirSync(path.dirname(htmlFilePath), { recursive: true });
  fs.writeFileSync(path.join(folderPath, 'index.html'), finalHtml, 'utf8');
  fs.writeFileSync(htmlFilePath, finalHtml, 'utf8');
}

/**
 * Generates the Suite-Wide `/llms.txt` index at `https://raggiesoftstudio.com/llms.txt`
 * introducing all 4 RaggieSoft Studio developer tools while linking directly to
 * Installer Studio's compiler-emitted `/installer-studio/llms.txt` & `/installer-studio/llms-full.txt`.
 */
function buildSuiteOverviewLlmsTxt() {
  return [
    '# RaggieSoft Studio — Native Windows 11 Developer, Packaging & Compliance Suite',
    '',
    '> Canonical Portal: https://raggiesoftstudio.com',
    '> AI Capability & MCP Map: https://raggiesoftstudio.com/agents.json',
    '> Formal EBNF & Draft 2020-12 JSON Schemas: https://raggiesoftstudio.com/schemas/v1/',
    '> Open-Source Engineering Hub: https://raggiesoft.dev',
    '> License: MIT License (Code) / CC BY-SA 4.0 (Documentation)',
    '',
    '## Suite Product Lineup (10 Cohesive Developer, Compliance & Creator Tools — Standardized on Static /MT Win32 C++20)',
    '',
    '1. **RaggieSoft Installer Studio (`v1.0.0 GA` — Flagship Shipping Now)**:',
    '   - Product Portal: https://raggiesoftstudio.com/installer-studio',
    '   - Centralized Suite Download Center (`v1.0.0` & All Studio Tools): https://raggiesoftstudio.com/download',
    '   - Previous Versions & Complete Suite Archive (`v0.5.0`–`v1.0.0`): https://raggiesoftstudio.com/download/previous-versions',
    '   - Shared DRY Static-CDN Update Manifest (`RsUpdate.exe` & Launcher): https://assets.raggiesoft.com/desktop-apps/windows/studio-apps-manifest.json',
    '   - Editions & Product Matrix (Community == Architect, Essentials, Developer, Architect): https://raggiesoftstudio.com/installer-studio/editions',
    '   - Raw Editions & RaggieScript Spec: https://raggiesoftstudio.com/installer-studio/EDITIONS_AND_RAGGIESCRIPT.md',
    '   - Visual Tour (18 Captures): https://raggiesoftstudio.com/installer-studio/screenshots',
    '   - Engineering Roadmap: https://raggiesoftstudio.com/installer-studio/roadmap',
    '   - User Manual & Schema (9 Chapters): https://raggiesoftstudio.com/installer-studio/docs',
    '   - Concise AI Spec: https://raggiesoftstudio.com/installer-studio/llms.txt',
    '   - Complete Grammar Spec: https://raggiesoftstudio.com/installer-studio/llms-full.txt',
    '   - Formal EBNF & JSON Schemas: https://raggiesoftstudio.com/schemas/v1/rsip.ebnf and https://raggiesoftstudio.com/schemas/v1/rsip-ast.schema.json',
    '   - Agent Skill File: https://raggiesoftstudio.com/installer-studio/SKILL.md',
    '   - Summary: Zero-dependency static `/MT` Win32 C++20 AI-First packaging suite (`instbuild.exe --mcp` over `stdio`, `--init-ai` `AGENTS.md`, `--format=json|sarif` + `--fix`, `--explain`, `--emit-cli-spec`, `--emit-winget`), 6 Clean-Room Importers (`RSG001`-guarded `.msi`/`.msm`, `.slnx`/`.csproj`/`.vcxproj`, VB6 `.vbp` Reg-Free COM, & permissive open-source `.iss`/`.nsi`/`.wxs`), Zero-DLL SQLite/ODBC SQL engine (`sql.*` & `[SqlScript.*]`), zero-camera native Win32 Touch/Trackpad swipe navigation, 15 Microsoft runtime presets (`VcRedist2026`, `.NET 8–11`), MSI/MSM/MST/MSP/SFX, RaggieScript MSI (`RsscMsiCa.dll`), RaggieScript EXE, 11-style Read-Only Verified Add-Ons, Multi-Step Unified Suites, Interactive Dialog Sampler (`DialogSampler.exe`), `RsPatch.exe`, DRY `RsUpdate.exe`, offline `.rswlic` licensing, `msiprism.exe`, and VPAT 2.5 export.',
    '',
    '2. **RaggieSoft Accessibility Studio (`v1.0.1` — Shipping Now on .NET 11)**:',
    '   - Product Portal: https://raggiesoftstudio.com/accessibility-studio',
    '   - Rule Catalog & CLI Exit Codes: https://raggiesoftstudio.com/accessibility-studio/docs',
    '   - Enterprise MSI & GPO Matrix: https://raggiesoftstudio.com/accessibility-studio/enterprise',
    '   - Summary: C# 13 / .NET 11 WinForms + Monaco side-by-side refactoring diff workstation and headless OASIS SARIF 2.1.0 CLI for WCAG 2.2 AA & Revised Section 508 source remediation.',
    '',
    '3. **RaggieSoft Training Studio (`v0.7.1` — .NET 11 SCORM 1.2/2004, xAPI & cmi5 Compiler)**:',
    '   - Product Portal & Interactive Demo: https://raggiesoftstudio.com/training-studio',
    '   - Concise AI Spec: https://raggiesoftstudio.com/training-studio/llms.txt',
    '   - Complete `.rstp` Grammar Spec: https://raggiesoftstudio.com/training-studio/llms-full.txt',
    '   - Formal EBNF Grammar: https://raggiesoftstudio.com/schemas/v1/rstp.ebnf',
    '   - Agent Skill File: https://raggiesoftstudio.com/training-studio/SKILL.md',
    '   - Sample Auto-VPAT 2.5: https://raggiesoftstudio.com/training-studio/ada-title-ii-fundamentals-vpat-2.5.html',
    '   - Summary: Compiles plain-text `.rstp` manifests, Markdown slides, compact Opus/AAC audio, and verified `.vtt` captions into bandwidth-proof `<50 KB` SCORM 1.2 & 2004 packages with offline Write-Ahead Queue checkpointing and Auto-VPAT 2.5.',
    '',
    '4. **RaggieSoft Help Studio (`v0.8.0` — Static /MT Win32 C++20 9-View F1 Help IDE, `--mcp` Server, RaggieScript `use help;`, Federated Search, .CHM/.HLP Rescue & RaggieSoft Reference Portal Compiler)**:',
    '   - Product Portal: https://raggiesoftstudio.com/help-studio',
    '   - Live Dogfooded RaggieSoft Reference Portals: https://raggiescript.raggiesoft.dev and https://finsharp.raggiesoft.dev',
    '   - Compiled Web Manual: https://raggiesoftstudio.com/help-studio/web-manual/index.html',
    '   - Concise AI Spec: https://raggiesoftstudio.com/help-studio/llms.txt',
    '   - Complete `.rshp` Grammar Spec: https://raggiesoftstudio.com/help-studio/llms-full.txt',
    '   - Formal EBNF & JSON Schemas: https://raggiesoftstudio.com/schemas/v1/rshp.ebnf and https://raggiesoftstudio.com/schemas/v1/rshm.schema.json',
    '   - Agent Skill File: https://raggiesoftstudio.com/help-studio/SKILL.md',
    '   - Sample Auto-VPAT 2.5: https://raggiesoftstudio.com/help-studio/raggiesoft-help-studio-help-vpat-2.5.html',
    '   - Summary: Zero-dependency static `/MT` Win32 C++20 (`x64` & `ARM64`) 9-view F1 authoring IDE (`HelpStudio.exe`), AI-first CLI & MCP server (`rshbuild.exe --mcp`, `--init-ai`, `--format=sarif`), and universal federated viewer (`RaggieSoftHelp.exe`) with offline ECDSA P-256 `.rswlic` licensing, `RSG001`-guarded raw `.chm` (`ITSF/LZX`) and classic WinHelp `.hlp`/`.cnt` decompilers, Word `MsoNormal` HTML scrubbing, C++/C#/VB6/TS `F1` SDKs, full 3-column RaggieSoft Reference Portals, and VPAT 2.5.',
    '',
    '5. **RaggieSoft Document Studio (Architecture Preview — Tagged PDF/UA-1 Compiler)**:',
    '   - Product Page: https://raggiesoftstudio.com/document-studio',
    '   - Summary: Compiles plain-text `.rsdp` manifests and Markdown into machine-verified ISO 14289-1 Tagged `PDF/UA-1` handbooks, policies, certificates, and Section 508 / ADA Title II forms.',
    '',
    '6. **RaggieSoft Localization Studio (Architecture Preview — Multilingual Compliance IDE)**:',
    '   - Product Page: https://raggiesoftstudio.com/localization-studio',
    '   - Summary: Side-by-side `.RESX`, `XLIFF 2.1`, `.rsip`, `.rstp`, and multilingual `WebVTT` IDE locking placeholders, resolving `&` mnemonic clashes, and enforcing `<=25 CPS` caption reading speeds.',
    '',
    '7. **RaggieSoft Launcher Studio (Design Preview & Mockups)**:',
    '   - Product Page: https://raggiesoftstudio.com/launcher-studio',
    '   - Summary: Visual IDE and `.rslp` plain-text manifest compiler for building white-label, zero-account desktop application hubs, offline media shelves, and SHA-256 + Authenticode static-CDN updaters.',
    '',
    '8. **RaggieSoft Showcase Studio (`v0.6.0` — Static /MT Win32 C++20 Canvas IDE, `--mcp` Server, Shared DRY Studio Designer & _support\\ Installers)**:',
    '   - Product Page: https://raggiesoftstudio.com/showcase-studio',
    '   - Concise AI Spec: https://raggiesoftstudio.com/showcase-studio/llms.txt',
    '   - Complete `.rssp` Grammar Spec: https://raggiesoftstudio.com/showcase-studio/llms-full.txt',
    '   - Formal EBNF Grammar: https://raggiesoftstudio.com/schemas/v1/rssp.ebnf',
    '   - Agent Skill File: https://raggiesoftstudio.com/showcase-studio/SKILL.md',
    '   - Summary: Zero-dependency static `/MT` Win32 C++20 (`x64` & `ARM64`) visual canvas IDE (`ShowcaseStudio.exe`, sharing `RaggieSoftVisualCanvas.hpp` DRY with Installer Studio), AI-first CLI & MCP server (`rssbuild.exe --mcp`, `--init-ai`, `--format=sarif`), and `< 1 MB` runtime (`ShowcaseStub.exe`) compiling 1990s `.BMP` CD-ROM menus upgraded with WCAG 2.2 AA safeguards, modern Windows 11 `FluentMica` launchpads, Kiosk displays, and rollback-journaled `_support\\` self-extracting canvas installers.',
    '',
    '9. **RaggieSoft Publishing Studio (`v1.0.1` — 100% Free MIT Static /MT Win32 C++20 Creator IDE, `--mcp` Server & CLI for RaggieSoft Book Reader)**:',
    '   - Product Page: https://raggiesoftstudio.com/publishing-studio',
    '   - Compiled Web Manual: https://raggiesoftstudio.com/publishing-studio/web-manual/index.html',
    '   - Concise AI Spec: https://raggiesoftstudio.com/publishing-studio/llms.txt',
    '   - Complete `.rspub` Grammar Spec: https://raggiesoftstudio.com/publishing-studio/llms-full.txt',
    '   - Formal EBNF & JSON Schemas: https://raggiesoftstudio.com/schemas/v1/rspub.ebnf and https://raggiesoftstudio.com/schemas/v1/crossroads.schema.json',
    '   - Agent Skill File: https://raggiesoftstudio.com/publishing-studio/SKILL.md',
    '   - Sample Auto-VPAT 2.5: https://raggiesoftstudio.com/publishing-studio/raggiesoft-publishing-studio-help-vpat-2.5.html',
    '   - Summary: 100% Free (MIT) static `/MT` Win32 C++20 + `WebView2LoaderStatic.lib` (`x64` & `ARM64`) 8-view authoring IDE (`PublishingStudio.exe`) and AI-first CLI & MCP server (`rspub.exe --mcp`, `--init-ai`, `--format=sarif` + `rsbook.exe` alias) with `RSG001`-guarded zero-dependency `.epub`/`.docx`/Markdown importers, visual Story Crossroads branch-graph canvas (`RaggieSoftVisualCanvas.hpp` + `use crossroads;` `RSP025` sandbox), WCAG 2.2 AA chapter theme designer (`RSP030`), static indie shelf generator, and mandatory Bring-Your-Own Authenticode (`RSP040`) Book Add-On packager.',
    '',
    '10. **RaggieSoft Audio Studio (Architecture Preview — 100% Free MIT Static /MT Win32 C++20 Creator IDE & CLI for The Listening Room)**:',
    '   - Product Page: https://raggiesoftstudio.com/audio-studio',
    '   - Summary: Sister creator IDE (`AudioStudio.exe`) and CLI (`rsaudio.exe`) for independent musicians and labels—featuring visual waveform tap-to-sync `.vtt` karaoke/caption authoring, `<= 22 CPS` WCAG & ISO 3901 ISRC validation, digital liner-notes booklet design, and Bring-Your-Own Authenticode (`RSA040`) HQ Album Add-On packaging.',
    '',
    '## Suite-Wide Editions, RaggieScript (.rssc) & RaggieSoft Labs',
    '- **Suite-Wide Editions & Licensing Matrix**: https://raggiesoftstudio.com/editions (All 8 B2B Studio tools across `Community == 100% Architect Parity`, `Essentials`, `Developer`, and `Architect`, plus 100% Free MIT **Publishing Studio** & **Audio Studio**).',
    '- **RaggieScript (`.rssc`) RaggieSoft Reference Portal & Studio Playground**: https://raggiescript.raggiesoft.dev (17-chapter RaggieSoft Reference Portal) and https://raggiesoftstudio.com/raggiescript (7-profile interactive playground).',
    '- **Fin# (`FinSharp`) RaggieSoft Reference Portal & Compiler R&D**: https://finsharp.raggiesoft.dev (Standalone RaggieSoft Reference Portal & `/books/aubrie` narrative origin) and https://raggiesoft.dev/labs/finsharp (Interactive `finsc` simulator).',
    ''
  ].join('\n');
}

async function main() {
  // 1. Compile `src/entry-server.ts` into `.ssr-temp/entry-server.js` using local Vite.
  const viteBin = path.join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js');
  execFileSync(
    process.execPath,
    [viteBin, 'build', '--ssr', 'src/entry-server.ts', '--outDir', '.ssr-temp'],
    { cwd: projectRoot, stdio: 'inherit' }
  );

  // 2. Load the Vite-compiled client `dist/index.html` shell and SSR route module.
  const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { renderStudioPage, STUDIO_ROUTES } = await import(ssrEntryUrl);

  // 3. Pre-render every route in `STUDIO_ROUTES` (`/`, `/launcher-studio`, `/showcase-studio`, `/installer-studio/*`).
  for (const route of STUDIO_ROUTES) {
    const { html } = renderStudioPage(route.path);
    const canonicalUrl = route.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route.path}`;
    const headMarkup = buildSeoHead({
      seoTitle: route.seoTitle,
      seoDescription: route.seoDescription,
      canonicalUrl,
      routePath: route.path,
      noindex: false
    });

    const finalPage = templateHtml
      .replace('<!--SSR_HEAD-->', headMarkup)
      .replace('<!--SSR_OUTLET-->', html);

    writeStaticRouteHtml(route.path, finalPage);
  }

  // 3B. Emit lightweight `noindex` redirect stubs for legacy `/installer-studio/download` and
  //     `/installer-studio/download/previous-versions` bookmarks pointing to centralized `/download`!
  for (const [legacyPath, targetHref, title] of [
    ['/installer-studio/download', '/download#installer-studio', 'Redirecting to Suite Download Center'],
    ['/installer-studio/download/previous-versions', '/download/previous-versions#installer-studio', 'Redirecting to Previous Versions Archive']
  ]) {
    const stubHtml = [
      '<!DOCTYPE html>',
      '<html lang="en">',
      '<head>',
      '  <meta charset="utf-8" />',
      `  <title>${title} | RaggieSoft Studio</title>`,
      '  <meta name="robots" content="noindex,follow" />',
      `  <link rel="canonical" href="${SITE_ORIGIN}${targetHref.split('#')[0]}" />`,
      `  <meta http-equiv="refresh" content="0; url=${targetHref}" />`,
      `  <script>window.location.replace(${JSON.stringify(targetHref)});</script>`,
      '</head>',
      '<body>',
      `  <p>Redirecting to centralized <a href="${targetHref}">${title}</a>...</p>`,
      '</body>',
      '</html>',
      ''
    ].join('\n');
    writeStaticRouteHtml(legacyPath, stubHtml);
  }

  // 4. Generate genuine `/404.html` (`noindex,follow`) for Nginx `error_page 404 /404.html`.
  const notFoundRender = renderStudioPage('/404');
  const notFoundHead = buildSeoHead({
    seoTitle: '404 Not Found | RaggieSoft Studio',
    seoDescription: 'The requested RaggieSoft Studio developer suite page could not be found.',
    canonicalUrl: `${SITE_ORIGIN}/404`,
    routePath: '/404',
    noindex: true
  });
  fs.writeFileSync(
    path.join(distDir, '404.html'),
    templateHtml.replace('<!--SSR_HEAD-->', notFoundHead).replace('<!--SSR_OUTLET-->', notFoundRender.html),
    'utf8'
  );

  // 5. Publish Installer Studio machine-readable AI specs (`llms.txt`, `llms-full.txt`, `SKILL.md`)
  //    and `ROADMAP.md` under `/installer-studio/*`, keep root `/llms-full.txt`, `/SKILL.md`, and
  //    `/ROADMAP.md` available for existing bookmarks, and write the Suite-Wide `/llms.txt` at root!
  const installerDistDir = path.join(distDir, 'installer-studio');
  fs.mkdirSync(installerDistDir, { recursive: true });
  const specsDir = path.join(installerStudioRoot, 'specs');
  for (const specFile of ['llms.txt', 'llms-full.txt', 'SKILL.md']) {
    const srcSpec = path.join(specsDir, specFile);
    if (fs.existsSync(srcSpec)) {
      fs.copyFileSync(srcSpec, path.join(installerDistDir, specFile));
      if (specFile !== 'llms.txt') {
        fs.copyFileSync(srcSpec, path.join(distDir, specFile));
      }
    }
  }
  fs.writeFileSync(path.join(distDir, 'llms.txt'), buildSuiteOverviewLlmsTxt(), 'utf8');

  const studioAgentsJson = {
    schemaVersion: '1.0',
    publisher: 'Michael P. Ragsdale (RaggieSoft)',
    domain: 'raggiesoftstudio.com',
    llmsTxt: 'https://raggiesoftstudio.com/llms.txt',
    llmsFullTxt: 'https://raggiesoftstudio.com/installer-studio/llms-full.txt',
    cleanRoomPolicy: {
      diagnosticCode: 'RSG001',
      exitCode: 2,
      summary: 'All RaggieSoft Studio CLIs, IDEs, and MCP servers strictly reject proprietary 3rd-party commercial project/script formats before file I/O (Exit Code 2) and import only documented OS/ISO standards and permissive open-source formats.'
    },
    tools: [
      {
        slug: 'installer-studio',
        name: 'RaggieSoft Installer Studio',
        version: '1.0.0',
        cliBinary: 'instbuild.exe',
        mcpCommand: 'instbuild.exe --mcp',
        llmsFullTxt: 'https://raggiesoftstudio.com/installer-studio/llms-full.txt',
        skillMd: 'https://raggiesoftstudio.com/installer-studio/SKILL.md',
        ebnfGrammar: 'https://raggiesoftstudio.com/schemas/v1/rsip.ebnf',
        jsonSchema: 'https://raggiesoftstudio.com/schemas/v1/rsip-ast.schema.json'
      },
      {
        slug: 'help-studio',
        name: 'RaggieSoft Help Studio',
        version: '0.8.0',
        cliBinary: 'rshbuild.exe',
        mcpCommand: 'rshbuild.exe --mcp',
        llmsFullTxt: 'https://raggiesoftstudio.com/help-studio/llms-full.txt',
        skillMd: 'https://raggiesoftstudio.com/help-studio/SKILL.md',
        ebnfGrammar: 'https://raggiesoftstudio.com/schemas/v1/rshp.ebnf',
        jsonSchema: 'https://raggiesoftstudio.com/schemas/v1/rshm.schema.json'
      },
      {
        slug: 'showcase-studio',
        name: 'RaggieSoft Showcase Studio',
        version: '0.6.0',
        cliBinary: 'rssbuild.exe',
        mcpCommand: 'rssbuild.exe --mcp',
        llmsFullTxt: 'https://raggiesoftstudio.com/showcase-studio/llms-full.txt',
        skillMd: 'https://raggiesoftstudio.com/showcase-studio/SKILL.md',
        ebnfGrammar: 'https://raggiesoftstudio.com/schemas/v1/rssp.ebnf',
        jsonSchema: 'https://raggiesoftstudio.com/schemas/v1/cli-diagnostics.schema.json'
      },
      {
        slug: 'publishing-studio',
        name: 'RaggieSoft Publishing Studio',
        version: '1.0.1',
        cliBinary: 'rspub.exe',
        mcpCommand: 'rspub.exe --mcp',
        llmsFullTxt: 'https://raggiesoftstudio.com/publishing-studio/llms-full.txt',
        skillMd: 'https://raggiesoftstudio.com/publishing-studio/SKILL.md',
        ebnfGrammar: 'https://raggiesoftstudio.com/schemas/v1/rspub.ebnf',
        jsonSchema: 'https://raggiesoftstudio.com/schemas/v1/crossroads.schema.json'
      },
      {
        slug: 'training-studio',
        name: 'RaggieSoft Training Studio',
        version: '0.7.1',
        cliBinary: 'rstbuild.exe',
        llmsFullTxt: 'https://raggiesoftstudio.com/training-studio/llms-full.txt',
        skillMd: 'https://raggiesoftstudio.com/training-studio/SKILL.md',
        ebnfGrammar: 'https://raggiesoftstudio.com/schemas/v1/rstp.ebnf',
        jsonSchema: 'https://raggiesoftstudio.com/schemas/v1/cli-diagnostics.schema.json'
      },
      {
        slug: 'accessibility-studio',
        name: 'RaggieSoft Accessibility Studio',
        version: '1.0.1',
        cliBinary: 'a11y-studio-cli.exe',
        llmsFullTxt: 'https://raggiesoftstudio.com/accessibility-studio/docs',
        jsonSchema: 'https://raggiesoftstudio.com/schemas/v1/cli-diagnostics.schema.json'
      }
    ]
  };
  fs.writeFileSync(path.join(distDir, 'agents.json'), `${JSON.stringify(studioAgentsJson, null, 2)}\n`, 'utf8');

  const srcRoadmap = path.join(installerStudioRoot, 'ROADMAP.md');
  if (fs.existsSync(srcRoadmap)) {
    fs.copyFileSync(srcRoadmap, path.join(installerDistDir, 'ROADMAP.md'));
    fs.copyFileSync(srcRoadmap, path.join(distDir, 'ROADMAP.md'));
  }

  // Publish the authoritative Editions Matrix & RaggieScript (.rssc) Markdown specification
  // so both developers and AI agents can read `/installer-studio/EDITIONS_AND_RAGGIESCRIPT.md`.
  const srcEditionsSpec = path.join(installerStudioRoot, 'EDITIONS_AND_RAGGIESCRIPT.md');
  if (fs.existsSync(srcEditionsSpec)) {
    fs.copyFileSync(srcEditionsSpec, path.join(installerDistDir, 'EDITIONS_AND_RAGGIESCRIPT.md'));
  }

  // Publish standalone RaggieScript v1.0 cold-start specification (`/raggiescript/llms-raggiescript.txt`).
  const srcRsscSpec = path.join(workspaceLlmsDir, 'llms-raggiescript.txt');
  if (fs.existsSync(srcRsscSpec)) {
    const rsscDistDir = path.join(distDir, 'raggiescript');
    fs.mkdirSync(rsscDistDir, { recursive: true });
    fs.copyFileSync(srcRsscSpec, path.join(rsscDistDir, 'llms-raggiescript.txt'));
  }

  // 5B. Publish Training Studio AI specs (`llms.txt`, `llms-full.txt`, `SKILL.md`), live compiled
  //     3-slide SCORM player (`/training-studio/live-player/`), `.zip` downloads, and Auto-VPAT 2.5!
  const trainingDistDir = path.join(distDir, 'training-studio');
  fs.mkdirSync(trainingDistDir, { recursive: true });
  const trainingSpecsDir = path.join(trainingStudioRoot, 'specs');
  for (const specFile of ['llms.txt', 'llms-full.txt', 'SKILL.md']) {
    const srcSpec = path.join(trainingSpecsDir, specFile);
    if (fs.existsSync(srcSpec)) {
      fs.copyFileSync(srcSpec, path.join(trainingDistDir, specFile));
    }
  }
  const trainingSampleOut = path.join(trainingStudioRoot, 'samples', 'municipal-ada-title-ii', 'out');
  for (const artifactFile of [
    'ada-title-ii-fundamentals-vpat-2.5.html',
    'ada-title-ii-fundamentals-scorm12.zip',
    'ada-title-ii-fundamentals-scorm2004.zip'
  ]) {
    const srcArt = path.join(trainingSampleOut, artifactFile);
    if (fs.existsSync(srcArt)) {
      fs.copyFileSync(srcArt, path.join(trainingDistDir, artifactFile));
    }
  }
  const unpackedPlayerSrc = path.join(trainingSampleOut, 'ada-title-ii-fundamentals-scorm12');
  if (fs.existsSync(unpackedPlayerSrc)) {
    copyDirRecursive(unpackedPlayerSrc, path.join(trainingDistDir, 'live-player'));
  }

  // 5C. Publish Help Studio v0.5.0 AI specs (`llms.txt`, `llms-full.txt`, `SKILL.md`), dogfooded
  //     static HTML5 web manual (`/help-studio/web-manual/`), and Auto-VPAT 2.5 report!
  const helpDistDir = path.join(distDir, 'help-studio');
  fs.mkdirSync(helpDistDir, { recursive: true });
  const helpSpecsDir = path.join(helpStudioRoot, 'specs');
  for (const specFile of ['llms.txt', 'llms-full.txt', 'SKILL.md']) {
    const srcSpec = path.join(helpSpecsDir, specFile);
    if (fs.existsSync(srcSpec)) {
      fs.copyFileSync(srcSpec, path.join(helpDistDir, specFile));
    }
  }
  const helpDogfoodOut = path.join(helpStudioRoot, 'help', 'out');
  const helpVpatSrc = path.join(helpDogfoodOut, 'raggiesoft-help-studio-help-vpat-2.5.html');
  if (fs.existsSync(helpVpatSrc)) {
    fs.copyFileSync(helpVpatSrc, path.join(helpDistDir, 'raggiesoft-help-studio-help-vpat-2.5.html'));
  }
  const helpWebManualSrc = path.join(helpDogfoodOut, 'web');
  if (fs.existsSync(helpWebManualSrc)) {
    copyDirRecursive(helpWebManualSrc, path.join(helpDistDir, 'web-manual'));
  }

  // 5D. Publish Showcase Studio v0.5.0 AI specs (`llms.txt`, `llms-full.txt`, `SKILL.md`),
  //     dogfooded static HTML5 web manual (`/showcase-studio/web-manual/`), and VPAT 2.5!
  const showcaseDistDir = path.join(distDir, 'showcase-studio');
  fs.mkdirSync(showcaseDistDir, { recursive: true });
  const showcaseSpecsDir = path.join(showcaseStudioRoot, 'specs');
  for (const specFile of ['llms.txt', 'llms-full.txt', 'SKILL.md']) {
    const srcSpec = path.join(showcaseSpecsDir, specFile);
    if (fs.existsSync(srcSpec)) {
      fs.copyFileSync(srcSpec, path.join(showcaseDistDir, specFile));
    }
  }
  const showcaseHelpOut = path.join(showcaseStudioRoot, 'help', 'out');
  const showcaseWebSrc = path.join(showcaseHelpOut, 'web');
  if (fs.existsSync(showcaseWebSrc)) {
    copyDirRecursive(showcaseWebSrc, path.join(showcaseDistDir, 'web-manual'));
  }

  // 5E. Publish Publishing Studio v1.0.0 AI specs (`llms.txt`, `llms-full.txt`, `SKILL.md`),
  //     dogfooded static HTML5 web manual (`/publishing-studio/web-manual/`), and Auto-VPAT 2.5!
  const publishingDistDir = path.join(distDir, 'publishing-studio');
  fs.mkdirSync(publishingDistDir, { recursive: true });
  for (const specFile of ['llms.txt', 'llms-full.txt', 'SKILL.md']) {
    const srcSkillSpec = path.join(publishingSkillsDir, specFile);
    const srcHelpSpec = path.join(publishingStudioRoot, 'help', 'out', specFile);
    const chosenSpec = fs.existsSync(srcSkillSpec) ? srcSkillSpec : srcHelpSpec;
    if (fs.existsSync(chosenSpec)) {
      fs.copyFileSync(chosenSpec, path.join(publishingDistDir, specFile));
    }
  }
  const pubHelpOut = path.join(publishingStudioRoot, 'help', 'out');
  const pubVpatSrc = path.join(pubHelpOut, 'raggiesoft-publishing-studio-help-vpat-2.5.html');
  if (fs.existsSync(pubVpatSrc)) {
    fs.copyFileSync(pubVpatSrc, path.join(publishingDistDir, 'raggiesoft-publishing-studio-help-vpat-2.5.html'));
  }
  const pubWebSrc = path.join(pubHelpOut, 'web');
  if (fs.existsSync(pubWebSrc)) {
    copyDirRecursive(pubWebSrc, path.join(publishingDistDir, 'web-manual'));
  }

  // 6. Publish Single-Source `/installer-studio/docs/<topicId>` chapters directly from
  //    `desktop-apps/installer-studio/help/raggiesoft.installer-studio/`!
  const helpModuleDir = path.join(installerStudioRoot, 'help', 'raggiesoft.installer-studio');
  const helpManifestPath = path.join(helpModuleDir, 'module.rshm.json');
  const docRoutePaths = [];
  if (fs.existsSync(helpManifestPath)) {
    const docsDistRoot = path.join(installerDistDir, 'docs');
    fs.mkdirSync(docsDistRoot, { recursive: true });
    fs.copyFileSync(helpManifestPath, path.join(docsDistRoot, 'module.rshm.json'));

    const helpManifest = JSON.parse(fs.readFileSync(helpManifestPath, 'utf8'));
    const topics = Array.isArray(helpManifest.topics) ? helpManifest.topics : [];

    for (let i = 0; i < topics.length; i++) {
      const topic = topics[i];
      const srcTopicPath = path.join(helpModuleDir, topic.fileName);
      if (!fs.existsSync(srcTopicPath)) continue;

      const rawTopicHtml = fs.readFileSync(srcTopicPath, 'utf8');
      const rawOutPath = path.join(docsDistRoot, 'raw', topic.fileName);
      fs.mkdirSync(path.dirname(rawOutPath), { recursive: true });
      fs.copyFileSync(srcTopicPath, rawOutPath);

      const routePath = `/installer-studio/docs/${topic.id}`;
      const canonicalUrl = `${SITE_ORIGIN}${routePath}`;
      const seoTitle = truncateClean(`${topic.title} | Installer Studio`, 60);
      const seoDescription = truncateClean(topic.summary || helpManifest.description, 155);

      const tocHtml = topics
        .map((t, idx) => {
          const cur = t.id === topic.id ? ' aria-current="page"' : '';
          return `<li><a class="docs-toc-link" href="/installer-studio/docs/${escapeHtml(t.id)}"${cur}>${idx + 1}. ${escapeHtml(t.title)}</a></li>`;
        })
        .join('\n              ');

      const prevTopic = i > 0 ? topics[i - 1] : null;
      const nextTopic = i + 1 < topics.length ? topics[i + 1] : null;
      const prevBtn = prevTopic
        ? `<a class="btn btn-outline" href="/installer-studio/docs/${escapeHtml(prevTopic.id)}">&larr; ${escapeHtml(prevTopic.title)}</a>`
        : `<a class="btn btn-outline" href="/installer-studio/docs">&larr; All Documentation</a>`;
      const nextBtn = nextTopic
        ? `<a class="btn btn-primary" href="/installer-studio/docs/${escapeHtml(nextTopic.id)}">${escapeHtml(nextTopic.title)} &rarr;</a>`
        : `<a class="btn btn-primary" href="/installer-studio/roadmap">Explore Engineering Roadmap &rarr;</a>`;

      const articleInner = extractBodyInnerHtml(rawTopicHtml);
      const readerMarkup = `
        <div class="docs-reader-grid">
          <aside class="docs-sidebar" aria-label="Installer Studio Documentation Chapters">
            <span class="eyebrow">F1 Help Manual (v${escapeHtml(helpManifest.productVersion || '0.5.0')})</span>
            <h2 style="font-size: 1.05rem; margin: 0.15rem 0 0.5rem;">Chapters</h2>
            <ul class="docs-toc-list">
              <li><a class="docs-toc-link" href="/installer-studio/docs">Documentation Index</a></li>
              ${tocHtml}
            </ul>
          </aside>
          <article class="docs-article">
            <span class="eyebrow">Chapter ${i + 1} of ${topics.length} • ${escapeHtml(topic.category || 'User Guide')}</span>
            ${articleInner}
            <nav class="docs-pager" aria-label="Chapter Pagination">
              ${prevBtn}
              ${nextBtn}
            </nav>
          </article>
        </div>
      `;

      const { html } = renderStudioPage(routePath, readerMarkup);
      const headMarkup = buildSeoHead({
        seoTitle,
        seoDescription,
        canonicalUrl,
        routePath,
        noindex: false
      });
      const finalTopicPage = templateHtml
        .replace('<!--SSR_HEAD-->', headMarkup)
        .replace('<!--SSR_OUTLET-->', html);

      writeStaticRouteHtml(routePath, finalTopicPage);
      docRoutePaths.push(routePath);
    }
  }

  // 7. Copy live HTML5 VPAT 2.5 Conformance Report into `/installer-studio/vpat/...` (and `/vpat/...` fallback).
  const installerVpatDir = path.join(installerDistDir, 'vpat');
  const legacyVpatDir = path.join(distDir, 'vpat');
  fs.mkdirSync(installerVpatDir, { recursive: true });
  fs.mkdirSync(legacyVpatDir, { recursive: true });
  const vpatCandidates = [
    path.resolve(projectRoot, '../../raggiesoft-assets/desktop-apps/windows/apps/installer-studio/releases/v1.0.0/raggiesoft-installer-studio-installer-vpat-2.5.html'),
    path.join(installerStudioRoot, 'projects', 'apps', 'installer-studio', 'out', 'raggiesoft-installer-studio-installer-vpat-2.5.html'),
    path.join(installerStudioRoot, 'examples', 'hello-raggiesoft', 'out', 'hello-raggiesoft-installer-vpat-2.5.html')
  ];
  for (const cand of vpatCandidates) {
    if (fs.existsSync(cand)) {
      fs.copyFileSync(cand, path.join(installerVpatDir, 'raggiesoft-installer-studio-vpat-2.5.html'));
      fs.copyFileSync(cand, path.join(legacyVpatDir, 'raggiesoft-installer-studio-vpat-2.5.html'));
      break;
    }
  }

  // 8. Mount the pre-compiled IBM Carbon Design System Accessibility Studio sub-portal
  //    (`subdomains/a11y/dist`, built with `base: '/accessibility-studio/'`) directly under
  //    `dist/accessibility-studio/` AND `dist/accessibility-studio.html` (`301` target of `a11y.raggiesoft.com`)!
  const a11yRoutePaths = [];
  if (fs.existsSync(path.join(a11yDistDir, 'index.html'))) {
    const a11yMountDir = path.join(distDir, 'accessibility-studio');
    copyDirRecursive(
      a11yDistDir,
      a11yMountDir,
      new Set(['robots.txt', 'sitemap.xml', `${INDEXNOW_KEY}.txt`])
    );
    fs.copyFileSync(
      path.join(a11yDistDir, 'index.html'),
      path.join(distDir, 'accessibility-studio.html')
    );
    a11yRoutePaths.push(
      '/accessibility-studio',
      '/accessibility-studio/features',
      '/accessibility-studio/enterprise',
      '/accessibility-studio/reports',
      '/accessibility-studio/docs'
    );
  }

  // 9. Generate `sitemap.xml`, `robots.txt`, and IndexNow verification file across the entire 4-product suite!
  const today = new Date().toISOString().slice(0, 10);
  const allSitemapPaths = [...STUDIO_ROUTES.map((r) => r.path), ...a11yRoutePaths, ...docRoutePaths];
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...allSitemapPaths.map((p) => {
      const loc = p === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${p}`;
      const isPrimaryProductHub =
        p === '/installer-studio' ||
        p === '/accessibility-studio' ||
        p === '/training-studio' ||
        p === '/help-studio' ||
        p === '/document-studio' ||
        p === '/localization-studio' ||
        p === '/launcher-studio' ||
        p === '/showcase-studio' ||
        p === '/publishing-studio' ||
        p === '/audio-studio';
      const priority = p === '/' ? '1.0' : isPrimaryProductHub ? '0.9' : p.includes('/docs/') ? '0.75' : '0.8';
      return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
    }),
    '</urlset>',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`, 'utf8');
  fs.writeFileSync(path.join(distDir, `${INDEXNOW_KEY}.txt`), `${INDEXNOW_KEY}\n`, 'utf8');

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`[prerender] Pre-rendered ${STUDIO_ROUTES.length} Studio & Installer routes + ${a11yRoutePaths.length} /accessibility-studio/* routes + ${docRoutePaths.length} /installer-studio/docs/* chapters + /llms.txt + VPAT 2.5 + sitemap.xml for ${SITE_ORIGIN}`);
}

main().catch((err) => {
  console.error('[prerender] Fatal error:', err);
  process.exit(1);
});
