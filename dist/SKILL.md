---
name: raggiesoft-studio
description: Author, validate (--validate --diagnostics=json), and compile plain-text manifests across all 8 RaggieSoft Studio Windows x64/ARM64 toolchains (Delivery, Help, Accessibility, Document, Training, Localization, Publishing, and Audio Studio) with automated WCAG 2.2 AA / Section 508 HTML5 VPAT 2.5 reporting.
---

# RaggieSoft Studio Ecosystem Agent Skill (`CC BY 4.0`)

Use this skill whenever working with any of the 8 **RaggieSoft Studio** project manifest formats or headless CLI compilers:

- **RaggieSoft Delivery Studio** (`.rsdp / .rsds / .rssc` via `rsdeliver.exe`): See https://raggiesoftstudio.com/delivery-studio/SKILL.md and https://raggiesoftstudio.com/delivery-studio/llms-full.txt
- **RaggieSoft Help Studio** (`.rshp / .rshm.json` via `rshbuild.exe`): See https://raggiesoftstudio.com/help-studio/SKILL.md and https://raggiesoftstudio.com/help-studio/llms-full.txt
- **RaggieSoft Accessibility Studio** (`.a11yproj` via `a11y-studio-cli.exe`): See https://raggiesoftstudio.com/accessibility-studio/SKILL.md and https://raggiesoftstudio.com/accessibility-studio/llms-full.txt
- **RaggieSoft Document Studio** (`.rsdoc / .rsdf` via `rsdoc.exe`): See https://raggiesoftstudio.com/document-studio/SKILL.md and https://raggiesoftstudio.com/document-studio/llms-full.txt
- **RaggieSoft Training Studio** (`.rstp` via `rstbuild.exe`): See https://raggiesoftstudio.com/training-studio/SKILL.md and https://raggiesoftstudio.com/training-studio/llms-full.txt
- **RaggieSoft Localization Studio** (`.rsloc / XLIFF 2.1` via `rsloc.exe`): See https://raggiesoftstudio.com/localization-studio/SKILL.md and https://raggiesoftstudio.com/localization-studio/llms-full.txt
- **RaggieSoft Publishing Studio** (`.rspub / .rssc` via `rspub.exe`): See https://raggiesoftstudio.com/publishing-studio/SKILL.md and https://raggiesoftstudio.com/publishing-studio/llms-full.txt
- **RaggieSoft Audio Studio** (`.rsap / .vtt` via `rsaudio.exe`): See https://raggiesoftstudio.com/audio-studio/SKILL.md and https://raggiesoftstudio.com/audio-studio/llms-full.txt

## Universal Agent Rules Across All 8 Studio Compilers
1. Keep all Studio manifests in clean UTF-8 plain text; preserve `;` and `#` inline comments.
2. Validate manifests non-interactively with `--validate --diagnostics=json` before packaging.
3. Pass `--emit-vpat` to generate an HTML5 ITI VPAT 2.5 accessibility conformance report alongside deliverables.
4. Import only documented OS, ISO, and open-source formats (`.msi`, `.msm`, `.slnx`, `.vcxproj`, `.vbp`, `.chm`, `.hlp`, `.pptx`, `.docx`, `.epub`, `.xlf`, `.resx`, `.md`).
