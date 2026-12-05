---
name: raggiesoft-accessibility-studio
description: Author, validate, and compile .a11yproj projects using RaggieSoft Accessibility Studio (a11y-studio-cli.exe & AccessibilityStudio.exe) as part of the RaggieSoft Studio ecosystem.
---

# RaggieSoft Accessibility Studio Agent Skill

Canonical Product Page: https://raggiesoftstudio.com/accessibility-studio
Complete Technical Spec: https://raggiesoftstudio.com/accessibility-studio/llms-full.txt

## Workflow
1. Author or update `portal.a11yproj` (`.a11yproj`) in UTF-8 plain text while preserving comments.
2. Run `a11y-studio-cli.exe portal.a11yproj --format=sarif --out=a11y-results.sarif --emit-vpat` in headless CI/CD or workstation terminals.
3. Inspect structured JSON diagnostics (`--diagnostics=json`) and verify generated HTML5 VPAT 2.5 compliance output.
