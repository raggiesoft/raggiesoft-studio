---
name: raggiesoft-delivery-studio
description: Author, validate, and compile .rsdp / .rsds / .rssc projects using RaggieSoft Delivery Studio (rsdeliver.exe & DeliveryStudio.exe) as part of the RaggieSoft Studio ecosystem.
---

# RaggieSoft Delivery Studio Agent Skill

Canonical Product Page: https://raggiesoftstudio.com/delivery-studio
Complete Technical Spec: https://raggiesoftstudio.com/delivery-studio/llms-full.txt

## Workflow
1. Author or update `app.rsdp` (`.rsdp / .rsds / .rssc`) in UTF-8 plain text while preserving comments.
2. Run `rsdeliver.exe app.rsdp --arch=x64 --universal --emit-web-bootstrapper --emit-release-manifest --emit-vpat` in headless CI/CD or workstation terminals.
3. Inspect structured JSON diagnostics (`--diagnostics=json`) and verify generated HTML5 VPAT 2.5 compliance output.
