/**
 * ============================================================================
 * FILE: src/index.ts
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   What is this file?
 *     This module aggregates every pre-rendered page definition across
 *     `raggiesoftstudio.com` into a single deterministic array and exports
 *     `renderAllStudioRoutes()` so `scripts/build.mjs` can render all 20
 *     static HTML5 routes (`/`, `/products`, `/platform`, `/why-switch`,
 *     `/trust`, `/licensing`, `/docs`, `/about`, `/download`, all 10 Studio
 *     product routes, and `/404`), validate SEO `<title>` / `<meta>` budgets,
 *     and emit `sitemap.xml` from one canonical source of truth.
 * ============================================================================
 */

import releaseData from './data/release.json' with { type: 'json' };
import { renderBaseLayout, type PageLayoutOptions } from './layouts/BaseLayout.js';
import { buildHomePage } from './pages/home.js';
import { buildProductsDirectoryPage } from './pages/products.js';
import { buildAboutPage, buildPlatformPage } from './pages/about-and-platform.js';
import { buildWhySwitchPage } from './pages/why-switch.js';
import { buildTrustPage } from './pages/trust.js';
import { buildLicensingPage } from './pages/licensing.js';
import {
  buildDocsPage,
  buildDownloadCenterPage,
  buildNotFoundPage
} from './pages/docs-and-products.js';
import { buildProductPages } from './pages/product-pages.js';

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
 * including `/`, `/products`, `/platform`, `/why-switch`, `/trust`,
 * `/licensing`, `/docs`, `/about`, `/download`, all 10 Studio product URL
 * slugs, and `/404`.
 */
export function renderAllStudioRoutes(): readonly RenderedRouteArtifact[] {
  const specs: readonly PageLayoutOptions[] = [
    buildHomePage(),
    buildProductsDirectoryPage(),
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
    ogImageUrl: spec.ogImageUrl ?? releaseData.suite.suiteOgImageUrl,
    ogImageAlt:
      spec.ogImageAlt ??
      'RaggieSoft Studio — 10-Product Enterprise Windows Software Delivery, Accessibility Compliance, and Offline Documentation Ecosystem.',
    noIndex: Boolean(spec.noIndex),
    html: renderBaseLayout(spec)
  }));
}
