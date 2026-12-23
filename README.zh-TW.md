<h1 align="center">記得閃卡 · jidecards</h1>

<p align="center"><strong>每天記得，記得閃卡</strong><br>簡單好用的閃卡軟體，相容 Anki 牌組；現已支援鴻蒙，iOS 與 Android 版即將推出。</p>

<p align="center">

[![CI](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml)
[![Source 26.12.20.15](https://img.shields.io/badge/source-26.12.20.15-6750a4.svg)](AppScope/app.json5)
[![HarmonyOS NEXT](https://img.shields.io/badge/platform-HarmonyOS%20NEXT-0a59f7.svg)](https://www.harmonyos.com/)
[![AppGallery](https://img.shields.io/badge/AppGallery-Download-0a59f7.svg)](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue.svg)](LICENSE)

</p>

<p align="center">
  <a href="https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare">華為應用市場下載</a> ·
  <a href="https://jidecards.com/zh-TW/">官網</a> ·
  <a href="https://jidecards.com/download/">各平台下載</a> ·
  <a href="https://jidecards.com/guides/harmonyos-anki/">使用指南</a> ·
  <a href="docs/README.md">開發文件</a> ·
  <a href="CHANGELOG.md">更新紀錄</a> ·
  <a href="https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/issues">問題回報</a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.zh-HK.md">繁體中文（香港）</a> · <strong>繁體中文（台灣）</strong> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.en-US.md">English (US)</a> · <a href="README.it-IT.md">Italiano</a> · <a href="README.ja-JP.md">日本語</a> · <a href="README.vi-VN.md">Tiếng Việt</a> · <a href="README.ko-KR.md">한국어</a> · <a href="README.ru-RU.md">Русский</a> · <a href="README.de-DE.md">Deutsch</a> · <a href="README.fr-FR.md">Français</a></p>

<p align="center"><img src="hosting/assets/jidecards-26.12.17.22-desktop-01-jidecards.png" alt="JideCards" width="760"></p>

記得閃卡以原生 ArkTS/ArkUI 建構介面，集合、模板算繪、排程與同步複用鎖定版本的 Anki Rust Core。支援 FSRS 6 記憶演算法、雙向連結與立體關聯、自研玻璃材質、小藝朗讀與翻頁自動朗讀、華為原生筆刷、記得記憶宮殿，以及 AnkiWeb、華為雲空間與裝置直連同步。

**目前原始碼版本: 26.12.20.15 (versionCode 3173)**

- **26.12.20.15 更新**: 小藝朗讀新增「翻頁自動朗讀」，開啟後每次翻面或切換卡片都會自動朗讀目前頁面內容。
- HarmonyOS 版現已可用；iOS、iPadOS 與 Android 版預計於 2027 年 1 月 15 日前推出。

> 記得閃卡是獨立開源專案，與 Ankitects、AnkiWeb 或 AnkiDroid 無關，亦未獲其認可。

## 介面（26.12.17.22）

<table>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-01-jidecards.png" alt="鴻蒙原生，完整 Anki 核心" width="280"><br><sub><b>01</b> 鴻蒙原生，完整 Anki 核心</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-02-fsrs6.png" alt="FSRS 6 記憶演算法" width="280"><br><sub><b>02</b> FSRS 6 記憶演算法</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-03-note-links.png" alt="雙向連結與立體關聯" width="280"><br><sub><b>03</b> 雙向連結與立體關聯</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-04-glass.png" alt="自研玻璃材質" width="280"><br><sub><b>04</b> 自研玻璃材質</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-05-xiaoyi-tts.png" alt="小藝朗讀與 TTS 語音生成" width="280"><br><sub><b>05</b> 小藝朗讀與 TTS 語音生成</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-06-huawei-brushes.png" alt="華為原生筆刷" width="280"><br><sub><b>06</b> 華為原生筆刷</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-07-memory-palace.png" alt="記得記憶宮殿" width="280"><br><sub><b>07</b> 記得記憶宮殿</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-08-sync.png" alt="同步與備份" width="280"><br><sub><b>08</b> 同步與備份</sub></td>
  </tr>
</table>

## 上手

1. **匯入或新建牌組** — 已有 Anki 牌組就匯入 APKG，詞彙、例句與備考卡片原樣帶到鴻蒙，也可以從空白牌組開始自己製卡。
2. **先回想，再翻面評分** — 翻面後依實際回憶情況選一檔評分，FSRS 據此安排下一次複習，記得牢的卡會隔得更久。
3. **換裝置接著學** — 用同一個 AnkiWeb 帳號同步卡片、媒體與學習紀錄，在另一台裝置上接續同一份進度。

## 常見場景

- **背單字** — 把單字和例句放在正面，釋義放在背面；支援輸入答案拼寫與匯入既有 APKG 詞彙牌組。
- **記憶知識點** — 把概念、公式或考點拆成獨立問答卡；解剖圖、地圖等圖片支援遮罩記憶。
- **間隔複習** — 翻面前先試著回答，再依回憶情況評分，由 FSRS 6 自動安排下次複習。

## 能力

| Area | Details |
| --- | --- |
| 複習與排程 | Anki 26.05 Core 排程、FSRS 6 與參數最佳化、四檔或雙按鈕評分、復原重做、埋藏與暫停。 |
| 卡片呈現 | 問答、克漏字填空、拼寫輸入、圖片遮罩；支援圖片、音訊、MathJax、mhchem 與 MathML。 |
| 朗讀與手寫 | 小藝朗讀與翻頁自動朗讀、製卡 TTS 語音生成、華為原生筆刷卡面書寫。 |
| 關聯與生態 | 筆記雙向連結與引用預覽、記得記憶宮殿三維關聯、Anki 電腦端配套外掛。 |
| 視覺與材質 | 自研玻璃材質與扁平材質、獨立模組/按鈕/彈窗透明度、七套主題、自訂色與桌布。 |
| 同步與備份 | AnkiWeb 與自訂伺服器、華為雲空間整庫備份、裝置直連（實驗）、自動歷史備份。 |
| 匯入與匯出 | 支援 .apkg / .colpkg、CSV / TSV / TXT、系統檔案開啟入口與文字匯出。 |
| 語言與地區 | 支援 12 種語言與地區，日期與數字依所選地區顯示。 |

## JIDE 應用內助手

透過自然語言討論學習、了解軟體功能、閱讀資料與管理卡片。所有卡庫修改會先產生可編輯草稿，確認後才寫入。入口預設隱藏，可在實驗版或權益開放後使用。

## 鴻蒙原生介面，Anki 核心

導覽、牌組列表、設定與統計介面使用原生 ArkTS / ArkUI 建構；Anki Rust 核心透過 C ABI 與 Node-API 接入；卡片模板使用 Web 元件呈現，完整保留 Anki 卡片表達能力。

## 專題與指南

- [Anki 核心與 FSRS](https://jidecards.com/guides/anki-core-vs-wrapper/)
- [雙向連結與立體關聯](https://jidecards.com/features/bi-directional-links/)
- [記得記憶宮殿（3D 場景）](https://jidecards.com/ecosystem/memory-palace/)
- [JIDE、朗讀與手寫](https://jidecards.com/features/jide-ai-and-native/)
- [備考方法與使用場景](https://jidecards.com/use-cases/)
- [各平台下載](https://jidecards.com/download/)

## 常見問題

### 支援哪些裝置？

記得閃卡面向 HarmonyOS NEXT，支援鴻蒙手機、平板與電腦（最低相容 API 21）。

### 可以繼續使用既有的 Anki 牌組嗎？

可以。匯入 .apkg 檔案即可使用；如需接續原複習進度，可使用同一個 AnkiWeb 帳號同步。

### 免費嗎？原始碼在哪裡？

應用免費下載，採用 AGPL-3.0-or-later 授權條款。GitHub、Gitee 與 GitCode 皆提供專案倉庫。

## 從原始碼建構

Rust 後端鎖定 Anki 26.05（提交 e64c6b1），開發環境需 DevEco Studio 26.0.0.851、HarmonyOS SDK 26.0.0.105、Node.js 24.x 與 Rust 1.92.0。完整步驟請參閱中文 README 或 docs/development/mac-build.md。

- [完整中文文件與開發說明](README.md) · [docs/README.md](docs/README.md) · [LICENSE](LICENSE)

## 原始碼與授權條款

AGPL-3.0-or-later · 記得閃卡由可塑性天賦（wuweiyouzuoju）獨立開發與維護。
