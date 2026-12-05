---
name: raggiesoft-showcase-studio
description: Author, validate, and compile .rssp / .rssc projects using RaggieSoft Showcase Studio (rssbuild.exe & ShowcaseStudio.exe) as part of the RaggieSoft Studio ecosystem.
---

# RaggieSoft Showcase Studio Agent Skill

Canonical Product Page: https://raggiesoftstudio.com/showcase-studio
Complete Technical Spec: https://raggiesoftstudio.com/showcase-studio/llms-full.txt

## Workflow
1. Author or update `field-media.rssp` (`.rssp / .rssc`) in UTF-8 plain text while preserving comments.
2. Run `rssbuild.exe field-media.rssp --target=disc-folder --arch=universal --emit-vpat` in headless CI/CD or workstation terminals.
3. Inspect structured JSON diagnostics (`--diagnostics=json`) and verify generated HTML5 VPAT 2.5 compliance output.
