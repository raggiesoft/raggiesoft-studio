---
name: raggiesoft-installer-studio
description: Author, validate, and compile .rsip / .rsis / .rssc projects using RaggieSoft Installer Studio (instbuild.exe & InstallerStudio.exe) as part of the RaggieSoft Studio ecosystem.
---

# RaggieSoft Installer Studio Agent Skill

Canonical Product Page: https://raggiesoftstudio.com/installer-studio
Complete Technical Spec: https://raggiesoftstudio.com/installer-studio/llms-full.txt

## Workflow
1. Author or update `app.rsip` (`.rsip / .rsis / .rssc`) in UTF-8 plain text while preserving comments.
2. Run `instbuild.exe app.rsip --arch=x64 --universal --emit-vpat --diagnostics=json` in headless CI/CD or workstation terminals.
3. Inspect structured JSON diagnostics (`--diagnostics=json`) and verify generated HTML5 VPAT 2.5 compliance output.
