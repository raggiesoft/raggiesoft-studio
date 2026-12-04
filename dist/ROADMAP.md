# RaggieSoft Installer Studio — Public Engineering Roadmap

**Product:** RaggieSoft Installer Studio (*Install Without Limits* — Flagship Pillar of **RaggieSoft Studio**)  
**Official Suite Portal:** [https://raggiesoftstudio.com](https://raggiesoftstudio.com) • **Editions Matrix:** [EDITIONS_AND_RAGGIESCRIPT.md](EDITIONS_AND_RAGGIESCRIPT.md) • [https://raggiesoftstudio.com/installer-studio/editions](https://raggiesoftstudio.com/installer-studio/editions) • **Visual Tour:** [https://raggiesoftstudio.com/installer-studio/screenshots](https://raggiesoftstudio.com/installer-studio/screenshots) • **Web Roadmap:** [https://raggiesoftstudio.com/installer-studio/roadmap](https://raggiesoftstudio.com/installer-studio/roadmap)  
**Current Baseline:** `v0.1.0` (`0.1.x` Point-Release Series) • **License:** MIT License

---

## Core Engineering Charter & `v1.0.0 GA` North Star

1. **Unified `v0.1.0` Baseline & Human-Reviewed Versioning**: Every product across **RaggieSoft Studio** and RaggieSoft's consumer desktop lineup starts cleanly at **`v0.1.0`**, advancing through deliberate **`0.1.x`** point releases as iterative refinements land—reserving minor (`0.2.x`) and major (`1.x.x`) version bumps strictly for explicit human QA sign-off.
2. **The `v1.0.0 GA` Dogfood North Star**: Version `1.0.0 GA` is defined by a concrete real-world bar—reaching the exact milestone where **100% of RaggieSoft's own Windows desktop applications, classic VB6 utilities (*StoreTrainer*), interactive novels, and supporter audio archives** are packaged, documented, signed, updated, and distributed exclusively with **RaggieSoft Studio**.
3. **Zero Third-Party Runtime Dependencies**: Every binary in the suite (`InstallerStudio.exe`, `DialogSampler.exe`, `instbuild.exe`, `SetupWizard.exe`, `RsscMsiCa.dll`, `RsPatch.exe`, `RsUpdate.exe`, `raggiescript.exe`, `msiprism.exe`, `rswsfx.exe`, and `RaggieSoftHelp.exe`) is compiled as static `/MT` native Win32 C++20 for both **`x64`** and **`ARM64`**—relying solely on stock Windows 11 `System32` libraries.
4. **100% WCAG 2.2 Level AA & Live OS Theme Support**: Full keyboard navigation, native Windows UI Automation semantics (`Narrator`, `NVDA`, `JAWS`), Windows Contrast Themes (`SPI_GETHIGHCONTRAST`), custom-subclassed Dark Mode controls, 32-bit ARGB vector `SysTreeView32` hierarchies, live `WM_SETTINGCHANGE(ImmersiveColorSet)` Light/Dark hot-swapping, enforced WCAG contrast checks on custom publisher branding, and compiler-generated HTML5 **VPAT 2.5** conformance reports (`--emit-vpat`).
5. **First-Class AI Coding Agent Support**: Plain-text, comment-preserving `.rsip` projects, `.rsis` suites, and `.rsii` includes paired with built-in `instbuild.exe --mcp` JSON-RPC 2.0 server, SARIF 2.1.0 diagnostics, and compiler-emitted `/llms.txt`, `/llms-full.txt`, and `SKILL.md` specifications (`--emit-ai-spec`).
6. **Official Four Editions (`Community` • `Essentials` • `Developer` • `Architect`) & `Community == 100% Architect Parity`**: **Community Edition** (free for hobbyists, solo creators, educators, students, non-profits, and open-source maintainers) permanently maintains **100% technical feature parity with Architect Edition**, with zero watermarks and 100% publisher-owned `VERSIONINFO` metadata.

---

## Milestone Overview (`v0.1.0` → `v1.0.0 GA` & Post-1.0)

| Milestone | Focus Area | Status |
| :--- | :--- | :--- |
| **`v0.1.0`** | **Unified Suite-Wide Public Baseline**: 3-Mode Convertible Commercial UI Shell (`WorkstationClassic`, `FluentCompact` + `Ctrl+P`, & `TabbedRibbon`), 11 Multi-DPI (`16px`–`256px`) ARGB `.ico` Assets, 12-View C++20 IDE, All 11 Selectable Wizard Styles & Interactive `DialogSampler.exe`, Relational `.MSI` / `.MSM` / `.MST` / `.MSP`, Hybrid `RaggieScript MSI` (`RsscMsiCa.dll`) & `RaggieScript EXE`, Multi-Step Unified Suites, Read-Only Verified Add-Ons, `rswsfx.exe`, `msiprism.exe`, `RsPatch.exe`, DRY `RsUpdate.exe`, Built-In `--mcp` Server, Clean-Room OS/OSS Importers, Offline ECDSA `.rswlic` Licensing, & Microsoft Azure Artifact Signing | **Shipped (Current)** |
| **`v0.1.x`** | **Iterative Quality, Convertible UI Rollout & Authoring Refinements**: Continuous polish across all shipped Studio IDEs, expanded `RaggieScript` standard library & reference documentation via Help Studio, dialog layout ergonomics, and real-world packaging dogfood feedback | **Active Point-Release Track** |
| **`v0.2` – `v0.9`** | **Remaining Studio Workstations & Exhaustive Reference Manual**: Native static `/MT` C++20 implementations of *Document Studio* (`PDF/UA-1`), *Localization Studio*, *Launcher Studio*, & *Audio Studio*, static `/MT` C++20 migrations for *Accessibility Studio* & *Training Studio*, Signing Studio UI, and exhaustive NSIS / `MSI.CHM`-caliber multi-book Help Studio documentation | **Planned Pre-GA** |
| **`v1.0.0 GA`** | **Production General Availability Cutover**: Full 10-tool static `/MT` Win32 C++20 RaggieSoft Studio suite, complete multi-book offline & web `F1` manuals with caret-aware symbol lookup, and 100% QA-verified production dogfood cutover | **GA Target** |
| **`v1.1+` (Post-1.0)** | **Disposable Windows Sandbox (`.wsb`) Setup Capture, Visual Studio `.vsix` Extension, Declarative Services/Firewall/XML/JSON Config Patchers, In-Process `.MSIXBUNDLE`, 20-Language `I18N` + RTL, & CycloneDX/SPDX `--emit-sbom`** | **Post-1.0 Expansion** |
