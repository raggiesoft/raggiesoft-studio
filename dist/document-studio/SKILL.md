---
name: raggiesoft-document-studio
description: Author, validate, and compile .rsdp projects using RaggieSoft Document Studio (rsdbuild.exe & DocumentStudio.exe) as part of the RaggieSoft Studio ecosystem.
---

# RaggieSoft Document Studio Agent Skill

Canonical Product Page: https://raggiesoftstudio.com/document-studio
Complete Technical Spec: https://raggiesoftstudio.com/document-studio/llms-full.txt

## Workflow
1. Author or update `operations-manual.rsdp` (`.rsdp`) in UTF-8 plain text while preserving comments.
2. Run `rsdbuild.exe operations-manual.rsdp --verify-matterhorn --emit-html --emit-vpat` in headless CI/CD or workstation terminals.
3. Inspect structured JSON diagnostics (`--diagnostics=json`) and verify generated HTML5 VPAT 2.5 compliance output.
