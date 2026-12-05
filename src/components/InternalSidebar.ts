/**
 * ============================================================================
 * FILE: src/components/InternalSidebar.ts
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   How should an enterprise documentation & product sidebar behave?
 *     1. Flush-Left Desktop Rail (`>= 1024px`):
 *        On desktop screens, the sidebar docks flush against the left edge of
 *        the viewport directly beneath the sticky top header (`width: 280px`,
 *        `position: sticky`, `top: 4rem`, `height: calc(100vh - 4rem)`,
 *        independently scrollable). The page's hero banner, main sections, and
 *        footer sit cleanly in the flexible right-hand column (`flex: 1 1 0%`).
 *     2. Hamburger Drawer Access on Mobile & Tablet (`< 1024px`):
 *        Below `1024px`, the flush-left rail hides completely (`display: none`)
 *        so it NEVER dumps stacked boxes above the page content. Instead, the
 *        same "On This Page" jump links and "Studio Navigation" links render
 *        inside the header's collapsible hamburger menu (`#header-navigation-panel`).
 * ============================================================================
 */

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

export interface InternalSidebarConfig {
  /** Heading for the top in-page anchor list (defaults to `'On This Page'`). */
  readonly tocHeading?: string;
  /** Anchor links (`#id`) pointing to sections within the current page. */
  readonly sectionLinks: readonly SidebarSectionLink[];
  /** Optional custom cross-page links (defaults to core Studio evaluation pages). */
  readonly relatedLinks?: readonly SidebarPageLink[];
}

export const DEFAULT_STUDIO_SIDEBAR_LINKS: readonly SidebarPageLink[] = [
  { href: '/installer-studio', label: 'Installer Studio', icon: 'ph-duotone ph-package', badge: 'Preview 1' },
  { href: '/download', label: 'Download Center', icon: 'ph-duotone ph-download-simple' },
  { href: '/platform', label: '8-Tool Platform', icon: 'ph-duotone ph-squares-four' },
  { href: '/why-switch', label: 'Why Switch Brief', icon: 'ph-duotone ph-chart-line-up' },
  { href: '/trust', label: 'Trust & VPAT 2.5', icon: 'ph-duotone ph-shield-check' },
  { href: '/licensing', label: 'Licensing & SLA', icon: 'ph-duotone ph-scales' },
  { href: '/docs', label: 'CLI & Schema Docs', icon: 'ph-duotone ph-terminal-window' },
  { href: '/about', label: 'About & Architect', icon: 'ph-duotone ph-info' }
];

function escapeSidebarHtml(raw: string): string {
  return String(raw)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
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

  const pageItemsHtml = navPages
    .map((pg) => {
      const isActive = pg.href === currentRoute;
      const ariaCurrent = isActive ? ' aria-current="page"' : '';
      const rowClasses = isActive
        ? 'bg-blue-50 dark:bg-slate-800/95 text-blue-700 dark:text-sky-400 font-semibold border border-blue-600/20 dark:border-sky-400/25'
        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 font-medium';
      const ico = pg.icon ?? 'ph-duotone ph-arrow-circle-right';
      const badgeHtml = pg.badge
        ? `<span class="ml-auto px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 shrink-0">${escapeSidebarHtml(pg.badge)}</span>`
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

  return `
  <aside
    aria-label="Page Sections and Studio Navigation"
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

    <nav aria-label="Studio Portal Pages">
      <div class="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-3 pb-2 mb-1.5 border-b border-slate-200 dark:border-slate-800">
        <i class="ph-duotone ph-compass text-sm text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
        <span>Studio Navigation</span>
      </div>
      <ul class="space-y-0.5">
        ${pageItemsHtml}
      </ul>
    </nav>
  </aside>`;
}

/**
 * Renders the mobile/tablet (`< 1024px`) sidebar sections inside the top
 * header's hamburger menu (`#header-navigation-panel`) so mobile users access
 * "On This Page" and sibling module links via the hamburger toggle without
 * cluttering the vertical page layout.
 */
export function renderMobileDrawerSidebarSections(
  currentRoute: string,
  config: InternalSidebarConfig
): string {
  const tocTitle = config.tocHeading ?? 'On This Page';
  const navPages = config.relatedLinks ?? DEFAULT_STUDIO_SIDEBAR_LINKS;

  const tocHtml =
    config.sectionLinks.length > 0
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

  const modulesHtml = `
    <div class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
      <div class="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-3 mb-2">
        <i class="ph-duotone ph-compass text-sm text-blue-700 dark:text-sky-400" aria-hidden="true"></i>
        <span>Studio Navigation</span>
      </div>
      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-1">
        ${navPages
          .map((pg) => {
            const isActive = pg.href === currentRoute;
            const ariaCurrent = isActive ? ' aria-current="page"' : '';
            const cls = isActive
              ? 'bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-sky-400 font-semibold'
              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 font-medium';
            return `<li><a href="${escapeSidebarHtml(pg.href)}"${ariaCurrent} class="flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${cls}"><i class="${escapeSidebarHtml(pg.icon ?? 'ph-duotone ph-arrow-circle-right')} text-sm shrink-0" aria-hidden="true"></i><span>${escapeSidebarHtml(pg.label)}</span></a></li>`;
          })
          .join('\n        ')}
      </ul>
    </div>`;

  return tocHtml + modulesHtml;
}
