/**
 * ============================================================================
 * FILE: src/components/InternalSidebar.ts
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   How does our enterprise documentation & product family sidebar work?
 *     1. Co-Equal Product Family Navigation:
 *        Previously, the default sidebar singled out one application while
 *        hiding the other nine RaggieSoft Studio products. Now, every internal
 *        and product page surfaces three clean, keyboard-accessible sections:
 *          - "On This Page" (`#anchor` jump links within the active page).
 *          - "RaggieSoft Studio Family (10)" — listing all 10 Studio products
 *            in canonical order so visitors move effortlessly between sibling
 *            products just like switching apps inside an office suite.
 *          - "Suite Governance & Docs" — linking to `/products`, `/platform`,
 *            `/download`, `/why-switch`, `/trust`, `/licensing`, `/docs`, and
 *            `/about`.
 *     2. Flush-Left Desktop Rail (`>= 1024px`) vs. Hamburger Drawer (`< 1024px`):
 *        On desktop monitors, `<aside class="studio-left-sidebar">` pins flush
 *        against the left viewport edge beneath the sticky top header and
 *        scrolls independently. On phones and tablets (`< 1024px`), it hides
 *        from the vertical document flow and renders cleanly inside the top
 *        header's single-hamburger drawer (`#header-navigation-panel`).
 * ============================================================================
 */

import { getAllStudioProducts } from '../data/studio-catalog.js';

/**
 * In-page `#id` jump link displayed under "On This Page".
 */
export interface SidebarSectionLink {
  readonly id: string;
  readonly label: string;
  readonly icon?: string;
}

/**
 * Cross-page navigation link displayed in the sidebar and mobile drawer.
 */
export interface SidebarPageLink {
  readonly href: string;
  readonly label: string;
  readonly icon?: string;
  readonly badge?: string;
  readonly badgeTone?: 'emerald' | 'slate' | 'blue';
}

/**
 * Configuration passed by each page into `BaseLayout` to render its sidebar.
 */
export interface InternalSidebarConfig {
  /** Heading for the top in-page anchor list (defaults to `'On This Page'`). */
  readonly tocHeading?: string;
  /** Anchor links (`#id`) pointing to sections within the current page. */
  readonly sectionLinks: readonly SidebarSectionLink[];
  /** Optional override for suite portal links (defaults to `DEFAULT_STUDIO_SIDEBAR_LINKS`). */
  readonly relatedLinks?: readonly SidebarPageLink[];
}

/**
 * Suite-wide portal navigation links (completely product-neutral so the portal
 * treats RaggieSoft Studio as one unified ecosystem).
 */
export const DEFAULT_STUDIO_SIDEBAR_LINKS: readonly SidebarPageLink[] = [
  { href: '/products', label: 'All 10 Studio Products', icon: 'ph-duotone ph-squares-four' },
  { href: '/platform', label: 'Suite Architecture', icon: 'ph-duotone ph-layers' },
  { href: '/download', label: 'Download Center', icon: 'ph-duotone ph-download-simple' },
  { href: '/why-switch', label: 'Why Switch Brief', icon: 'ph-duotone ph-chart-line-up' },
  { href: '/trust', label: 'Trust & VPAT 2.5', icon: 'ph-duotone ph-shield-check' },
  { href: '/licensing', label: 'Licensing & SLA', icon: 'ph-duotone ph-scales' },
  { href: '/docs', label: 'CLI & Schema Docs', icon: 'ph-duotone ph-terminal-window' },
  { href: '/about', label: 'About & Architect', icon: 'ph-duotone ph-info' }
];

/**
 * Builds the co-equal 10-product navigation list from `studio-catalog.ts` so
 * every Studio product has an identical seat in the global sidebar.
 */
function buildProductFamilySidebarLinks(): readonly SidebarPageLink[] {
  return getAllStudioProducts().map((prod) => ({
    href: prod.route,
    label: prod.shortName,
    icon: prod.icon,
    badge: prod.hasPublicDownload
      ? 'Preview 1'
      : prod.categoryKind === 'creator-mit'
        ? 'MIT'
        : undefined,
    badgeTone: prod.hasPublicDownload ? 'emerald' : 'slate'
  }));
}

/**
 * Escapes special HTML characters inside sidebar labels and URLs so dynamic
 * strings never break HTML5 syntax.
 */
