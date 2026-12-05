---
name: raggiesoft-launcher-studio
description: Author, validate, and compile .rslp / catalog.json projects using RaggieSoft Launcher Studio (rslpbuild.exe & LauncherStudio.exe) as part of the RaggieSoft Studio ecosystem.
---

# RaggieSoft Launcher Studio Agent Skill

Canonical Product Page: https://raggiesoftstudio.com/launcher-studio
Complete Technical Spec: https://raggiesoftstudio.com/launcher-studio/llms-full.txt

## Workflow
1. Author or update `internal-hub.rslp` (`.rslp / catalog.json`) in UTF-8 plain text while preserving comments.
2. Run `rslpbuild.exe internal-hub.rslp --arch=x64 --arch=arm64 --emit-catalog --emit-vpat` in headless CI/CD or workstation terminals.
3. Inspect structured JSON diagnostics (`--diagnostics=json`) and verify generated HTML5 VPAT 2.5 compliance output.
