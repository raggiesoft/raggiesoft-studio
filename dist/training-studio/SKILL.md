---
name: raggiesoft-training-studio
description: Author, validate, and compile .rstp projects using RaggieSoft Training Studio (rstbuild.exe & TrainingStudio.exe) as part of the RaggieSoft Studio ecosystem.
---

# RaggieSoft Training Studio Agent Skill

Canonical Product Page: https://raggiesoftstudio.com/training-studio
Complete Technical Spec: https://raggiesoftstudio.com/training-studio/llms-full.txt

## Workflow
1. Author or update `annual-security.rstp` (`.rstp`) in UTF-8 plain text while preserving comments.
2. Run `rstbuild.exe annual-security.rstp --standard=scorm2004-4th --emit-vpat --diagnostics=json` in headless CI/CD or workstation terminals.
3. Inspect structured JSON diagnostics (`--diagnostics=json`) and verify generated HTML5 VPAT 2.5 compliance output.
