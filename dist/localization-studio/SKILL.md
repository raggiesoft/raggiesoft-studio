---
name: raggiesoft-localization-studio
description: Author, validate, and compile .rsloc / XLIFF 2.1 projects using RaggieSoft Localization Studio (rsloc.exe & LocalizationStudio.exe) as part of the RaggieSoft Studio ecosystem.
---

# RaggieSoft Localization Studio Agent Skill

Canonical Product Page: https://raggiesoftstudio.com/localization-studio
Complete Technical Spec: https://raggiesoftstudio.com/localization-studio/llms-full.txt

## Workflow
1. Author or update `suite-strings.rsloc` (`.rsloc / XLIFF 2.1`) in UTF-8 plain text while preserving comments.
2. Run `rsloc.exe suite-strings.rsloc --verify-placeholders --verify-accelerators --emit-vpat` in headless CI/CD or workstation terminals.
3. Inspect structured JSON diagnostics (`--diagnostics=json`) and verify generated HTML5 VPAT 2.5 compliance output.
