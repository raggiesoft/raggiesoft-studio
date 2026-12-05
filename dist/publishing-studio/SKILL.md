---
name: raggiesoft-publishing-studio
description: Author, validate, and compile .rspub / .rssc projects using RaggieSoft Publishing Studio (rspub.exe & PublishingStudio.exe) as part of the RaggieSoft Studio ecosystem.
---

# RaggieSoft Publishing Studio Agent Skill

Canonical Product Page: https://raggiesoftstudio.com/publishing-studio
Complete Technical Spec: https://raggiesoftstudio.com/publishing-studio/llms-full.txt

## Workflow
1. Author or update `quarterly-journal.rspub` (`.rspub / .rssc`) in UTF-8 plain text while preserving comments.
2. Run `rspub.exe pack quarterly-journal.rspub --cert-thumbprint=<SHA1> --emit-shelf --emit-vpat` in headless CI/CD or workstation terminals.
3. Inspect structured JSON diagnostics (`--diagnostics=json`) and verify generated HTML5 VPAT 2.5 compliance output.
