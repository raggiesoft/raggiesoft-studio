---
name: raggiesoft-publishing-studio
description: Scaffold, import (.epub, .docx, Markdown), design WCAG 2.2 AA reading themes, audit Story Crossroads (@if-path & 'use crossroads;') branch graphs, generate Indie Publisher Shelves, and compile Bring-Your-Own Authenticode Add-On installers for RaggieSoft Book Reader using RaggieSoft Publishing Studio (rspub.exe & PublishingStudio.exe).
---

# RaggieSoft Publishing Studio (`.rspub` / `.rsbp`) Authoring Skill

Read `llms-full.txt` in this folder for the complete `.rspub` manifest schema, diagnostic codes (`RSP001`–`RSP040`), Story Crossroads graph rules, and CLI workflow.

## Core CLI Commands (`rspub.exe`, plus `rsbook.exe` alias)

1. `rspub.exe init <folder> [--crossroads] [--slug=<slug>] [--title=<title>] [--author=<name>] [--publisher=<imprint>]`
2. `rspub.exe import <manuscript.epub|manuscript.docx|md-folder> <target-project-dir>`
3. `rspub.exe validate [--diagnostics=json] <project.rspub>`
4. `rspub.exe build <project.rspub> [--out-dir=<dir>]`
5. `rspub.exe pack <project.rspub> [--arch=arm64|x64|universal] [--wizard=<layout>] [--cert-thumbprint=<SHA1> | --pfx=<cert.pfx> | --unsigned-local-test]`
6. `rspub.exe shelf <projects-dir> [--out-dir=<dir>] [--base-url=<https-url>]`
7. `rspub.exe --list-certs` / `rspub.exe --emit-vpat <project.rspub> <out-dir>`

## Non-Negotiable Bring-Your-Own Authenticode Rule (`RSP040`)

- Third-party book authors MUST sign distributable Add-On installers with **their own** Authenticode certificate (`[Signing] Thumbprint`, `PfxPath`, or their own Azure Signing credentials).
- Never use RaggieSoft's publisher name or signing certificates for third-party books; pass `--unsigned-local-test` only for local testing on the author's own machine.
