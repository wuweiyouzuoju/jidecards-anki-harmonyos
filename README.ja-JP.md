<h1 align="center">JideCards · 记得闪卡</h1>

<p align="center"><strong>毎日覚えて、JideCards。</strong><br>Anki 互換のシンプルな単語帳アプリ。HarmonyOS 版公開中、iOS・Android 版も順次対応予定。</p>

<p align="center">

[![CI](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml)
[![Source 26.12.20.15](https://img.shields.io/badge/source-26.12.20.15-6750a4.svg)](AppScope/app.json5)
[![HarmonyOS NEXT](https://img.shields.io/badge/platform-HarmonyOS%20NEXT-0a59f7.svg)](https://www.harmonyos.com/)
[![AppGallery](https://img.shields.io/badge/AppGallery-Download-0a59f7.svg)](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue.svg)](LICENSE)

</p>

<p align="center">
  <a href="https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare">AppGallery</a> ·
  <a href="https://jidecards.com/ja-JP/">公式サイト</a> ·
  <a href="https://jidecards.com/download/">ダウンロード</a> ·
  <a href="https://jidecards.com/guides/harmonyos-anki/">ガイド</a> ·
  <a href="docs/README.md">ドキュメント</a> ·
  <a href="CHANGELOG.md">更新履歴</a> ·
  <a href="https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/issues">Issues</a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.zh-HK.md">繁體中文（香港）</a> · <a href="README.zh-TW.md">繁體中文（台灣）</a> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.en-US.md">English (US)</a> · <a href="README.it-IT.md">Italiano</a> · <strong>日本語</strong> · <a href="README.vi-VN.md">Tiếng Việt</a> · <a href="README.ko-KR.md">한국어</a> · <a href="README.ru-RU.md">Русский</a> · <a href="README.de-DE.md">Deutsch</a> · <a href="README.fr-FR.md">Français</a></p>

<p align="center"><img src="hosting/assets/jidecards-26.12.17.22-desktop-01-jidecards.png" alt="JideCards" width="760"></p>

JideCards はネイティブ ArkTS/ArkUI で UI を構築し、保存・テンプレート描画・スケジューリング・同期には固定バージョンの Anki Rust Core を採用しています。FSRS 6、双方向リンク、独自ガラスマテリアル、小芸読み上げ（めくり時自動読み上げ）、Huawei ネイティブブラシ、3D 記憶の宮殿、AnkiWeb / Huawei Cloud / LAN 直接同期に対応。

**現在のソースバージョン: 26.12.20.15 (versionCode 3173)**

- **26.12.20.15 更新内容**: 小芸読み上げに「めくり時自動読み上げ」を追加しました。カードをめくる・切り替えるたびに現在の面を自動で読み上げます。
- HarmonyOS 版は提供中。iOS・iPadOS・Android 版は 2027 年 1 月 15 日までにリリース予定です。

> JideCards は独立したオープンソースプロジェクトであり、Ankitects・AnkiWeb・AnkiDroid とは無関係です。

## 画面（26.12.17.22）

<table>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-01-jidecards.png" alt="HarmonyOS ネイティブ・完全な Anki コア" width="280"><br><sub><b>01</b> HarmonyOS ネイティブ・完全な Anki コア</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-02-fsrs6.png" alt="FSRS 6 記憶アルゴリズム" width="280"><br><sub><b>02</b> FSRS 6 記憶アルゴリズム</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-03-note-links.png" alt="双方向リンク" width="280"><br><sub><b>03</b> 双方向リンク</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-04-glass.png" alt="独自ガラスマテリアル" width="280"><br><sub><b>04</b> 独自ガラスマテリアル</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-05-xiaoyi-tts.png" alt="小芸読み上げ＆TTS 音声生成" width="280"><br><sub><b>05</b> 小芸読み上げ＆TTS 音声生成</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-06-huawei-brushes.png" alt="Huawei ネイティブブラシ" width="280"><br><sub><b>06</b> Huawei ネイティブブラシ</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-07-memory-palace.png" alt="記憶の宮殿（3D）" width="280"><br><sub><b>07</b> 記憶の宮殿（3D）</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-08-sync.png" alt="同期とバックアップ" width="280"><br><sub><b>08</b> 同期とバックアップ</sub></td>
  </tr>
</table>

## はじめ方

1. **デッキをインポートまたは作成** — 既存の Anki デッキ（.apkg）を単語・例文・メディアごと読み込み、または新規作成できます。
2. **思い出してから評価** — 答えを確認して記憶度を選ぶと、FSRS が次回復習の間隔を自動調整します。
3. **複数端末で学習を継続** — AnkiWeb 同期、Huawei Cloud バックアップ、端末間直接同期で進捗を共有できます。

## 用途

- **単語学習** — 表面に単語と例文、裏面に意味。タイピング練習や APKG インポートに対応。
- **知識・公式の暗記** — 概念や公式を 1 問 1 答カードに分割。図解や地図は画像オクルージョンで隠して記憶。
- **間隔反復** — 答えを見る前に能動的に思い出し、FSRS 6 で最適なタイミングに復習。

## 主な仕様

| Area | Details |
| --- | --- |
| スケジューリング | Anki 26.05 Core、FSRS 6 最適化、4 段階／2 ボタン評価、元に戻す／やり直し、一時保留。 |
| カード形式 | Q&A、穴埋め、入力回答、画像オクルージョン；画像・音声・MathJax・mhchem・MathML。 |
| 音声・手書き | 小芸自動読み上げ、TTS 音声生成、Huawei ネイティブブラシ手書き。 |
| リンク・3D 宮殿 | 双方向ノート参照、3D 記憶の宮殿、Anki デスクトップ向けアドオン。 |
| テーマ・ガラス | 独自ガラス／フラット材質、7 テーマ、カスタムカラー・壁紙。 |
| 同期・バックアップ | AnkiWeb、独自同期サーバー、Huawei Cloud、LAN 直接同期（実験）。 |
| 入出力 | .apkg / .colpkg、CSV / TSV / TXT、テキストエクスポート。 |
| 12 ロケール | 簡体・繁体中文（HK/TW）、英語（US/UK）、IT、JA、VI、KO、RU、DE、FR。 |

## JIDE アプリ内アシスタント

自然言語で学習相談、機能案内、資料読解、カード作成が行えます。書き込みは必ず編集可能なドラフトを表示し、確認後に実行されます（既定で非表示）。

## ネイティブ UI × 本物の Anki コア

UI は ArkTS / ArkUI、コアは C ABI + Node-API 経由で Anki Rust Core を利用し、カード面は Web コンポーネントで忠実に描画します。

## 特集・ガイド

- [Anki コアと FSRS](https://jidecards.com/guides/anki-core-vs-wrapper/)
- [双方向リンク](https://jidecards.com/features/bi-directional-links/)
- [3D 記憶の宮殿](https://jidecards.com/ecosystem/memory-palace/)
- [JIDE・読み上げ・手書き](https://jidecards.com/features/jide-ai-and-native/)
- [活用シーン](https://jidecards.com/use-cases/)
- [ダウンロード](https://jidecards.com/download/)

## よくある質問

### 対応デバイスは？

HarmonyOS NEXT のスマホ・タブレット・PC（API 21 以上）に対応しています。

### 既存の Anki デッキは使えますか？

はい。.apkg のインポートや AnkiWeb 同期でそのまま利用できます。

### 無料・オープンソースですか？

はい。AGPL-3.0-or-later の下で無料公開されており、GitHub・Gitee・GitCode で利用可能です。

## ソースからのビルド

Rust バックエンドは Anki 26.05（e64c6b1）に固定されています。DevEco Studio 26.0.0.851、HarmonyOS SDK 26.0.0.105、Node.js 24.x、Rust 1.92.0 が必要です。詳細は README.md および docs/development/mac-build.md を参照してください。

- [詳細ドキュメント（中国語）](README.md) · [docs/README.md](docs/README.md) · [LICENSE](LICENSE)

## ソースコードとライセンス

AGPL-3.0-or-later · 可塑性天赋（wuweiyouzuoju）による個人開発・保守プロジェクトです。
