/**
 * ============================================================================
 * FILE: src/index.ts
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   What is this file?
 *     This module aggregates every pre-rendered page definition across
 *     `raggiesoftstudio.com` into a single array (`ALL_STUDIO_PAGES`) and
 *     exports `renderAllStudioRoutes()` so `scripts/build.mjs` can render
 *     every static route, validate SEO `<title>` / `<meta>` budgets, and emit
 *     `sitemap.xml` from one canonical source of truth.
 * ============================================================================
 */

import { renderBaseLayout, type PageLayoutOptions } from './layouts/BaseLayout.js';
import { buildHomePage } from './pages/home.js';
import { buildAboutPage, buildPlatformPage } from './pages/about-and-platform.js';
import { buildWhySwitchPage } from './pages/why-switch.js';
import { buildTrustPage } from './pages/trust.js';
import { buildLicensingPage } from './pages/licensing.js';
import {
  buildDocsPage,
  buildDownloadCenterPage,
  buildProductPages,
  buildNotFoundPage
} from './pages/docs-and-products.js';

export interface RenderedRouteArtifact {
  readonly routePath: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly ogImageUrl: string;
  readonly ogImageAlt: string;
  readonly noIndex: boolean;
  readonly html: string;
}

/**
 * Collects and renders every static HTML5 route on `raggiesoftstudio.com`,
 * including `/`, `/platform`, `/why-switch`, `/trust`, `/licensing`, `/docs`,
 * `/about`, `/download`, all 10 Studio product URL slugs, and `/404`.
 */
export function renderAllStudioRoutes(): readonly RenderedRouteArtifact[] {
  const specs: readonly PageLayoutOptions[] = [
    buildHomePage(),
    buildPlatformPage(),
    buildWhySwitchPage(),
    buildTrustPage(),
    buildLicensingPage(),
    buildDocsPage(),
    buildAboutPage(),
    buildDownloadCenterPage(),
    ...buildProductPages(),
    buildNotFoundPage()
  ];

  return specs.map((spec) => ({
    routePath: spec.routePath,
    seoTitle: spec.seoTitle,
    seoDescription: spec.seoDescription,
    ogImageUrl:
      spec.ogImageUrl ??
      'https://assets.raggiesoft.com/raggiesoft-studio/boxes/og-raggiesoft-studio-suite.jpg',
    ogImageAlt:
      spec.ogImageAlt ??
      'RaggieSoft Studio — Enterprise Windows Software Packaging, Accessibility Compliance, and Offline Documentation Platform.',
    noIndex: Boolean(spec.noIndex),
    html: renderBaseLayout(spec)
  }));
}
