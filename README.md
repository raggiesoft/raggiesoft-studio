# RaggieSoft Studio — Enterprise B2B Web Portal (`https://raggiesoftstudio.com`)

Clean-room static B2B web portal for **RaggieSoft Studio**, bridging bottom-up engineering evaluation (**RaggieSoft Installer Studio v0.1.0 Open Technical Preview**) with top-down Enterprise / Fortune 500 procurement, InfoSec, Legal, and Accessibility governance ahead of `v1.0 GA`.

## Architecture & Standards
- **Zero-Database Static Stack:** Astro static configuration (`output: 'static'`), **Tailwind CSS v4** (`@tailwindcss/node`), strict **TypeScript**, and dependency-free **Vanilla JavaScript (ES6+)**. Zero SQL, zero ORMs, zero third-party analytics, and zero cookie banners.
- **Single Source of Truth (`src/data/release.json`):** Drives all version strings, Windows 11 `x64`/`ARM64` download URLs, `SHA-256` checksum tables, VPAT 2.5 conformance links, 3D retail box art, and 8-tool development status across every route.
- **100% B2B Brand Isolation:** Dedicated enterprise top navigation (`Platform`, `Why Switch`, `Trust & Compliance`, `Licensing`, `Docs`) with zero consumer network headers or creative bleed.
- **Code-Level Accessibility:** Engineered to **WCAG 2.2 Level AA**, Revised Section 508, and ADA Title II standards across Light and Dark modes (`prefers-color-scheme` + manual toggle, `prefers-reduced-motion`, full keyboard tab/disclosure navigation).

## Local Build & Verification
```bash
npm run build
npm run preview
```

## Licensing Notice
Website template source code in this repository is licensed under the MIT License. **RaggieSoft Studio desktop/CLI software binaries** are proprietary commercial software governed by the **RaggieSoft Studio Software License Terms** (`/licensing`), with public grammar schemas (`/schemas/v1/*`), `/llms.txt`, and `/SKILL.md` published under **CC BY 4.0**.
