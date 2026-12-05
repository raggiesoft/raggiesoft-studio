/**
 * ============================================================================
 * FILE: src/components/InternalSidebar.ts
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   Why do internal enterprise & developer pages benefit from a sticky sidebar?
 *     When an evaluating release engineer, InfoSec reviewer, or procurement
 *     officer lands on `/docs`, `/trust`, `/licensing`, `/why-switch`, `/about`,
 *     `/platform`, `/download`, or any `/<slug>-studio` product page, they want:
 *       1. Instant "On This Page" jump links to every major `<h2>` section
 *          without scrolling back and forth.
 *       2. One-click lateral navigation across sibling Studio pages and the
 *          8-tool enterprise roadmap.
 *
 *   Responsive Behavior:
 *     - On `< 1024px` phones and tablets, the sidebar stacks cleanly as a
 *       compact navigation card above/beside the content with zero horizontal
 *       overflow.
 *     - On `lg:` (`>= 1024px`) desktop screens, it pins (`lg:sticky lg:top-24`)
 *       inside a `3`-column rail alongside the `9`-column primary content area.
 * ============================================================================
 */

import { escapeHtml } from '../layouts/BaseLayout.js';

export interface SidebarSectionLink {
  readonly id: string;
  readonly label: string;
  readonly icon?: string;
}

export interface SidebarPageLink {
  readonly href: string;
  readonly label: string;
  readonly icon?: string;
  readonly badge?: string;
}

export interface InternalSidebarOptions {
  /** Current canonical route path (e.g. `'/docs'`) for `aria-current="page"`. */
  readonly currentRoute: string;
  /** Heading for the top in-page anchor list (defaults to `'On This Page'`). */
  readonly tocHeading?: string;
  /** Anchor links (`#id`) pointing to `<h2>` sections within the current page. */
  readonly sectionLinks: readonly SidebarSectionLink[];
  /** Optional custom cross-page links (defaults to core Studio evaluation pages). */
  readonly relatedLinks?: readonly SidebarPageLink[];
  /** Main semantic HTML content placed in the 9-column right-hand pane. */
  readonly contentHtml: string;
}

const DEFAULT_STUDIO_SIDEBAR_LINKS: readonly SidebarPageLink[] = [
  { href: '/installer-studio', label: 'Installer Studio', icon: 'ph-duotone ph-package', badge: 'Preview 1' },
  { href: '/download', label: 'Download Center', icon: 'ph-duotone ph-download-simple' },
  { href: '/platform', label: '8-Tool Platform', icon: 'ph-duotone ph-squares-four' },
  { href: '/why-switch', label: 'Executive Brief', icon: 'ph-duotone ph-chart-line-up' },
  { href: '/trust', label: 'Trust & VPAT 2.5', icon: 'ph-duotone ph-shield-check' },
  { href: '/licensing', label: 'Licensing & SLA', icon: 'ph-duotone ph-scales' },
  { href: '/docs', label: 'CLI & Schema Docs', icon: 'ph-duotone ph-terminal-window' },
  { href: '/about', label: 'About & Architect', icon: 'ph-duotone ph-user-focus' }
];

/**
 * Wraps an internal page's main content alongside a sticky desktop `<aside>` sidebar.
 */
export function renderWithInternalSidebar(opts: InternalSidebarOptions): string {
  const tocTitle = opts.tocHeading ?? 'On This Page';
  const navPages = opts.relatedLinks ?? DEFAULT_STUDIO_SIDEBAR_LINKS;

  const tocItemsHtml = opts.sectionLinks
    .map((sec) => {
      const ico = sec.icon ?? 'ph-bold ph-caret-right';
      return `<li>
        <a
          href="#${escapeHtml(sec.id)}"
          class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800/80 hover:text-blue-700 dark:hover:text-sky-400 transition-colors"
        >
          <i class="${escapeHtml(ico)} text-sm text-blue-700 dark:text-sky-400 shrink-0" aria-hidden="true"></i>
          <span>${escapeHtml(sec.label)}</span>
        </a>
      </li>`;
    })
    .join('\n              ');

  const pageItemsHtml = navPages
    .map((pg) => {
      const isActive = pg.href === opts.currentRoute;
      const ariaCurrent = isActive ? ' aria-current="page"' : '';
      const rowClasses = isActive
        ? 'bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-sky-400 font-semibold border border-blue-600/20 dark:border-sky-400/25'
        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800/70 font-medium';
      const ico = pg.icon ?? 'ph-duotone ph-arrow-circle-right';
      const badgeHtml = pg.badge
        ? `<span class="ml-auto px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">${escapeHtml(pg.badge)}</span>`
        : '';
      return `<li>
        <a href="${escapeHtml(pg.href)}"${ariaCurrent} class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs transition-colors ${rowClasses}">
          <i class="${escapeHtml(ico)} text-sm shrink-0" aria-hidden="true"></i>
          <span>${escapeHtml(pg.label)}</span>
          ${badgeHtml}
        </a>
      </li>`;
    })
    .join('\n              ');

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <aside
          aria-label="Section and Platform Sidebar"
          class="lg:col-span-3 lg:sticky lg:top-24 space-y-5 order-first"
        >
          ${
            opts.sectionLinks.length > 0
              ? `<nav aria-label="${escapeHtml(tocTitle)}" class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
                  <div class="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2 pb-2.5 mb-2 border-b border-slate-200 dark:border-slate-800">
                    <i class="ph-duotone ph-list-bullets text-sm text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
                    <span>${escapeHtml(tocTitle)}</span>
                  </div>
                  <ul class="space-y-1">
                    ${tocItemsHtml}
                  </ul>
                </nav>`
              : ''
          }

          <nav aria-label="Studio Portal Pages" class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/60 p-4">
            <div class="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2 pb-2.5 mb-2 border-b border-slate-200 dark:border-slate-800">
              <i class="ph-duotone ph-compass text-sm text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
              <span>Studio Navigation</span>
            </div>
            <ul class="space-y-1">
              ${pageItemsHtml}
            </ul>
          </nav>
        </aside>

        <div class="lg:col-span-9 min-w-0 space-y-14">
          ${opts.contentHtml}
        </div>
      </div>
    </div>
  `;
}
