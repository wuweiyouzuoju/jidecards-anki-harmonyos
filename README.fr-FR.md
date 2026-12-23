<h1 align="center">JideCards · 记得闪卡</h1>

<p align="center"><strong>Se souvenir chaque jour — JideCards.</strong><br>Application de cartes mémoire simple, compatible avec Anki. Disponible sur HarmonyOS ; iOS et Android bientôt.</p>

<p align="center">

[![CI](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml)
[![Source 26.12.20.15](https://img.shields.io/badge/source-26.12.20.15-6750a4.svg)](AppScope/app.json5)
[![HarmonyOS NEXT](https://img.shields.io/badge/platform-HarmonyOS%20NEXT-0a59f7.svg)](https://www.harmonyos.com/)
[![AppGallery](https://img.shields.io/badge/AppGallery-Download-0a59f7.svg)](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue.svg)](LICENSE)

</p>

<p align="center">
  <a href="https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare">AppGallery</a> ·
  <a href="https://jidecards.com/fr-FR/">Site web</a> ·
  <a href="https://jidecards.com/download/">Téléchargements</a> ·
  <a href="https://jidecards.com/guides/harmonyos-anki/">Guide</a> ·
  <a href="docs/README.md">Docs</a> ·
  <a href="CHANGELOG.md">Notes de version</a> ·
  <a href="https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/issues">Issues</a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.zh-HK.md">繁體中文（香港）</a> · <a href="README.zh-TW.md">繁體中文（台灣）</a> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.en-US.md">English (US)</a> · <a href="README.it-IT.md">Italiano</a> · <a href="README.ja-JP.md">日本語</a> · <a href="README.vi-VN.md">Tiếng Việt</a> · <a href="README.ko-KR.md">한국어</a> · <a href="README.ru-RU.md">Русский</a> · <a href="README.de-DE.md">Deutsch</a> · <strong>Français</strong></p>

<p align="center"><img src="hosting/assets/jidecards-26.12.17.22-desktop-01-jidecards.png" alt="JideCards" width="760"></p>

JideCards associe une interface native ArkTS/ArkUI au cœur Rust d’Anki (stockage, modèles, planification et synchronisation). Elle intègre FSRS 6, les liens bidirectionnels, un matériau verre sur mesure, la lecture Xiaoyi automatique au retournement, les pinceaux natifs Huawei, le Palais de la mémoire 3D et la synchronisation AnkiWeb, Huawei Cloud ou LAN.

**Version actuelle du code source: 26.12.20.15 (versionCode 3173)**

- **Mise à jour 26.12.20.15**: La lecture Xiaoyi ajoute « Lecture automatique au retournement » pour lire la face affichée à chaque changement.
- Disponible sur HarmonyOS. Les versions iOS, iPadOS et Android sont prévues avant le 15 janvier 2027.

> JideCards est un projet open source indépendant, non affilié à Ankitects, AnkiWeb ou AnkiDroid.

## Captures (26.12.17.22)

<table>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-01-jidecards.png" alt="HarmonyOS natif, cœur Anki complet" width="280"><br><sub><b>01</b> HarmonyOS natif, cœur Anki complet</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-02-fsrs6.png" alt="Algorithme FSRS 6" width="280"><br><sub><b>02</b> Algorithme FSRS 6</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-03-note-links.png" alt="Liens bidirectionnels" width="280"><br><sub><b>03</b> Liens bidirectionnels</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-04-glass.png" alt="Matériau verre sur mesure" width="280"><br><sub><b>04</b> Matériau verre sur mesure</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-05-xiaoyi-tts.png" alt="Lecture Xiaoyi & TTS" width="280"><br><sub><b>05</b> Lecture Xiaoyi & TTS</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-06-huawei-brushes.png" alt="Pinceaux natifs Huawei" width="280"><br><sub><b>06</b> Pinceaux natifs Huawei</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-07-memory-palace.png" alt="Palais de la mémoire 3D" width="280"><br><sub><b>07</b> Palais de la mémoire 3D</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-08-sync.png" alt="Synchronisation et sauvegarde" width="280"><br><sub><b>08</b> Synchronisation et sauvegarde</sub></td>
  </tr>
</table>

## Prise en main

1. **Importer ou créer des paquets** — Importez vos paquets Anki (.apkg) avec médias ou créez vos propres cartes.
2. **Rappeler d’abord, évaluer ensuite** — Affichez la réponse et notez votre rappel : FSRS ajuste la prochaine révision.
3. **Poursuivre sur plusieurs appareils** — Synchronisez via AnkiWeb, sauvegarde Huawei Cloud ou liaison LAN directe.

## Usages

- **Vocabulaire** — Mots et exemples au recto, définition au verso, saisie de réponse et import APKG.
- **Connaissances & formules** — Découpez concepts et formules en cartes précises, ou masquez des zones sur vos schémas.
- **Répétition espacée** — Rappel actif avant retournement et planification FSRS 6 adaptée à votre mémoire.

## Fonctionnalités

| Area | Details |
| --- | --- |
| Planification | Anki 26.05 Core, FSRS 6 optimisable, évaluation à 4 ou 2 boutons, annuler/rétablir. |
| Formats de cartes | Basique, texte à trous, saisie, occlusion d’image ; médias, MathJax, mhchem, MathML. |
| Voix & écriture | Lecture auto Xiaoyi, TTS, pinceaux natifs Huawei. |
| Liens & palais 3D | Références bidirectionnelles, Palais 3D, extension Anki desktop optionnelle. |
| Thèmes & verre | Verre et plat, 7 thèmes, couleurs et fonds personnalisés. |
| Sync & sauvegarde | AnkiWeb, serveur personnalisé, Huawei Cloud, LAN expérimental. |
| Import & export | .apkg / .colpkg, CSV / TSV / TXT, export texte. |
| 12 langues | Chinois (simp./trad.), anglais (US/UK), IT, JA, VI, KO, RU, DE, FR. |

## Assistant JIDE intégré

Discutez de vos révisions, consultez des documents et créez des cartes en langage naturel. Chaque modification passe par un brouillon à confirmer (masqué par défaut).

## UI HarmonyOS native, vrai cœur Anki

Interface ArkTS / ArkUI native, Anki Rust Core relié via C ABI et Node-API, rendu des cartes par composants Web.

## Dossiers et guides

- [Cœur Anki & FSRS](https://jidecards.com/guides/anki-core-vs-wrapper/)
- [Liens bidirectionnels](https://jidecards.com/features/bi-directional-links/)
- [Palais de la mémoire 3D](https://jidecards.com/ecosystem/memory-palace/)
- [JIDE, TTS & pinceaux](https://jidecards.com/features/jide-ai-and-native/)
- [Cas d’usage](https://jidecards.com/use-cases/)
- [Téléchargements](https://jidecards.com/download/)

## Questions fréquentes

### Quels appareils sont pris en charge ?

Téléphones, tablettes et PC HarmonyOS NEXT (API 21 minimum).

### Puis-je réutiliser mes paquets Anki ?

Oui, par import .apkg ou synchronisation AnkiWeb.

### Est-ce gratuit et open source ?

Oui, sous licence AGPL-3.0-or-later sur GitHub, Gitee et GitCode.

## Compiler depuis les sources

Le backend Rust utilise Anki 26.05 (e64c6b1). Requiert DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x et Rust 1.92.0. Voir README.md et docs/development/mac-build.md.

- [Documentation complète (chinois)](README.md) · [docs/README.md](docs/README.md) · [LICENSE](LICENSE)

## Code source et licence

AGPL-3.0-or-later · Développé et maintenu de manière indépendante par 可塑性天赋 (wuweiyouzuoju).
