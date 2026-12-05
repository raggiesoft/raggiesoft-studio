/**
 * ============================================================================
 * FILE: public/scripts/studio-ui.js
 * PROPERTY: https://raggiesoftstudio.com (RaggieSoft Studio Enterprise Portal)
 * STACK: Dependency-Free Vanilla JavaScript (ES6+) • Zero Third-Party Telemetry
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW FOR 100-LEVEL READERS:
 *   What is this file, and why is it written in pure Vanilla JavaScript?
 *     Enterprise procurement and InfoSec reviewers prefer zero-bloat websites
 *     that work instantly without downloading heavy JavaScript frameworks or
 *     external tracking beacons. Every page on `raggiesoftstudio.com` renders
 *     complete, readable HTML and honors CSS `prefers-color-scheme` and
 *     `prefers-reduced-motion` even with JavaScript disabled; this lightweight
 *     script progressively enhances five accessible UI controls:
 *
 *       1. 3-State Color Theme Switcher (`[data-theme-toggle]`):
 *          Cycles deterministically in the order:
 *            `auto` (default — follows OS `prefers-color-scheme` live)
 *              -> `light` (manual Light Mode override)
 *              -> `dark`  (manual Dark Mode override)
 *              -> `auto`
 *          Updates `<html data-theme="...">`, persists explicit `'light'` or
 *          `'dark'` choices in `localStorage` (`rs-studio-theme`, clearing
 *          storage when returning to `'auto'`), updates both the desktop header
 *          button and the mobile hamburger-menu button, and announces changes
 *          through `#studio-live-announcer`.
 *
 *       2. Single-Hamburger Mobile Header (`[data-rs-mobile-toggle]`):
 *          Opens and closes `#header-navigation-panel` on viewports `< 1024px`,
 *          closes automatically when `Escape` is pressed (returning keyboard
 *          focus to the toggle button!) or when the user taps outside.
 *
 *       3. WAI-ARIA Dual-Audience Tabs (`[role="tablist"]`):
 *          Implements full W3C WAI-ARIA Authoring Practices for switching
 *          between Executive Compliance and Engineering CLI views—supporting
 *          `ArrowLeft`, `ArrowRight`, `Home`, and `End` keys!
 *
 *       4. Copy-to-Clipboard Controls (`[data-copy-text]`):
 *          Copies SHA-256 checksums or CLI commands to the system clipboard
 *          and announces confirmation via a polite `aria-live` region.
 *
 *       5. Native `<dialog>` Screenshot & Box Art Lightbox (`[data-open-dialog]`):
 *          Opens full-resolution product screenshots and 3D retail boxes inside
 *          accessible native `<dialog>` modals with backdrop and `Escape` close.
 * ============================================================================
 */

