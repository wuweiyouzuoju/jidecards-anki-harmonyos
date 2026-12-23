<h1 align="center">JideCards · 记得闪卡</h1>

<p align="center"><strong>Jeden Tag erinnern — JideCards.</strong><br>Einfache Lernkarten-App, kompatibel mit Anki-Stapeln. Für HarmonyOS verfügbar, iOS & Android folgen.</p>

<p align="center">

[![CI](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml)
[![Source 26.12.20.15](https://img.shields.io/badge/source-26.12.20.15-6750a4.svg)](AppScope/app.json5)
[![HarmonyOS NEXT](https://img.shields.io/badge/platform-HarmonyOS%20NEXT-0a59f7.svg)](https://www.harmonyos.com/)
[![AppGallery](https://img.shields.io/badge/AppGallery-Download-0a59f7.svg)](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue.svg)](LICENSE)

</p>

<p align="center">
  <a href="https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare">AppGallery</a> ·
  <a href="https://jidecards.com/de-DE/">Website</a> ·
  <a href="https://jidecards.com/download/">Downloads</a> ·
  <a href="https://jidecards.com/guides/harmonyos-anki/">Leitfaden</a> ·
  <a href="docs/README.md">Doku</a> ·
  <a href="CHANGELOG.md">Änderungen</a> ·
  <a href="https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/issues">Issues</a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.zh-HK.md">繁體中文（香港）</a> · <a href="README.zh-TW.md">繁體中文（台灣）</a> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.en-US.md">English (US)</a> · <a href="README.it-IT.md">Italiano</a> · <a href="README.ja-JP.md">日本語</a> · <a href="README.vi-VN.md">Tiếng Việt</a> · <a href="README.ko-KR.md">한국어</a> · <a href="README.ru-RU.md">Русский</a> · <strong>Deutsch</strong> · <a href="README.fr-FR.md">Français</a></p>

<p align="center"><img src="hosting/assets/jidecards-26.12.17.22-desktop-01-jidecards.png" alt="JideCards" width="760"></p>

JideCards verbindet eine native ArkTS/ArkUI-Oberfläche mit dem fest verankerten Anki Rust Core für Speicherung, Vorlagen, Planung und Synchronisation. Mit FSRS 6, bidirektionalen Notizlinks, eigenem Glasmaterial, Xiaoyi-Vorlesen (Auto-Lesen beim Umblättern), Huawei-Stiftpinseln, 3D-Gedächtnispalast sowie AnkiWeb-, Huawei-Cloud- und LAN-Sync.

**Aktuelle Quellcode-Version: 26.12.20.15 (versionCode 3173)**

- **Update 26.12.20.15**: Xiaoyi-Vorlesen unterstützt jetzt „Automatisch vorlesen beim Umblättern“ für Vorder- und Rückseite.
- HarmonyOS ist verfügbar. iOS, iPadOS und Android sind bis zum 15. Januar 2027 geplant.

> JideCards ist ein unabhängiges Open-Source-Projekt ohne Verbindung zu Ankitects, AnkiWeb oder AnkiDroid.

## Ansichten (26.12.17.22)

<table>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-01-jidecards.png" alt="Natives HarmonyOS, voller Anki-Core" width="280"><br><sub><b>01</b> Natives HarmonyOS, voller Anki-Core</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-02-fsrs6.png" alt="FSRS-6-Algorithmus" width="280"><br><sub><b>02</b> FSRS-6-Algorithmus</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-03-note-links.png" alt="Bidirektionale Links" width="280"><br><sub><b>03</b> Bidirektionale Links</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-04-glass.png" alt="Eigenes Glasmaterial" width="280"><br><sub><b>04</b> Eigenes Glasmaterial</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-05-xiaoyi-tts.png" alt="Xiaoyi-Vorlesen & TTS" width="280"><br><sub><b>05</b> Xiaoyi-Vorlesen & TTS</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-06-huawei-brushes.png" alt="Huawei-Pinsel" width="280"><br><sub><b>06</b> Huawei-Pinsel</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-07-memory-palace.png" alt="3D-Gedächtnispalast" width="280"><br><sub><b>07</b> 3D-Gedächtnispalast</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-08-sync.png" alt="Sync & Backup" width="280"><br><sub><b>08</b> Sync & Backup</sub></td>
  </tr>
</table>

## Einstieg

1. **Stapel importieren oder erstellen** — Bestehende Anki-Stapel per .apkg inklusive Medien übernehmen oder neu anlegen.
2. **Erst erinnern, dann bewerten** — Nach dem Aufdecken die Erinnerungsstärke wählen; FSRS plant die nächste Wiederholung.
3. **Geräteübergreifend lernen** — Mit AnkiWeb, Huawei-Cloud-Backup oder direkter LAN-Kopplung synchron halten.

## Einsatz

- **Vokabeln** — Wörter und Beispielsätze auf der Vorderseite, Übersetzung auf der Rückseite inkl. Eingabeübung.
- **Fachwissen & Formeln** — Konzepte in präzise Fragen aufteilen und Grafiken per Bildverdeckung lernen.
- **Verteilte Wiederholung** — Aktives Abrufen vor dem Umdrehen und präzise FSRS-6-Intervalle.

## Funktionen

| Area | Details |
| --- | --- |
| Planung & Lernen | Anki 26.05 Core, FSRS 6 inkl. Optimierung, 4- oder 2-Tasten-Bewertung, Rückgängig/Wiederholen. |
| Kartenformate | Frage/Antwort, Lückentext, Tippen, Bildverdeckung; Bilder, Audio, MathJax, mhchem, MathML. |
| Sprache & Stift | Xiaoyi Auto-Vorlesen, TTS-Erzeugung, Huawei-Stiftpinsel. |
| Links & 3D-Palast | Bidirektionale Notizverweise, 3D-Gedächtnispalast, optionales Anki-Desktop-Add-on. |
| Design & Glas | Glas- und Flat-Material, 7 Themes, eigene Farben & Hintergrundbilder. |
| Sync & Backup | AnkiWeb, eigene Sync-Server, Huawei Cloud, experimenteller LAN-Sync. |
| Import & Export | .apkg / .colpkg, CSV / TSV / TXT, Textexport. |
| 12 Sprachen | Chinesisch (vereinf./trad.), Englisch (US/UK), IT, JA, VI, KO, RU, DE, FR. |

## JIDE-Assistent

Unterstützt beim Lernen, Lesen von Unterlagen und Erstellen von Karten in natürlicher Sprache. Änderungen erzeugen immer zuerst einen bestätigungspflichtigen Entwurf (standardmäßig ausgeblendet).

## Native UI, echter Anki-Core

Oberfläche in ArkTS / ArkUI, Anki Rust Core über C ABI und Node-API, Kartenvorlagen über Web-Komponenten.

## Themen & Leitfäden

- [Anki Core & FSRS](https://jidecards.com/guides/anki-core-vs-wrapper/)
- [Bidirektionale Links](https://jidecards.com/features/bi-directional-links/)
- [3D-Gedächtnispalast](https://jidecards.com/ecosystem/memory-palace/)
- [JIDE, TTS & Pinsel](https://jidecards.com/features/jide-ai-and-native/)
- [Anwendungsfälle](https://jidecards.com/use-cases/)
- [Downloads](https://jidecards.com/download/)

## Häufige Fragen

### Welche Geräte werden unterstützt?

HarmonyOS-NEXT-Smartphones, -Tablets und -PCs (ab API 21).

### Funktionieren bestehende Anki-Stapel?

Ja, per .apkg-Import oder AnkiWeb-Synchronisation.

### Kostenlos und Open Source?

Ja, unter AGPL-3.0-or-later auf GitHub, Gitee und GitCode.

## Aus dem Quellcode bauen

Das Rust-Backend nutzt Anki 26.05 (e64c6b1). Benötigt DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x und Rust 1.92.0. Details in README.md und docs/development/mac-build.md.

- [Vollständige Dokumentation (Chinesisch)](README.md) · [docs/README.md](docs/README.md) · [LICENSE](LICENSE)

## Quellcode & Lizenz

AGPL-3.0-or-later · Unabhängig entwickelt und gepflegt von 可塑性天赋 (wuweiyouzuoju).
