<h1 align="center">JideCards · 记得闪卡</h1>

<p align="center"><strong>Ricorda ogni giorno — JideCards.</strong><br>App di flashcard semplice, compatibile con Anki. Disponibile su HarmonyOS; iOS e Android in arrivo.</p>

<p align="center">

[![CI](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml)
[![Source 26.12.20.15](https://img.shields.io/badge/source-26.12.20.15-6750a4.svg)](AppScope/app.json5)
[![HarmonyOS NEXT](https://img.shields.io/badge/platform-HarmonyOS%20NEXT-0a59f7.svg)](https://www.harmonyos.com/)
[![AppGallery](https://img.shields.io/badge/AppGallery-Download-0a59f7.svg)](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue.svg)](LICENSE)

</p>

<p align="center">
  <a href="https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare">AppGallery</a> ·
  <a href="https://jidecards.com/it-IT/">Sito web</a> ·
  <a href="https://jidecards.com/download/">Download</a> ·
  <a href="https://jidecards.com/guides/harmonyos-anki/">Guida</a> ·
  <a href="docs/README.md">Docs</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/issues">Issues</a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.zh-HK.md">繁體中文（香港）</a> · <a href="README.zh-TW.md">繁體中文（台灣）</a> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.en-US.md">English (US)</a> · <strong>Italiano</strong> · <a href="README.ja-JP.md">日本語</a> · <a href="README.vi-VN.md">Tiếng Việt</a> · <a href="README.ko-KR.md">한국어</a> · <a href="README.ru-RU.md">Русский</a> · <a href="README.de-DE.md">Deutsch</a> · <a href="README.fr-FR.md">Français</a></p>

<p align="center"><img src="hosting/assets/jidecards-26.12.17.22-desktop-01-jidecards.png" alt="JideCards" width="760"></p>

JideCards unisce un’interfaccia nativa ArkTS/ArkUI al core Rust di Anki per archiviazione, template, pianificazione e sincronizzazione. Include FSRS 6, collegamenti bidirezionali, materiale vetro personalizzato, lettura Xiaoyi automatica al giro della carta, pennelli nativi Huawei, Palazzo della memoria 3D e sync AnkiWeb, Huawei Cloud o LAN.

**Versione sorgente attuale: 26.12.20.15 (versionCode 3173)**

- **Aggiornamento 26.12.20.15**: La lettura Xiaoyi introduce la lettura automatica al cambio o al giro della carta.
- HarmonyOS è già disponibile. Le versioni iOS, iPadOS e Android sono previste entro il 15 gennaio 2027.

> JideCards è un progetto open source indipendente, non affiliato ad Ankitects, AnkiWeb o AnkiDroid.

## Schermate (26.12.17.22)

<table>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-01-jidecards.png" alt="HarmonyOS nativo, core Anki completo" width="280"><br><sub><b>01</b> HarmonyOS nativo, core Anki completo</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-02-fsrs6.png" alt="Algoritmo FSRS 6" width="280"><br><sub><b>02</b> Algoritmo FSRS 6</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-03-note-links.png" alt="Collegamenti bidirezionali" width="280"><br><sub><b>03</b> Collegamenti bidirezionali</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-04-glass.png" alt="Materiale vetro personalizzato" width="280"><br><sub><b>04</b> Materiale vetro personalizzato</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-05-xiaoyi-tts.png" alt="Lettura Xiaoyi & TTS" width="280"><br><sub><b>05</b> Lettura Xiaoyi & TTS</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-06-huawei-brushes.png" alt="Pennelli nativi Huawei" width="280"><br><sub><b>06</b> Pennelli nativi Huawei</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-07-memory-palace.png" alt="Palazzo della memoria 3D" width="280"><br><sub><b>07</b> Palazzo della memoria 3D</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-08-sync.png" alt="Sincronizzazione e backup" width="280"><br><sub><b>08</b> Sincronizzazione e backup</sub></td>
  </tr>
</table>

## Primi passi

1. **Importa o crea mazzi** — Importa file .apkg esistenti con media inclusi oppure crea nuovi mazzi.
2. **Ricorda prima, valuta poi** — Gira la carta e assegna una valutazione: FSRS pianifica la prossima ripetizione.
3. **Studia su più dispositivi** — Sincronizza tramite AnkiWeb, backup Huawei Cloud o collegamento LAN diretto.

## Utilizzi

- **Vocabolario** — Parole ed esempi sul fronte, significato sul retro, con esercizi di digitazione e import APKG.
- **Concetti e formule** — Suddividi formule e definizioni in carte chiare o copri aree su immagini e mappe.
- **Ripetizione dilazionata** — Richiamo attivo prima di girare la carta e intervalli FSRS 6 ottimizzati.

## Funzioni

| Area | Details |
| --- | --- |
| Pianificazione | Anki 26.05 Core, FSRS 6, valutazione a 4 o 2 pulsanti, annulla/ripeti. |
| Formati | Base, cloze, digitazione, occlusione immagine; media, MathJax, mhchem, MathML. |
| Voce e scrittura | Lettura auto Xiaoyi, TTS, pennelli nativi Huawei. |
| Link e palazzo 3D | Riferimenti bidirezionali, Palazzo 3D, estensione Anki desktop opzionale. |
| Temi e vetro | Vetro e piatto, 7 temi, colori e sfondi personalizzati. |
| Sync e backup | AnkiWeb, server personalizzato, Huawei Cloud, LAN sperimentale. |
| Importazione | .apkg / .colpkg, CSV / TSV / TXT, esportazione testo. |
| 12 lingue | Cinese (semp./trad.), inglese (US/UK), IT, JA, VI, KO, RU, DE, FR. |

## Assistente JIDE integrato

Discuti i progressi, leggi documenti e gestisci le carte in linguaggio naturale. Ogni modifica genera una bozza da confermare (nascosta per impostazione predefinita).

## UI nativa HarmonyOS, vero core Anki

UI nativa ArkTS / ArkUI, core Rust di Anki tramite C ABI e Node-API, rendering carte con componenti Web.

## Approfondimenti e guide

- [Core Anki & FSRS](https://jidecards.com/guides/anki-core-vs-wrapper/)
- [Collegamenti bidirezionali](https://jidecards.com/features/bi-directional-links/)
- [Palazzo della memoria 3D](https://jidecards.com/ecosystem/memory-palace/)
- [JIDE, TTS & pennelli](https://jidecards.com/features/jide-ai-and-native/)
- [Casi d’uso](https://jidecards.com/use-cases/)
- [Download](https://jidecards.com/download/)

## Domande frequenti

### Quali dispositivi sono supportati?

Smartphone, tablet e PC HarmonyOS NEXT (API 21 minima).

### Posso usare i miei mazzi Anki?

Sì, importando .apkg o sincronizzando con AnkiWeb.

### È gratuito e open source?

Sì, licenza AGPL-3.0-or-later su GitHub, Gitee e GitCode.

## Compilare dal sorgente

Il backend Rust utilizza Anki 26.05 (e64c6b1). Richiede DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x e Rust 1.92.0. Consulta README.md e docs/development/mac-build.md.

- [Documentazione completa (cinese)](README.md) · [docs/README.md](docs/README.md) · [LICENSE](LICENSE)

## Codice sorgente e licenza

AGPL-3.0-or-later · Sviluppato e mantenuto in modo indipendente da 可塑性天赋 (wuweiyouzuoju).
