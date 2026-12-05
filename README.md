# RaggieSoft Studio — 10-Product Enterprise & Creator Ecosystem Portal (`https://raggiesoftstudio.com`)

Clean-room static web portal for **RaggieSoft Studio**—organizing all ten native Windows `x64` & `ARM64` RaggieSoft Studio workstations and headless CI/CD compilers on co-equal footing as one integrated software delivery, accessibility compliance, documentation, training, localization, and digital publishing ecosystem.

## Ecosystem Architecture & Standards
- **Co-Equal 10-Product Architecture:**
  - **Pillar 01 — Packaging & Zero-Infrastructure Delivery:** `Installer Studio` (`/installer-studio`), `Launcher Studio` (`/launcher-studio`), `Showcase Studio` (`/showcase-studio`)
  - **Pillar 02 — Compile-Time Accessibility & Document Compliance:** `Accessibility Studio` (`/accessibility-studio`), `Document Studio` (`/document-studio`)
  - **Pillar 03 — Workforce Training, Offline Help & Localization:** `Training Studio` (`/training-studio`), `Help Studio` (`/help-studio`), `Localization Studio` (`/localization-studio`)
  - **Open Creator Ecosystem (100% Free MIT License):** `Publishing Studio` (`/publishing-studio`), `Audio Studio` (`/audio-studio`)
- **Zero-Database Static Stack:** Astro static configuration (`output: 'static'`), **Tailwind CSS v4** (`@tailwindcss/node`), strict **TypeScript**, and dependency-free **Vanilla JavaScript (ES6+)**. Zero SQL, zero ORMs, zero third-party analytics, and zero cookie banners.
- **Data-Driven Release Promotion (`src/data/release.json` + `src/data/studio-catalog.ts`):** Only products with `"hasPublicDownload": true` expose download links (`Installer Studio` Open Technical Preview 1 + `MPL-2.0` `RaggieSoft Prism` & `RaggieSoft Capsule` today); when any sibling Studio workstation launches, updating `release.json` lights up its binary table automatically without reorganizing a single URL.
- **100% B2B Brand Isolation & WCAG 2.2 AA:** Dedicated enterprise navigation (`Products`, `Platform`, `Why Switch`, `Trust & Compliance`, `Licensing`, `Docs`, `About`), Light & Dark mode sync, full keyboard & WAI-ARIA tab/dialog support, and per-product `/llms-full.txt` & `/SKILL.md` endpoints.

## Local Build & Verification
```bash
npm run build
npm run preview
```

## Licensing Notice
Website template source code in this repository is licensed under the MIT License. The 8 commercial **RaggieSoft Studio** desktop/CLI software products are proprietary software governed by the **Common Paper Software License Agreement v1.1** (`/licensing`); **Publishing Studio** and **Audio Studio** are **MIT**; **RaggieSoft Prism** and **RaggieSoft Capsule** are **MPL-2.0**; and public grammar schemas (`/schemas/v1/*`), `/llms.txt`, and `/SKILL.md` are **CC BY 4.0**.
