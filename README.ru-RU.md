<h1 align="center">JideCards · 记得闪卡</h1>

<p align="center"><strong>Помнить каждый день — JideCards.</strong><br>Простое приложение для карточек, совместимое с Anki. Доступно на HarmonyOS; скоро на iOS и Android.</p>

<p align="center">

[![CI](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml)
[![Source 26.12.20.15](https://img.shields.io/badge/source-26.12.20.15-6750a4.svg)](AppScope/app.json5)
[![HarmonyOS NEXT](https://img.shields.io/badge/platform-HarmonyOS%20NEXT-0a59f7.svg)](https://www.harmonyos.com/)
[![AppGallery](https://img.shields.io/badge/AppGallery-Download-0a59f7.svg)](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue.svg)](LICENSE)

</p>

<p align="center">
  <a href="https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare">AppGallery</a> ·
  <a href="https://jidecards.com/ru-RU/">Сайт</a> ·
  <a href="https://jidecards.com/download/">Загрузки</a> ·
  <a href="https://jidecards.com/guides/harmonyos-anki/">Руководство</a> ·
  <a href="docs/README.md">Документация</a> ·
  <a href="CHANGELOG.md">Изменения</a> ·
  <a href="https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/issues">Issues</a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.zh-HK.md">繁體中文（香港）</a> · <a href="README.zh-TW.md">繁體中文（台灣）</a> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.en-US.md">English (US)</a> · <a href="README.it-IT.md">Italiano</a> · <a href="README.ja-JP.md">日本語</a> · <a href="README.vi-VN.md">Tiếng Việt</a> · <a href="README.ko-KR.md">한국어</a> · <strong>Русский</strong> · <a href="README.de-DE.md">Deutsch</a> · <a href="README.fr-FR.md">Français</a></p>

<p align="center"><img src="hosting/assets/jidecards-26.12.17.22-desktop-01-jidecards.png" alt="JideCards" width="760"></p>

JideCards сочетает нативный интерфейс ArkTS/ArkUI с зафиксированным ядром Anki Rust для хранения, шаблонов, планирования и синхронизации. Поддерживает FSRS 6, двусторонние ссылки, собственное стекло, автоозвучивание Xiaoyi при перевороте, кисти Huawei, 3D-дворец памяти и синхронизацию AnkiWeb, Huawei Cloud и LAN.

**Текущая версия исходников: 26.12.20.15 (versionCode 3173)**

- **Обновление 26.12.20.15**: В озвучивании Xiaoyi добавлен режим автоматического чтения при перевороте или смене карточки.
- Версия для HarmonyOS уже доступна. iOS, iPadOS и Android ожидаются до 15 января 2027 года.

> JideCards — независимый проект с открытым исходным кодом, не связанный с Ankitects, AnkiWeb или AnkiDroid.

## Снимки экрана (26.12.17.22)

<table>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-01-jidecards.png" alt="Нативная HarmonyOS, полное ядро Anki" width="280"><br><sub><b>01</b> Нативная HarmonyOS, полное ядро Anki</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-02-fsrs6.png" alt="Алгоритм FSRS 6" width="280"><br><sub><b>02</b> Алгоритм FSRS 6</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-03-note-links.png" alt="Двусторонние ссылки" width="280"><br><sub><b>03</b> Двусторонние ссылки</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-04-glass.png" alt="Собственный стеклянный материал" width="280"><br><sub><b>04</b> Собственный стеклянный материал</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-05-xiaoyi-tts.png" alt="Озвучивание Xiaoyi и TTS" width="280"><br><sub><b>05</b> Озвучивание Xiaoyi и TTS</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-06-huawei-brushes.png" alt="Нативные кисти Huawei" width="280"><br><sub><b>06</b> Нативные кисти Huawei</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-07-memory-palace.png" alt="3D-дворец памяти" width="280"><br><sub><b>07</b> 3D-дворец памяти</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-08-sync.png" alt="Синхронизация и бэкап" width="280"><br><sub><b>08</b> Синхронизация и бэкап</sub></td>
  </tr>
</table>

## Начало работы

1. **Импортируйте или создайте колоду** — Перенесите существующие колоды .apkg вместе с медиафайлами или начните с нуля.
2. **Сначала вспомните, затем оцените** — Откройте ответ и оцените результат — FSRS рассчитает дату следующего повторения.
3. **Продолжайте на других устройствах** — Синхронизация через AnkiWeb, резервные копии Huawei Cloud или прямое LAN-подключение.

## Сценарии

- **Словарь** — Слова и примеры на лицевой стороне, перевод на обороте, ввод ответа и импорт APKG.
- **Понятия и формулы** — Разбивайте материал на чёткие вопросы или скрывайте области на схемах и картах.
- **Интервальное повторение** — Активное припоминание и точное расписание FSRS 6.

## Возможности

| Area | Details |
| --- | --- |
| Планирование | Anki 26.05 Core, FSRS 6 с оптимизацией, 4 или 2 кнопки оценки, отмена/повтор. |
| Форматы карточек | Вопрос/ответ, пропуски, ввод ответа, скрытие областей; MathJax, mhchem, MathML. |
| Голос и перо | Авточтение Xiaoyi, TTS, нативные кисти Huawei. |
| Ссылки и 3D-дворец | Двусторонние ссылки, 3D-дворец памяти, дополнение для Anki Desktop. |
| Темы и стекло | Стекло и плоский стиль, 7 тем, свои цвета и обои. |
| Синхронизация | AnkiWeb, свой сервер, Huawei Cloud, экспериментальный LAN-sync. |
| Импорт и экспорт | .apkg / .colpkg, CSV / TSV / TXT, экспорт текста. |
| 12 локалей | Китайский (упр./трад.), английский (US/UK), IT, JA, VI, KO, RU, DE, FR. |

## Встроенный помощник JIDE

Обсуждайте обучение, читайте документы и создавайте карточки естественным языком. Все изменения сохраняются только после подтверждения черновика (скрыт по умолчанию).

## Нативный UI, настоящее ядро Anki

Нативный UI на ArkTS / ArkUI, ядро Anki Rust через C ABI и Node-API, отображение карточек через Web-компоненты.

## Статьи и руководства

- [Ядро Anki и FSRS](https://jidecards.com/guides/anki-core-vs-wrapper/)
- [Двусторонние ссылки](https://jidecards.com/features/bi-directional-links/)
- [3D-дворец памяти](https://jidecards.com/ecosystem/memory-palace/)
- [JIDE, TTS и кисти](https://jidecards.com/features/jide-ai-and-native/)
- [Сценарии учёбы](https://jidecards.com/use-cases/)
- [Загрузки](https://jidecards.com/download/)

## Частые вопросы

### Какие устройства поддерживаются?

Смартфоны, планшеты и ПК на HarmonyOS NEXT (API 21 и выше).

### Можно ли перенести свои колоды Anki?

Да, через импорт .apkg или синхронизацию AnkiWeb.

### Это бесплатно и с открытым кодом?

Да, лицензия AGPL-3.0-or-later на GitHub, Gitee и GitCode.

## Сборка из исходников

Rust-бэкенд использует Anki 26.05 (e64c6b1). Требуются DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x и Rust 1.92.0. Подробности в README.md и docs/development/mac-build.md.

- [Полная документация (китайский)](README.md) · [docs/README.md](docs/README.md) · [LICENSE](LICENSE)

## Исходный код и лицензия

AGPL-3.0-or-later · Разрабатывается и поддерживается независимо: 可塑性天赋 (wuweiyouzuoju).