function escapeSidebarHtml(raw: string): string {
  return String(raw)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Renders a single list of `SidebarPageLink` items with `aria-current="page"`
 * highlighting on the active route.
 */
function renderSidebarPageItems(
  currentRoute: string,
  links: readonly SidebarPageLink[]
): string {
  return links
    .map((pg) => {
      const isActive = pg.href === currentRoute;
      const ariaCurrent = isActive ? ' aria-current="page"' : '';
      const rowClasses = isActive
        ? 'bg-blue-50 dark:bg-slate-800/95 text-blue-700 dark:text-sky-400 font-semibold border border-blue-600/20 dark:border-sky-400/25'
        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 font-medium';
      const ico = pg.icon ?? 'ph-duotone ph-arrow-circle-right';

      let badgeClasses =
        'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300/60 dark:border-slate-700';
      if (pg.badgeTone === 'emerald') {
        badgeClasses =
          'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300';
      } else if (pg.badgeTone === 'blue') {
        badgeClasses = 'bg-blue-100 dark:bg-slate-800 text-blue-800 dark:text-sky-300';
      }

      const badgeHtml = pg.badge
        ? `<span class="ml-auto px-1.5 py-0.5 rounded text-[10px] font-mono ${badgeClasses} shrink-0">${escapeSidebarHtml(pg.badge)}</span>`
        : '';

      return `<li>
        <a href="${escapeSidebarHtml(pg.href)}"${ariaCurrent} class="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors ${rowClasses}">
          <i class="${escapeSidebarHtml(ico)} text-sm shrink-0" aria-hidden="true"></i>
          <span class="truncate">${escapeSidebarHtml(pg.label)}</span>
          ${badgeHtml}
        </a>
      </li>`;
    })
    .join('\n          ');
}

/**
 * Renders the flush-left desktop `<aside class="studio-left-sidebar">` rail
 * docked directly beneath the sticky top `<header>`.
 */
export function renderDesktopFlushSidebar(
  currentRoute: string,
  config: InternalSidebarConfig
): string {
  const tocTitle = config.tocHeading ?? 'On This Page';
  const navPages = config.relatedLinks ?? DEFAULT_STUDIO_SIDEBAR_LINKS;
  const productLinks = buildProductFamilySidebarLinks();

  // Render in-page `#section` jump links when provided by the current route.
  const tocItemsHtml = config.sectionLinks
    .map((sec) => {
      const ico = sec.icon ?? 'ph-bold ph-caret-right';
      return `<li>
        <a
          href="#${escapeSidebarHtml(sec.id)}"
          class="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-blue-700 dark:hover:text-sky-400 transition-colors"
        >
          <i class="${escapeSidebarHtml(ico)} text-sm text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true"></i>
          <span class="truncate">${escapeSidebarHtml(sec.label)}</span>
        </a>
      </li>`;
    })
    .join('\n          ');

  const productItemsHtml = renderSidebarPageItems(currentRoute, productLinks);
  const portalItemsHtml = renderSidebarPageItems(currentRoute, navPages);

  return `
  <aside
    aria-label="Page Sections and RaggieSoft Studio Ecosystem Navigation"
    class="studio-left-sidebar border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/95 px-4 py-6 space-y-6"
  >
    ${
      config.sectionLinks.length > 0
        ? `<nav aria-label="${escapeSidebarHtml(tocTitle)}">
            <div class="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-3 pb-2 mb-1.5 border-b border-slate-200 dark:border-slate-800">
              <i class="ph-duotone ph-list-bullets text-sm text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
              <span>${escapeSidebarHtml(tocTitle)}</span>
            </div>
            <ul class="space-y-0.5">
              ${tocItemsHtml}
            </ul>
          </nav>`
        : ''
    }

    <nav aria-label="RaggieSoft Studio Product Family">
      <div class="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-3 pb-2 mb-1.5 border-b border-slate-200 dark:border-slate-800">
        <i class="ph-duotone ph-squares-four text-sm text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
        <span>Studio Family (10)</span>
      </div>
      <ul class="space-y-0.5">
        ${productItemsHtml}
      </ul>
    </nav>

    <nav aria-label="Suite Governance and Documentation">
      <div class="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-3 pb-2 mb-1.5 border-b border-slate-200 dark:border-slate-800">
        <i class="ph-duotone ph-compass text-sm text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
        <span>Suite Portal</span>
      </div>
      <ul class="space-y-0.5">
        ${portalItemsHtml}
      </ul>
    </nav>
  </aside>`;
}

/**
 * Renders the mobile/tablet (`< 1024px`) sidebar sections inside the top
 * header's hamburger menu (`#header-navigation-panel`) so mobile users access
 * "On This Page" and all 10 Studio products without cluttering vertical scroll.
 */
export function renderMobileDrawerSidebarSections(
  currentRoute: string,
  config?: InternalSidebarConfig
): string {
  const tocTitle = config?.tocHeading ?? 'On This Page';
  const productLinks = buildProductFamilySidebarLinks();

  // Optional "On This Page" section when the active route defines `#id` anchors.
  const tocHtml =
    config && config.sectionLinks.length > 0
      ? `<div class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div class="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-3 mb-2">
            <i class="ph-duotone ph-list-bullets text-sm text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
            <span>${escapeSidebarHtml(tocTitle)}</span>
          </div>
          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-1">
            ${config.sectionLinks
              .map(
                (sec) =>
                  `<li><a href="#${escapeSidebarHtml(sec.id)}" class="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70"><i class="${escapeSidebarHtml(sec.icon ?? 'ph-bold ph-caret-right')} text-sm text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true"></i><span>${escapeSidebarHtml(sec.label)}</span></a></li>`
              )
              .join('\n            ')}
          </ul>
        </div>`
      : '';

  // Always show the co-equal 10-product Studio family inside the mobile hamburger drawer!
  const familyHtml = `
    <div class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
      <div class="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-3 mb-2">
        <i class="ph-duotone ph-squares-four text-sm text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
        <span>RaggieSoft Studio Product Family (10)</span>
      </div>
      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-1">
        ${productLinks
          .map((pg) => {
            const isActive = pg.href === currentRoute;
            const ariaCurrent = isActive ? ' aria-current="page"' : '';
            const cls = isActive
              ? 'bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-sky-400 font-semibold'
              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 font-medium';
            return `<li><a href="${escapeSidebarHtml(pg.href)}"${ariaCurrent} class="flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${cls}"><i class="${escapeSidebarHtml(pg.icon ?? 'ph-duotone ph-cube')} text-sm shrink-0" aria-hidden="true"></i><span>${escapeSidebarHtml(pg.label)}</span></a></li>`;
          })
          .join('\n        ')}
      </ul>
    </div>`;

  return tocHtml + familyHtml;
}
