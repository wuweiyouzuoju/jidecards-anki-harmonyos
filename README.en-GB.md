<h1 align="center">JideCards · 记得闪卡</h1>

<p align="center"><strong>Remember every day — JideCards.</strong><br>Simple flashcard app compatible with Anki decks. Available on HarmonyOS; iOS & Android coming soon.</p>

<p align="center">

[![CI](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml)
[![Source 26.12.20.15](https://img.shields.io/badge/source-26.12.20.15-6750a4.svg)](AppScope/app.json5)
[![HarmonyOS NEXT](https://img.shields.io/badge/platform-HarmonyOS%20NEXT-0a59f7.svg)](https://www.harmonyos.com/)
[![AppGallery](https://img.shields.io/badge/AppGallery-Download-0a59f7.svg)](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue.svg)](LICENSE)

</p>

<p align="center">
  <a href="https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare">AppGallery</a> ·
  <a href="https://jidecards.com/en-GB/">Website</a> ·
  <a href="https://jidecards.com/download/">Downloads</a> ·
  <a href="https://jidecards.com/guides/harmonyos-anki/">User Guide</a> ·
  <a href="docs/README.md">Docs</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/issues">Issues</a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.zh-HK.md">繁體中文（香港）</a> · <a href="README.zh-TW.md">繁體中文（台灣）</a> · <strong>English (UK)</strong> · <a href="README.en-US.md">English (US)</a> · <a href="README.it-IT.md">Italiano</a> · <a href="README.ja-JP.md">日本語</a> · <a href="README.vi-VN.md">Tiếng Việt</a> · <a href="README.ko-KR.md">한국어</a> · <a href="README.ru-RU.md">Русский</a> · <a href="README.de-DE.md">Deutsch</a> · <a href="README.fr-FR.md">Français</a></p>

<p align="center"><img src="hosting/assets/jidecards-26.12.17.22-desktop-01-jidecards.png" alt="JideCards" width="760"></p>

JideCards combines a native ArkTS/ArkUI interface with the pinned Anki Rust Core for storage, template rendering, scheduling, and synchronisation. It brings FSRS 6 spaced repetition, bidirectional note links, custom glass material, Xiaoyi TTS with auto-read on flip, Huawei native brushes, 3D Memory Palace, and sync via AnkiWeb, Huawei Cloud, or direct LAN pairing.

**Current source version: 26.12.20.15 (versionCode 3173)**

- **26.12.20.15 Update**: Xiaoyi TTS now adds "Auto-read on flip": every card flip or switch automatically reads the current side aloud.
- HarmonyOS is available now. iOS, iPadOS, and Android editions are planned before 15 January 2027.

> JideCards is an independent open-source project and is not affiliated with or endorsed by Ankitects, AnkiWeb, or AnkiDroid.

## Screenshots (26.12.17.22)

<table>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-01-jidecards.png" alt="Native HarmonyOS, Full Anki Core" width="280"><br><sub><b>01</b> Native HarmonyOS, Full Anki Core</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-02-fsrs6.png" alt="FSRS 6 Memory Algorithm" width="280"><br><sub><b>02</b> FSRS 6 Memory Algorithm</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-03-note-links.png" alt="Bidirectional Links" width="280"><br><sub><b>03</b> Bidirectional Links</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-04-glass.png" alt="Custom Glass Material" width="280"><br><sub><b>04</b> Custom Glass Material</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-05-xiaoyi-tts.png" alt="Xiaoyi Read-Aloud & TTS" width="280"><br><sub><b>05</b> Xiaoyi Read-Aloud & TTS</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-06-huawei-brushes.png" alt="Huawei Native Brushes" width="280"><br><sub><b>06</b> Huawei Native Brushes</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-07-memory-palace.png" alt="Jide Memory Palace" width="280"><br><sub><b>07</b> Jide Memory Palace</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-08-sync.png" alt="Sync & Backup" width="280"><br><sub><b>08</b> Sync & Backup</sub></td>
  </tr>
</table>

## Get Started

1. **Import or create decks** — Bring existing Anki decks via .apkg import with words, examples, and media intact — or start fresh.
2. **Recall first, then rate** — Reveal the answer and rate how well you remembered. FSRS schedules stronger cards farther into the future.
3. **Continue across devices** — Synchronise cards, media, and review history via AnkiWeb, Huawei Cloud backup, or direct LAN device pairing.

## Use Cases

- **Vocabulary** — Keep words and example sentences on the front, meanings on the back, with typing practice and APKG imports.
- **Key concepts** — Break formulas, definitions, and exam topics into atomic Q&A cards, or occlude labels on diagrams and maps.
- **Spaced repetition** — Active recall before flipping, followed by FSRS 6 scheduling tailored to your real memory curve.

## Capabilities

| Area | Details |
| --- | --- |
| Scheduling & review | Anki 26.05 Core, FSRS 6 with parameter optimisation, 4-button or 2-button rating, undo/redo, bury & suspend. |
| Card formats | Basic, cloze, type-answer, and image occlusion; images, audio, MathJax, mhchem, and MathML. |
| Voice & handwriting | Xiaoyi read-aloud with auto-read on flip, TTS generation, and Huawei native brush annotation. |
| Links & 3D palace | Bidirectional note references with preview, 3D Memory Palace linking, and optional Anki desktop add-on. |
| Themes & glass | Custom glass and flat materials, independent module/button/dialogue opacity, 7 presets, custom colours & wallpapers. |
| Sync & backup | AnkiWeb & custom sync servers, Huawei Cloud full backups, experimental LAN device link, auto backups. |
| Import & export | .apkg / .colpkg, CSV / TSV / TXT, system file associations, and plain-text export. |
| 12 locales | Simplified & Traditional Chinese (HK/TW), English (UK/US), IT, JA, VI, KO, RU, DE, and FR. |

## JIDE In-App Assistant

Discuss study progress, learn app features, read documents, and manage cards with natural language. Every library change produces an editable draft that requires explicit confirmation before writing. Hidden by default.

## Native HarmonyOS UI, Real Anki Core

Navigation, deck lists, settings, and stats are built natively with ArkTS / ArkUI. The Anki Rust Core connects through a C ABI and Node-API bridge. Card templates render inside HarmonyOS Web components for full Anki compatibility.

## Deep Dives & Guides

- [Anki Core & FSRS](https://jidecards.com/guides/anki-core-vs-wrapper/)
- [Bidirectional Links](https://jidecards.com/features/bi-directional-links/)
- [3D Memory Palace](https://jidecards.com/ecosystem/memory-palace/)
- [JIDE, TTS & Brushes](https://jidecards.com/features/jide-ai-and-native/)
- [Study Use Cases](https://jidecards.com/use-cases/)
- [Downloads](https://jidecards.com/download/)

## FAQ

### Which devices are supported?

JideCards targets HarmonyOS NEXT phones, tablets, and PCs (minimum API 21).

### Can I use my existing Anki decks?

Yes. Import .apkg files directly, or sign in to AnkiWeb to continue your existing review history.

### Is it free and open source?

Yes. Free to download under AGPL-3.0-or-later, hosted on GitHub, Gitee, and GitCode.

## Build from Source

The Rust backend pins Anki 26.05 (commit e64c6b1). Requires DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x, and Rust 1.92.0. See README.md and docs/development/mac-build.md for full steps.

- [Full Documentation (Chinese)](README.md) · [docs/README.md](docs/README.md) · [LICENSE](LICENSE)

## Source Code & Licence

AGPL-3.0-or-later · Independently developed and maintained by 可塑性天赋 (wuweiyouzuoju).