(function initRaggieSoftStudioUi() {
  'use strict';

  const liveStatus = document.getElementById('studio-live-announcer');

  // --------------------------------------------------------------------------
  // 1. 3-STATE THEME TOGGLE (`auto` [default] -> `light` -> `dark` -> `auto`)
  // --------------------------------------------------------------------------
  const STORAGE_KEY = 'rs-studio-theme';
  const THEME_ORDER = ['auto', 'light', 'dark'];
  const rootEl = document.documentElement;
  const themeButtons = document.querySelectorAll('[data-theme-toggle]');

  /**
   * Reads the visitor's saved theme preference from `localStorage`.
   * Returns `'auto'` whenever no explicit override is saved (default behavior).
   *
   * @returns {'auto' | 'light' | 'dark'}
   */
  function readSavedThemeMode() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch (_err) {
      // Ignore storage errors in locked-down enterprise private-browsing policies.
    }
    return 'auto';
  }

  /**
   * Computes the next mode in the 3-state cycle: `auto -> light -> dark -> auto`.
   *
   * @param {'auto' | 'light' | 'dark'} current
   * @returns {'auto' | 'light' | 'dark'}
   */
  function getNextThemeMode(current) {
    const idx = THEME_ORDER.indexOf(current);
    return THEME_ORDER[(idx + 1) % THEME_ORDER.length];
  }

  /**
   * Applies `mode` (`'auto'`, `'light'`, or `'dark'`) onto `<html data-theme="...">`,
   * synchronizes visible text and accessible `aria-label` descriptions on both
   * the desktop header button and the mobile hamburger-menu button, and
   * optionally announces the new state to screen readers.
   *
   * @param {'auto' | 'light' | 'dark'} mode
   * @param {boolean} announce
   */
  function applyThemeMode(mode, announce) {
    rootEl.setAttribute('data-theme', mode);

    const desktopTitleMap = {
      auto: 'Auto',
      light: 'Light',
      dark: 'Dark'
    };
    const mobileTitleMap = {
      auto: 'Theme: Auto (System)',
      light: 'Theme: Light',
      dark: 'Theme: Dark'
    };
    const ariaMap = {
      auto: 'Color theme: Auto (follows system). Activate to switch to Light mode.',
      light: 'Color theme: Light. Activate to switch to Dark mode.',
      dark: 'Color theme: Dark. Activate to switch to Auto system mode.'
    };
    const liveAnnouncementMap = {
      auto: 'Color theme set to Auto (follows system preference).',
      light: 'Color theme set to Light mode.',
      dark: 'Color theme set to Dark mode.'
    };

    themeButtons.forEach((btn) => {
      const isMobileBtn = btn.getAttribute('data-theme-mobile') === 'true';
      const labelSpan = btn.querySelector('[data-theme-label]');
      if (labelSpan) {
        labelSpan.textContent = isMobileBtn ? mobileTitleMap[mode] : desktopTitleMap[mode];
      }
      btn.setAttribute('aria-label', ariaMap[mode]);
      btn.setAttribute('data-theme-state', mode);
    });

    if (announce && liveStatus) {
      liveStatus.textContent = liveAnnouncementMap[mode];
    }
  }

  // Initialize from saved preference (defaulting cleanly to `'auto'`).
  applyThemeMode(readSavedThemeMode(), false);

  // Cycle `auto -> light -> dark -> auto` whenever any theme button is activated.
  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const currentAttr = rootEl.getAttribute('data-theme');
      const currentMode =
        currentAttr === 'light' || currentAttr === 'dark' ? currentAttr : 'auto';
      const nextMode = getNextThemeMode(currentMode);

      try {
        if (nextMode === 'auto') {
          localStorage.removeItem(STORAGE_KEY);
        } else {
          localStorage.setItem(STORAGE_KEY, nextMode);
        }
      } catch (_err) {
        // Ignore storage errors in locked-down enterprise private-browsing policies.
      }

      applyThemeMode(nextMode, true);
    });
  });

  // --------------------------------------------------------------------------
  // 2. SINGLE-HAMBURGER MOBILE HEADER DRAWER (`< 1024px` WCAG 2.2 AA Standard)
  // --------------------------------------------------------------------------
  const mobileToggle = document.querySelector('[data-rs-mobile-toggle]');
  const mobilePanel = document.getElementById('header-navigation-panel');

  /**
   * Sets the open/closed state of the mobile navigation drawer and optionally
   * returns keyboard focus to the hamburger button when dismissed via `Escape`.
   *
   * @param {boolean} open - True to expand the menu, false to collapse it.
   * @param {boolean} returnFocus - True to move focus back to `mobileToggle`.
   */
  function setMobileMenuOpen(open, returnFocus) {
    if (!mobileToggle || !mobilePanel) return;
    mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileToggle.setAttribute(
      'aria-label',
      open ? 'Close main navigation menu' : 'Open main navigation menu'
    );
    mobilePanel.classList.toggle('is-open', open);
    if (!open && returnFocus) {
      mobileToggle.focus();
    }
  }

  if (mobileToggle && mobilePanel) {
    mobileToggle.addEventListener('click', () => {
      const currentlyOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!currentlyOpen, false);
    });

    // Close the mobile menu automatically when tapping any navigation link inside it
    // (note: tapping the `<button data-theme-toggle>` inside the menu intentionally
    // keeps the drawer open so visitors can cycle Auto -> Light -> Dark comfortably!).
    mobilePanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenuOpen(false, false));
    });

    // Close on `Escape` key and return focus directly to the toggle button.
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && mobileToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenuOpen(false, true);
      }
    });

    // Close if the user clicks outside the header while the mobile drawer is open.
    document.addEventListener('click', (ev) => {
      if (mobileToggle.getAttribute('aria-expanded') !== 'true') return;
      const target = ev.target;
      if (
        target instanceof Node &&
        !mobilePanel.contains(target) &&
        !mobileToggle.contains(target)
      ) {
        setMobileMenuOpen(false, false);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 3. ACCESSIBLE WAI-ARIA TABLISTS (`ArrowLeft` / `ArrowRight` / `Home` / `End`)
  // --------------------------------------------------------------------------
  document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    if (tabs.length === 0) return;

    /**
     * Activates `selectedTab`, hides sibling `tabpanel` elements, and optionally
     * moves keyboard focus onto the newly selected tab.
     *
     * @param {Element} selectedTab - The `[role="tab"]` button to activate.
     * @param {boolean} moveFocus - True when triggered via keyboard arrow navigation.
     */
    function activateTab(selectedTab, moveFocus) {
      tabs.forEach((tab) => {
        const isSelected = tab === selectedTab;
        tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
        const panelId = tab.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) {
          panel.hidden = !isSelected;
        }
      });
      if (moveFocus && selectedTab instanceof HTMLElement) {
        selectedTab.focus();
      }
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateTab(tab, false));
      tab.addEventListener('keydown', (ev) => {
        if (!(ev instanceof KeyboardEvent)) return;
        let nextIdx = -1;
        if (ev.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (ev.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (ev.key === 'Home') nextIdx = 0;
        else if (ev.key === 'End') nextIdx = tabs.length - 1;

        if (nextIdx >= 0) {
          ev.preventDefault();
          activateTab(tabs[nextIdx], true);
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 4. COPY-TO-CLIPBOARD BUTTONS (`[data-copy-text]` + Polite Live Region)
  // --------------------------------------------------------------------------
  document.querySelectorAll('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy-text') || '';
      const labelEl = btn.querySelector('[data-copy-label]');
      const originalText = labelEl ? labelEl.textContent : btn.textContent;
      if (!value || !navigator.clipboard) return;

      try {
        await navigator.clipboard.writeText(value);
        if (labelEl) {
          labelEl.textContent = 'Copied';
        } else {
          btn.textContent = 'Copied';
        }
        if (liveStatus) {
          liveStatus.textContent = 'Copied value to clipboard.';
        }
        window.setTimeout(() => {
          if (labelEl) {
            labelEl.textContent = originalText;
          } else {
            btn.textContent = originalText;
          }
        }, 1800);
      } catch (_err) {
        // Clipboard API may be restricted on non-HTTPS local file previews.
      }
    });
  });

  // --------------------------------------------------------------------------
  // 5. NATIVE `<dialog>` LIGHTBOX VIEWER FOR BOX ART & SCREENSHOTS
  // --------------------------------------------------------------------------
  document.querySelectorAll('[data-open-dialog]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const dlgId = trigger.getAttribute('data-open-dialog');
      const dlg = dlgId ? document.getElementById(dlgId) : null;
      if (dlg instanceof HTMLDialogElement && typeof dlg.showModal === 'function') {
        dlg.showModal();
      }
    });
  });

  document.querySelectorAll('dialog.studio-lightbox').forEach((dlg) => {
    if (!(dlg instanceof HTMLDialogElement)) return;
    dlg.querySelectorAll('[data-close-dialog]').forEach((closeBtn) => {
      closeBtn.addEventListener('click', () => dlg.close());
    });
    // Clicking the dimmed backdrop outside the modal panel closes the dialog cleanly.
    dlg.addEventListener('click', (ev) => {
      if (ev.target === dlg) {
        dlg.close();
      }
    });
  });
})();
