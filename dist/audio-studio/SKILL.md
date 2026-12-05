---
name: raggiesoft-audio-studio
description: Author, validate, and compile .rsap / .vtt projects using RaggieSoft Audio Studio (rsaudio.exe & AudioStudio.exe) as part of the RaggieSoft Studio ecosystem.
---

# RaggieSoft Audio Studio Agent Skill

Canonical Product Page: https://raggiesoftstudio.com/audio-studio
Complete Technical Spec: https://raggiesoftstudio.com/audio-studio/llms-full.txt

## Workflow
1. Author or update `studio-session.rsap` (`.rsap / .vtt`) in UTF-8 plain text while preserving comments.
2. Run `rsaudio.exe pack studio-session.rsap --verify-vtt --verify-isrc --emit-vpat` in headless CI/CD or workstation terminals.
3. Inspect structured JSON diagnostics (`--diagnostics=json`) and verify generated HTML5 VPAT 2.5 compliance output.
