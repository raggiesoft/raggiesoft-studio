---
name: raggiesoft-help-studio
description: Author, validate, and compile .rshp / .rshm.json projects using RaggieSoft Help Studio (rshbuild.exe & HelpStudio.exe) as part of the RaggieSoft Studio ecosystem.
---

# RaggieSoft Help Studio Agent Skill

Canonical Product Page: https://raggiesoftstudio.com/help-studio
Complete Technical Spec: https://raggiesoftstudio.com/help-studio/llms-full.txt

## Workflow
1. Author or update `workstation-manual.rshp` (`.rshp / .rshm.json`) in UTF-8 plain text while preserving comments.
2. Run `rshbuild.exe workstation-manual.rshp --emit-module --emit-web-portal --emit-vpat` in headless CI/CD or workstation terminals.
3. Inspect structured JSON diagnostics (`--diagnostics=json`) and verify generated HTML5 VPAT 2.5 compliance output.
