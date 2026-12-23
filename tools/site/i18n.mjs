// SPDX-License-Identifier: AGPL-3.0-or-later
/** Single source of truth for the 12 supported locales, aligned with entry/src/main/ets/model/AppLocales.ts. */
export const SITE_LOCALES = [
  { code: 'zh-Hans', htmlLang: 'zh-Hans', nativeName: '简体中文', prefix: '', readmeFile: 'README.md' },
  { code: 'zh-HK', htmlLang: 'zh-Hant-HK', nativeName: '繁體中文（香港）', prefix: '/zh-HK', readmeFile: 'README.zh-HK.md' },
  { code: 'zh-TW', htmlLang: 'zh-Hant-TW', nativeName: '繁體中文（台灣）', prefix: '/zh-TW', readmeFile: 'README.zh-TW.md' },
  { code: 'en-GB', htmlLang: 'en-GB', nativeName: 'English (UK)', prefix: '/en-GB', readmeFile: 'README.en-GB.md' },
  { code: 'en-US', htmlLang: 'en-US', nativeName: 'English (US)', prefix: '/en-US', readmeFile: 'README.en-US.md' },
  { code: 'it-IT', htmlLang: 'it-IT', nativeName: 'Italiano', prefix: '/it-IT', readmeFile: 'README.it-IT.md' },
  { code: 'ja-JP', htmlLang: 'ja-JP', nativeName: '日本語', prefix: '/ja-JP', readmeFile: 'README.ja-JP.md' },
  { code: 'vi-VN', htmlLang: 'vi-VN', nativeName: 'Tiếng Việt', prefix: '/vi-VN', readmeFile: 'README.vi-VN.md' },
  { code: 'ko-KR', htmlLang: 'ko-KR', nativeName: '한국어', prefix: '/ko-KR', readmeFile: 'README.ko-KR.md' },
  { code: 'ru-RU', htmlLang: 'ru-RU', nativeName: 'Русский', prefix: '/ru-RU', readmeFile: 'README.ru-RU.md' },
  { code: 'de-DE', htmlLang: 'de-DE', nativeName: 'Deutsch', prefix: '/de-DE', readmeFile: 'README.de-DE.md' },
  { code: 'fr-FR', htmlLang: 'fr-FR', nativeName: 'Français', prefix: '/fr-FR', readmeFile: 'README.fr-FR.md' }
];

export const SITE_LOCALE_CODES = new Set(SITE_LOCALES.map(item => item.code));
export const NON_DEFAULT_LOCALES = SITE_LOCALES.filter(item => item.code !== 'zh-Hans');

export function resolveSiteLocale(language = '') {
  const tag = String(language).replace(/_/g, '-').trim().toLowerCase();
  if (!tag) return 'zh-Hans';
  if (tag === 'en-gb' || tag.startsWith('en-gb-')) return 'en-GB';
  if (tag === 'en' || tag.startsWith('en-')) return 'en-US';
  if (tag === 'it' || tag.startsWith('it-')) return 'it-IT';
  if (tag === 'ja' || tag.startsWith('ja-')) return 'ja-JP';
  if (tag === 'vi' || tag.startsWith('vi-')) return 'vi-VN';
  if (tag === 'ko' || tag.startsWith('ko-')) return 'ko-KR';
  if (tag === 'ru' || tag.startsWith('ru-')) return 'ru-RU';
  if (tag === 'de' || tag.startsWith('de-')) return 'de-DE';
  if (tag === 'fr' || tag.startsWith('fr-')) return 'fr-FR';
  if (tag.startsWith('zh') && (tag.includes('-hk') || tag.includes('-mo'))) return 'zh-HK';
  if (tag.startsWith('zh') && (tag.includes('-tw') || tag.includes('-hant'))) return 'zh-TW';
  if (tag.startsWith('zh')) return 'zh-Hans';
  return '';
}

export function matchAcceptLanguage(header = '') {
  if (!header) return 'zh-Hans';
  const candidates = header
    .split(',')
    .map(part => {
      const [rawTag, ...params] = part.trim().split(';');
      const qParam = params.find(p => p.trim().toLowerCase().startsWith('q='));
      const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
      return { tag: rawTag.trim(), q: Number.isFinite(q) ? q : 0 };
    })
    .filter(item => item.tag && item.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const candidate of candidates) {
    if (candidate.tag === '*') return 'zh-Hans';
    const matched = resolveSiteLocale(candidate.tag);
    if (matched) return matched;
  }
  return 'zh-Hans';
}

export const SITE_TRANSLATIONS = {
  'zh-HK': {
    brand: '記得閃卡 · jidecards',
    tagline: '每天記得，記得閃卡',
    subtitle: '簡單好用的閃卡軟件，兼容 Anki 牌組；現已支援鴻蒙，iOS 與 Android 版即將推出。',
    intro: '記得閃卡用原生 ArkTS/ArkUI 構建介面，集合、模板渲染、調度和同步複用鎖定版本的 Anki Rust Core。支援 FSRS 6 記憶演算法、雙向連結與立體關聯、自研玻璃材質、小藝朗讀與翻頁自動朗讀、華為原生筆刷、記得記憶宮殿，以及 AnkiWeb、華為雲空間與裝置直連同步。',
    downloadCta: '華為應用市場免費下載',
    sourceLabel: '目前源碼版本',
    crossPlatform: 'HarmonyOS 版現已可用；iOS、iPadOS 和 Android 版預計於 2027 年 1 月 15 日前推出。',
    disclaimer: '記得閃卡是獨立開源項目，與 Ankitects、AnkiWeb 或 AnkiDroid 無關，也未獲得其認可。',
    sections: {
      steps: '上手',
      scenarios: '常見場景',
      screenshots: '介面（26.12.17.22）',
      features: '能力',
      jide: 'JIDE 應用內助手',
      architecture: '鴻蒙原生介面，Anki 內核',
      topics: '專題與指南',
      faq: '常見問題',
      source: '源碼與許可證',
      language: '語言'
    },
    steps: [
      ['匯入或新建牌組', '已有 Anki 牌組就匯入 APKG，詞彙、例句和備考卡片原樣帶到鴻蒙，也可以從空白牌組開始自己製卡。'],
      ['先回想，再翻面評分', '翻面後按實際回憶情況選一檔評分，FSRS 據此安排下一次複習，記得牢的卡會隔得更久。'],
      ['換裝置繼續學', '用同一個 AnkiWeb 帳號同步卡片、媒體和學習記錄，在另一部裝置上接續同一份進度。']
    ],
    scenarios: [
      ['背單詞', '把單詞和例句放在正面，釋義放在背面；支援輸入答案拼寫與匯入已有 APKG 詞彙牌組。'],
      ['記憶知識點', '把概念、公式或考點拆成獨立問答卡；解剖圖、地圖等圖片支援遮罩記憶。'],
      ['間隔複習', '翻面前先試著回答，再按回憶情況評分，由 FSRS 6 自動安排下次複習。']
    ],
    screenshots: [
      ['01-jidecards', '鴻蒙原生，完整 Anki 內核', '支援自訂卡片模板，可在同一套卡庫中學習詞彙、古詩和數學公式。'],
      ['02-fsrs6', 'FSRS 6 記憶演算法', '根據每張卡片的複習記錄和本次評分，計算下次複習時間。'],
      ['03-note-links', '雙向連結與立體關聯', '從例題查看引用的公式，也能從公式反查相關例題。'],
      ['04-glass', '自研玻璃材質', '調整玻璃模糊度，分別設定模組、按鈕和彈窗的透明度。'],
      ['05-xiaoyi-tts', '小藝朗讀與 TTS 語音生成', '翻面或換卡時自動朗讀，製卡時可將文字轉成音訊。'],
      ['06-huawei-brushes', '華為原生筆刷', '在支援的裝置上直接在卡面書寫，雙指縮放時筆跡與卡面同步。'],
      ['07-memory-palace', '記得記憶宮殿', '關聯三維場景中的位置，點開方塊查看對應的閃卡。'],
      ['08-sync', '同步與備份', '用 AnkiWeb 同步卡片和學習進度，將整套卡庫備份到華為雲空間。']
    ],
    features: [
      ['複習與調度', 'Anki 26.05 Core 調度、FSRS 6 與參數優化、四檔或雙按鈕評分、撤銷重做、埋藏與暫停。'],
      ['卡片呈現', '問答、完形填空、拼寫輸入、圖片遮罩；支援圖片、音訊、MathJax、mhchem 與 MathML。'],
      ['朗讀與手寫', '小藝朗讀與翻頁自動朗讀、製卡 TTS 語音生成、華為原生筆刷卡面書寫。'],
      ['關聯與生態', '筆記雙向連結與引用預覽、記得記憶宮殿三維關聯、Anki 電腦端配套插件。'],
      ['視覺與材質', '自研玻璃材質與扁平材質、獨立模組/按鈕/彈窗透明度、七套主題、自訂色與桌布。'],
      ['同步與備份', 'AnkiWeb 與自訂伺服器、華為雲空間整庫備份、裝置直連（實驗）、自動歷史備份。'],
      ['匯入與匯出', '支援 .apkg / .colpkg、CSV / TSV / TXT、系統檔案開啟入口與文字匯出。'],
      ['語言與地區', '支援 12 種語言與地區，日期與數字按所選地區顯示。']
    ],
    jideText: '透過自然語言討論學習、了解軟件功能、閱讀資料和管理卡片。所有卡庫修改會先生成可編輯草稿，確認後才寫入。入口預設隱藏，可在實驗版或權益開放後使用。',
    archText: '導航、牌組列表、設定與統計介面使用原生 ArkTS / ArkUI 構建；Anki Rust 內核透過 C ABI 和 Node-API 接入；卡片模板使用 Web 組件呈現，完整保留 Anki 卡片表達能力。',
    topics: [
      ['Anki 內核與 FSRS', 'https://jidecards.com/guides/anki-core-vs-wrapper/'],
      ['雙向連結與立體關聯', 'https://jidecards.com/features/bi-directional-links/'],
      ['記得記憶宮殿（3D 場景）', 'https://jidecards.com/ecosystem/memory-palace/'],
      ['JIDE、朗讀與手寫', 'https://jidecards.com/features/jide-ai-and-native/'],
      ['備考方法與使用場景', 'https://jidecards.com/use-cases/'],
      ['各平台下載', 'https://jidecards.com/download/']
    ],
    faq: [
      ['支援哪些裝置？', '記得閃卡面向 HarmonyOS NEXT，支援鴻蒙手機、平板和電腦（最低兼容 API 21）。'],
      ['可以繼續使用已有的 Anki 牌組嗎？', '可以。匯入 .apkg 檔案即可使用；如需接續原複習進度，可使用同一個 AnkiWeb 帳號同步。'],
      ['免費嗎？源碼在哪裡？', '應用免費下載，採用 AGPL-3.0-or-later 許可證。GitHub、Gitee 和 GitCode 均提供項目倉庫。']
    ],
    footerDev: '記得閃卡由可塑性天賦（wuweiyouzuoju）獨立開發與維護。',
    backToGuide: '完整中文文檔與開發說明',
    readmeLinks: {
      appgallery: '華為應用市場下載',
      website: '官網',
      download: '各平台下載',
      guide: '使用指南',
      docs: '開發文檔',
      changelog: '更新記錄',
      issues: '問題回饋'
    },
    buildTitle: '從源碼構建',
    buildIntro: 'Rust 後端鎖定 Anki 26.05（提交 e64c6b1），開發環境需 DevEco Studio 26.0.0.851、HarmonyOS SDK 26.0.0.105、Node.js 24.x 與 Rust 1.92.0。完整步驟請參閱中文 README 或 docs/development/mac-build.md。'
  },
  'zh-TW': {
    brand: '記得閃卡 · jidecards',
    tagline: '每天記得，記得閃卡',
    subtitle: '簡單好用的閃卡軟體，相容 Anki 牌組；現已支援鴻蒙，iOS 與 Android 版即將推出。',
    intro: '記得閃卡以原生 ArkTS/ArkUI 建構介面，集合、模板算繪、排程與同步複用鎖定版本的 Anki Rust Core。支援 FSRS 6 記憶演算法、雙向連結與立體關聯、自研玻璃材質、小藝朗讀與翻頁自動朗讀、華為原生筆刷、記得記憶宮殿，以及 AnkiWeb、華為雲空間與裝置直連同步。',
    downloadCta: '華為應用市場免費下載',
    sourceLabel: '目前原始碼版本',
    crossPlatform: 'HarmonyOS 版現已可用；iOS、iPadOS 與 Android 版預計於 2027 年 1 月 15 日前推出。',
    disclaimer: '記得閃卡是獨立開源專案，與 Ankitects、AnkiWeb 或 AnkiDroid 無關，亦未獲其認可。',
    sections: {
      steps: '上手',
      scenarios: '常見場景',
      screenshots: '介面（26.12.17.22）',
      features: '能力',
      jide: 'JIDE 應用內助手',
      architecture: '鴻蒙原生介面，Anki 核心',
      topics: '專題與指南',
      faq: '常見問題',
      source: '原始碼與授權條款',
      language: '語言'
    },
    steps: [
      ['匯入或新建牌組', '已有 Anki 牌組就匯入 APKG，詞彙、例句與備考卡片原樣帶到鴻蒙，也可以從空白牌組開始自己製卡。'],
      ['先回想，再翻面評分', '翻面後依實際回憶情況選一檔評分，FSRS 據此安排下一次複習，記得牢的卡會隔得更久。'],
      ['換裝置接著學', '用同一個 AnkiWeb 帳號同步卡片、媒體與學習紀錄，在另一台裝置上接續同一份進度。']
    ],
    scenarios: [
      ['背單字', '把單字和例句放在正面，釋義放在背面；支援輸入答案拼寫與匯入既有 APKG 詞彙牌組。'],
      ['記憶知識點', '把概念、公式或考點拆成獨立問答卡；解剖圖、地圖等圖片支援遮罩記憶。'],
      ['間隔複習', '翻面前先試著回答，再依回憶情況評分，由 FSRS 6 自動安排下次複習。']
    ],
    screenshots: [
      ['01-jidecards', '鴻蒙原生，完整 Anki 核心', '支援自訂卡片模板，可在同一套卡庫中學習詞彙、古詩與數學公式。'],
      ['02-fsrs6', 'FSRS 6 記憶演算法', '根據每張卡片的複習紀錄與本次評分，計算下次複習時間。'],
      ['03-note-links', '雙向連結與立體關聯', '從例題檢視引用的公式，也能從公式反查相關例題。'],
      ['04-glass', '自研玻璃材質', '調整玻璃模糊度，分別設定模組、按鈕與彈窗的透明度。'],
      ['05-xiaoyi-tts', '小藝朗讀與 TTS 語音生成', '翻面或換卡時自動朗讀，製卡時可將文字轉成音訊。'],
      ['06-huawei-brushes', '華為原生筆刷', '在支援的裝置上直接在卡面書寫，雙指縮放時筆跡與卡面同步。'],
      ['07-memory-palace', '記得記憶宮殿', '關聯三維場景中的位置，點開方塊查看對應的閃卡。'],
      ['08-sync', '同步與備份', '用 AnkiWeb 同步卡片與學習進度，將整套卡庫備份到華為雲空間。']
    ],
    features: [
      ['複習與排程', 'Anki 26.05 Core 排程、FSRS 6 與參數最佳化、四檔或雙按鈕評分、復原重做、埋藏與暫停。'],
      ['卡片呈現', '問答、克漏字填空、拼寫輸入、圖片遮罩；支援圖片、音訊、MathJax、mhchem 與 MathML。'],
      ['朗讀與手寫', '小藝朗讀與翻頁自動朗讀、製卡 TTS 語音生成、華為原生筆刷卡面書寫。'],
      ['關聯與生態', '筆記雙向連結與引用預覽、記得記憶宮殿三維關聯、Anki 電腦端配套外掛。'],
      ['視覺與材質', '自研玻璃材質與扁平材質、獨立模組/按鈕/彈窗透明度、七套主題、自訂色與桌布。'],
      ['同步與備份', 'AnkiWeb 與自訂伺服器、華為雲空間整庫備份、裝置直連（實驗）、自動歷史備份。'],
      ['匯入與匯出', '支援 .apkg / .colpkg、CSV / TSV / TXT、系統檔案開啟入口與文字匯出。'],
      ['語言與地區', '支援 12 種語言與地區，日期與數字依所選地區顯示。']
    ],
    jideText: '透過自然語言討論學習、了解軟體功能、閱讀資料與管理卡片。所有卡庫修改會先產生可編輯草稿，確認後才寫入。入口預設隱藏，可在實驗版或權益開放後使用。',
    archText: '導覽、牌組列表、設定與統計介面使用原生 ArkTS / ArkUI 建構；Anki Rust 核心透過 C ABI 與 Node-API 接入；卡片模板使用 Web 元件呈現，完整保留 Anki 卡片表達能力。',
    topics: [
      ['Anki 核心與 FSRS', 'https://jidecards.com/guides/anki-core-vs-wrapper/'],
      ['雙向連結與立體關聯', 'https://jidecards.com/features/bi-directional-links/'],
      ['記得記憶宮殿（3D 場景）', 'https://jidecards.com/ecosystem/memory-palace/'],
      ['JIDE、朗讀與手寫', 'https://jidecards.com/features/jide-ai-and-native/'],
      ['備考方法與使用場景', 'https://jidecards.com/use-cases/'],
      ['各平台下載', 'https://jidecards.com/download/']
    ],
    faq: [
      ['支援哪些裝置？', '記得閃卡面向 HarmonyOS NEXT，支援鴻蒙手機、平板與電腦（最低相容 API 21）。'],
      ['可以繼續使用既有的 Anki 牌組嗎？', '可以。匯入 .apkg 檔案即可使用；如需接續原複習進度，可使用同一個 AnkiWeb 帳號同步。'],
      ['免費嗎？原始碼在哪裡？', '應用免費下載，採用 AGPL-3.0-or-later 授權條款。GitHub、Gitee 與 GitCode 皆提供專案倉庫。']
    ],
    footerDev: '記得閃卡由可塑性天賦（wuweiyouzuoju）獨立開發與維護。',
    backToGuide: '完整中文文件與開發說明',
    readmeLinks: {
      appgallery: '華為應用市場下載',
      website: '官網',
      download: '各平台下載',
      guide: '使用指南',
      docs: '開發文件',
      changelog: '更新紀錄',
      issues: '問題回報'
    },
    buildTitle: '從原始碼建構',
    buildIntro: 'Rust 後端鎖定 Anki 26.05（提交 e64c6b1），開發環境需 DevEco Studio 26.0.0.851、HarmonyOS SDK 26.0.0.105、Node.js 24.x 與 Rust 1.92.0。完整步驟請參閱中文 README 或 docs/development/mac-build.md。'
  },
  'en-US': {
    brand: 'JideCards · 记得闪卡',
    tagline: 'Remember every day — JideCards.',
    subtitle: 'Simple flashcard app compatible with Anki decks. Available on HarmonyOS; iOS & Android coming soon.',
    intro: 'JideCards combines a native ArkTS/ArkUI interface with the pinned Anki Rust Core for storage, template rendering, scheduling, and sync. It brings FSRS 6 spaced repetition, bidirectional note links, custom glass material, Xiaoyi TTS with auto-read on flip, Huawei native brushes, 3D Memory Palace, and sync via AnkiWeb, Huawei Cloud, or direct LAN pairing.',
    downloadCta: 'Download on AppGallery',
    sourceLabel: 'Current source version',
    crossPlatform: 'HarmonyOS is available now. iOS, iPadOS, and Android editions are planned before January 15, 2027.',
    disclaimer: 'JideCards is an independent open-source project and is not affiliated with or endorsed by Ankitects, AnkiWeb, or AnkiDroid.',
    sections: {
      steps: 'Get Started',
      scenarios: 'Use Cases',
      screenshots: 'Screenshots (26.12.17.22)',
      features: 'Capabilities',
      jide: 'JIDE In-App Assistant',
      architecture: 'Native HarmonyOS UI, Real Anki Core',
      topics: 'Deep Dives & Guides',
      faq: 'FAQ',
      source: 'Source Code & License',
      language: 'Language'
    },
    steps: [
      ['Import or create decks', 'Bring existing Anki decks via .apkg import with words, examples, and media intact — or start fresh.'],
      ['Recall first, then rate', 'Reveal the answer and rate how well you remembered. FSRS schedules stronger cards farther into the future.'],
      ['Continue across devices', 'Sync cards, media, and review history via AnkiWeb, Huawei Cloud backup, or direct LAN device pairing.']
    ],
    scenarios: [
      ['Vocabulary', 'Keep words and example sentences on the front, meanings on the back, with typing practice and APKG imports.'],
      ['Key concepts', 'Break formulas, definitions, and exam topics into atomic Q&A cards, or occlude labels on diagrams and maps.'],
      ['Spaced repetition', 'Active recall before flipping, followed by FSRS 6 scheduling tailored to your real memory curve.']
    ],
    screenshots: [
      ['01-jidecards', 'Native HarmonyOS, Full Anki Core', 'Supports custom card templates for vocabulary, poetry, and math formulas in one library.'],
      ['02-fsrs6', 'FSRS 6 Memory Algorithm', 'Calculates the next review interval from each card’s review history and rating.'],
      ['03-note-links', 'Bidirectional Links', 'Jump from worked examples to referenced formulas and trace back to related problems.'],
      ['04-glass', 'Custom Glass Material', 'Fine-tune blur and independent opacity for modules, buttons, and dialogs.'],
      ['05-xiaoyi-tts', 'Xiaoyi Read-Aloud & TTS', 'Auto-read on flip or card change, and generate audio clips while authoring cards.'],
      ['06-huawei-brushes', 'Huawei Native Brushes', 'Write directly on cards on supported devices with synchronized pinch-zoom strokes.'],
      ['07-memory-palace', 'Jide Memory Palace', 'Link cards to locations in a 3D scene and tap blocks to inspect matching flashcards.'],
      ['08-sync', 'Sync & Backup', 'Sync via AnkiWeb and create full-library backups with media in Huawei Cloud.']
    ],
    features: [
      ['Scheduling & review', 'Anki 26.05 Core, FSRS 6 with parameter optimization, 4-button or 2-button rating, undo/redo, bury & suspend.'],
      ['Card formats', 'Basic, cloze, type-answer, and image occlusion; images, audio, MathJax, mhchem, and MathML.'],
      ['Voice & handwriting', 'Xiaoyi read-aloud with auto-read on flip, TTS generation, and Huawei native brush annotation.'],
      ['Links & 3D palace', 'Bidirectional note references with preview, 3D Memory Palace linking, and optional Anki desktop add-on.'],
      ['Themes & glass', 'Custom glass and flat materials, independent module/button/dialog opacity, 7 presets, custom colors & wallpapers.'],
      ['Sync & backup', 'AnkiWeb & custom sync servers, Huawei Cloud full backups, experimental LAN device link, auto backups.'],
      ['Import & export', '.apkg / .colpkg, CSV / TSV / TXT, system file associations, and plain-text export.'],
      ['12 locales', 'Simplified & Traditional Chinese (HK/TW), English (US/UK), IT, JA, VI, KO, RU, DE, and FR.']
    ],
    jideText: 'Discuss study progress, learn app features, read documents, and manage cards with natural language. Every library change produces an editable draft that requires explicit confirmation before writing. Hidden by default.',
    archText: 'Navigation, deck lists, settings, and stats are built natively with ArkTS / ArkUI. The Anki Rust Core connects through a C ABI and Node-API bridge. Card templates render inside HarmonyOS Web components for full Anki compatibility.',
    topics: [
      ['Anki Core & FSRS', 'https://jidecards.com/guides/anki-core-vs-wrapper/'],
      ['Bidirectional Links', 'https://jidecards.com/features/bi-directional-links/'],
      ['3D Memory Palace', 'https://jidecards.com/ecosystem/memory-palace/'],
      ['JIDE, TTS & Brushes', 'https://jidecards.com/features/jide-ai-and-native/'],
      ['Study Use Cases', 'https://jidecards.com/use-cases/'],
      ['Downloads', 'https://jidecards.com/download/']
    ],
    faq: [
      ['Which devices are supported?', 'JideCards targets HarmonyOS NEXT phones, tablets, and PCs (minimum API 21).'],
      ['Can I use my existing Anki decks?', 'Yes. Import .apkg files directly, or sign in to AnkiWeb to continue your existing review history.'],
      ['Is it free and open source?', 'Yes. Free to download under AGPL-3.0-or-later, hosted on GitHub, Gitee, and GitCode.']
    ],
    footerDev: 'Independently developed and maintained by 可塑性天赋 (wuweiyouzuoju).',
    backToGuide: 'Full Documentation (Chinese)',
    readmeLinks: {
      appgallery: 'AppGallery',
      website: 'Website',
      download: 'Downloads',
      guide: 'User Guide',
      docs: 'Docs',
      changelog: 'Changelog',
      issues: 'Issues'
    },
    buildTitle: 'Build from Source',
    buildIntro: 'The Rust backend pins Anki 26.05 (commit e64c6b1). Requires DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x, and Rust 1.92.0. See README.md and docs/development/mac-build.md for full steps.'
  },
  'en-GB': {
    brand: 'JideCards · 记得闪卡',
    tagline: 'Remember every day — JideCards.',
    subtitle: 'Simple flashcard app compatible with Anki decks. Available on HarmonyOS; iOS & Android coming soon.',
    intro: 'JideCards combines a native ArkTS/ArkUI interface with the pinned Anki Rust Core for storage, template rendering, scheduling, and synchronisation. It brings FSRS 6 spaced repetition, bidirectional note links, custom glass material, Xiaoyi TTS with auto-read on flip, Huawei native brushes, 3D Memory Palace, and sync via AnkiWeb, Huawei Cloud, or direct LAN pairing.',
    downloadCta: 'Download on AppGallery',
    sourceLabel: 'Current source version',
    crossPlatform: 'HarmonyOS is available now. iOS, iPadOS, and Android editions are planned before 15 January 2027.',
    disclaimer: 'JideCards is an independent open-source project and is not affiliated with or endorsed by Ankitects, AnkiWeb, or AnkiDroid.',
    sections: {
      steps: 'Get Started',
      scenarios: 'Use Cases',
      screenshots: 'Screenshots (26.12.17.22)',
      features: 'Capabilities',
      jide: 'JIDE In-App Assistant',
      architecture: 'Native HarmonyOS UI, Real Anki Core',
      topics: 'Deep Dives & Guides',
      faq: 'FAQ',
      source: 'Source Code & Licence',
      language: 'Language'
    },
    steps: [
      ['Import or create decks', 'Bring existing Anki decks via .apkg import with words, examples, and media intact — or start fresh.'],
      ['Recall first, then rate', 'Reveal the answer and rate how well you remembered. FSRS schedules stronger cards farther into the future.'],
      ['Continue across devices', 'Synchronise cards, media, and review history via AnkiWeb, Huawei Cloud backup, or direct LAN device pairing.']
    ],
    scenarios: [
      ['Vocabulary', 'Keep words and example sentences on the front, meanings on the back, with typing practice and APKG imports.'],
      ['Key concepts', 'Break formulas, definitions, and exam topics into atomic Q&A cards, or occlude labels on diagrams and maps.'],
      ['Spaced repetition', 'Active recall before flipping, followed by FSRS 6 scheduling tailored to your real memory curve.']
    ],
    screenshots: [
      ['01-jidecards', 'Native HarmonyOS, Full Anki Core', 'Supports custom card templates for vocabulary, poetry, and maths formulas in one library.'],
      ['02-fsrs6', 'FSRS 6 Memory Algorithm', 'Calculates the next review interval from each card’s review history and rating.'],
      ['03-note-links', 'Bidirectional Links', 'Jump from worked examples to referenced formulas and trace back to related problems.'],
      ['04-glass', 'Custom Glass Material', 'Fine-tune blur and independent opacity for modules, buttons, and dialogues.'],
      ['05-xiaoyi-tts', 'Xiaoyi Read-Aloud & TTS', 'Auto-read on flip or card change, and generate audio clips whilst authoring cards.'],
      ['06-huawei-brushes', 'Huawei Native Brushes', 'Write directly on cards on supported devices with synchronised pinch-zoom strokes.'],
      ['07-memory-palace', 'Jide Memory Palace', 'Link cards to locations in a 3D scene and tap blocks to inspect matching flashcards.'],
      ['08-sync', 'Sync & Backup', 'Synchronise via AnkiWeb and create full-library backups with media in Huawei Cloud.']
    ],
    features: [
      ['Scheduling & review', 'Anki 26.05 Core, FSRS 6 with parameter optimisation, 4-button or 2-button rating, undo/redo, bury & suspend.'],
      ['Card formats', 'Basic, cloze, type-answer, and image occlusion; images, audio, MathJax, mhchem, and MathML.'],
      ['Voice & handwriting', 'Xiaoyi read-aloud with auto-read on flip, TTS generation, and Huawei native brush annotation.'],
      ['Links & 3D palace', 'Bidirectional note references with preview, 3D Memory Palace linking, and optional Anki desktop add-on.'],
      ['Themes & glass', 'Custom glass and flat materials, independent module/button/dialogue opacity, 7 presets, custom colours & wallpapers.'],
      ['Sync & backup', 'AnkiWeb & custom sync servers, Huawei Cloud full backups, experimental LAN device link, auto backups.'],
      ['Import & export', '.apkg / .colpkg, CSV / TSV / TXT, system file associations, and plain-text export.'],
      ['12 locales', 'Simplified & Traditional Chinese (HK/TW), English (UK/US), IT, JA, VI, KO, RU, DE, and FR.']
    ],
    jideText: 'Discuss study progress, learn app features, read documents, and manage cards with natural language. Every library change produces an editable draft that requires explicit confirmation before writing. Hidden by default.',
    archText: 'Navigation, deck lists, settings, and stats are built natively with ArkTS / ArkUI. The Anki Rust Core connects through a C ABI and Node-API bridge. Card templates render inside HarmonyOS Web components for full Anki compatibility.',
    topics: [
      ['Anki Core & FSRS', 'https://jidecards.com/guides/anki-core-vs-wrapper/'],
      ['Bidirectional Links', 'https://jidecards.com/features/bi-directional-links/'],
      ['3D Memory Palace', 'https://jidecards.com/ecosystem/memory-palace/'],
      ['JIDE, TTS & Brushes', 'https://jidecards.com/features/jide-ai-and-native/'],
      ['Study Use Cases', 'https://jidecards.com/use-cases/'],
      ['Downloads', 'https://jidecards.com/download/']
    ],
    faq: [
      ['Which devices are supported?', 'JideCards targets HarmonyOS NEXT phones, tablets, and PCs (minimum API 21).'],
      ['Can I use my existing Anki decks?', 'Yes. Import .apkg files directly, or sign in to AnkiWeb to continue your existing review history.'],
      ['Is it free and open source?', 'Yes. Free to download under AGPL-3.0-or-later, hosted on GitHub, Gitee, and GitCode.']
    ],
    footerDev: 'Independently developed and maintained by 可塑性天赋 (wuweiyouzuoju).',
    backToGuide: 'Full Documentation (Chinese)',
    readmeLinks: {
      appgallery: 'AppGallery',
      website: 'Website',
      download: 'Downloads',
      guide: 'User Guide',
      docs: 'Docs',
      changelog: 'Changelog',
      issues: 'Issues'
    },
    buildTitle: 'Build from Source',
    buildIntro: 'The Rust backend pins Anki 26.05 (commit e64c6b1). Requires DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x, and Rust 1.92.0. See README.md and docs/development/mac-build.md for full steps.'
  },
  'ja-JP': {
    brand: 'JideCards · 记得闪卡',
    tagline: '毎日覚えて、JideCards。',
    subtitle: 'Anki 互換のシンプルな単語帳アプリ。HarmonyOS 版公開中、iOS・Android 版も順次対応予定。',
    intro: 'JideCards はネイティブ ArkTS/ArkUI で UI を構築し、保存・テンプレート描画・スケジューリング・同期には固定バージョンの Anki Rust Core を採用しています。FSRS 6、双方向リンク、独自ガラスマテリアル、小芸読み上げ（めくり時自動読み上げ）、Huawei ネイティブブラシ、3D 記憶の宮殿、AnkiWeb / Huawei Cloud / LAN 直接同期に対応。',
    downloadCta: 'AppGallery で無料ダウンロード',
    sourceLabel: '現在のソースバージョン',
    crossPlatform: 'HarmonyOS 版は提供中。iOS・iPadOS・Android 版は 2027 年 1 月 15 日までにリリース予定です。',
    disclaimer: 'JideCards は独立したオープンソースプロジェクトであり、Ankitects・AnkiWeb・AnkiDroid とは無関係です。',
    sections: {
      steps: 'はじめ方',
      scenarios: '用途',
      screenshots: '画面（26.12.17.22）',
      features: '主な仕様',
      jide: 'JIDE アプリ内アシスタント',
      architecture: 'ネイティブ UI × 本物の Anki コア',
      topics: '特集・ガイド',
      faq: 'よくある質問',
      source: 'ソースコードとライセンス',
      language: '言語'
    },
    steps: [
      ['デッキをインポートまたは作成', '既存の Anki デッキ（.apkg）を単語・例文・メディアごと読み込み、または新規作成できます。'],
      ['思い出してから評価', '答えを確認して記憶度を選ぶと、FSRS が次回復習の間隔を自動調整します。'],
      ['複数端末で学習を継続', 'AnkiWeb 同期、Huawei Cloud バックアップ、端末間直接同期で進捗を共有できます。']
    ],
    scenarios: [
      ['単語学習', '表面に単語と例文、裏面に意味。タイピング練習や APKG インポートに対応。'],
      ['知識・公式の暗記', '概念や公式を 1 問 1 答カードに分割。図解や地図は画像オクルージョンで隠して記憶。'],
      ['間隔反復', '答えを見る前に能動的に思い出し、FSRS 6 で最適なタイミングに復習。']
    ],
    screenshots: [
      ['01-jidecards', 'HarmonyOS ネイティブ・完全な Anki コア', 'カスタムテンプレート対応で、語彙・古詩・数式を同じライブラリで学習。'],
      ['02-fsrs6', 'FSRS 6 記憶アルゴリズム', '復習履歴と評価から次回の復習間隔を計算。'],
      ['03-note-links', '双方向リンク', '例題から参照先の公式へ、公式から関連例題へ移動可能。'],
      ['04-glass', '独自ガラスマテリアル', 'ぼかし強度やモジュール・ボタン・ダイアログの透明度を個別に調整。'],
      ['05-xiaoyi-tts', '小芸読み上げ＆TTS 音声生成', 'めくり時・切替時の自動読み上げ、作成時の音声生成に対応。'],
      ['06-huawei-brushes', 'Huawei ネイティブブラシ', '対応端末ではカードに直接手書きでき、ピンチ拡大縮小とも同期。'],
      ['07-memory-palace', '記憶の宮殿（3D）', '3D シーン内の位置にカードを関連付け、ブロックから確認。'],
      ['08-sync', '同期とバックアップ', 'AnkiWeb 同期と Huawei Cloud へのフルバックアップに対応。']
    ],
    features: [
      ['スケジューリング', 'Anki 26.05 Core、FSRS 6 最適化、4 段階／2 ボタン評価、元に戻す／やり直し、一時保留。'],
      ['カード形式', 'Q&A、穴埋め、入力回答、画像オクルージョン；画像・音声・MathJax・mhchem・MathML。'],
      ['音声・手書き', '小芸自動読み上げ、TTS 音声生成、Huawei ネイティブブラシ手書き。'],
      ['リンク・3D 宮殿', '双方向ノート参照、3D 記憶の宮殿、Anki デスクトップ向けアドオン。'],
      ['テーマ・ガラス', '独自ガラス／フラット材質、7 テーマ、カスタムカラー・壁紙。'],
      ['同期・バックアップ', 'AnkiWeb、独自同期サーバー、Huawei Cloud、LAN 直接同期（実験）。'],
      ['入出力', '.apkg / .colpkg、CSV / TSV / TXT、テキストエクスポート。'],
      ['12 ロケール', '簡体・繁体中文（HK/TW）、英語（US/UK）、IT、JA、VI、KO、RU、DE、FR。']
    ],
    jideText: '自然言語で学習相談、機能案内、資料読解、カード作成が行えます。書き込みは必ず編集可能なドラフトを表示し、確認後に実行されます（既定で非表示）。',
    archText: 'UI は ArkTS / ArkUI、コアは C ABI + Node-API 経由で Anki Rust Core を利用し、カード面は Web コンポーネントで忠実に描画します。',
    topics: [
      ['Anki コアと FSRS', 'https://jidecards.com/guides/anki-core-vs-wrapper/'],
      ['双方向リンク', 'https://jidecards.com/features/bi-directional-links/'],
      ['3D 記憶の宮殿', 'https://jidecards.com/ecosystem/memory-palace/'],
      ['JIDE・読み上げ・手書き', 'https://jidecards.com/features/jide-ai-and-native/'],
      ['活用シーン', 'https://jidecards.com/use-cases/'],
      ['ダウンロード', 'https://jidecards.com/download/']
    ],
    faq: [
      ['対応デバイスは？', 'HarmonyOS NEXT のスマホ・タブレット・PC（API 21 以上）に対応しています。'],
      ['既存の Anki デッキは使えますか？', 'はい。.apkg のインポートや AnkiWeb 同期でそのまま利用できます。'],
      ['無料・オープンソースですか？', 'はい。AGPL-3.0-or-later の下で無料公開されており、GitHub・Gitee・GitCode で利用可能です。']
    ],
    footerDev: '可塑性天赋（wuweiyouzuoju）による個人開発・保守プロジェクトです。',
    backToGuide: '詳細ドキュメント（中国語）',
    readmeLinks: {
      appgallery: 'AppGallery',
      website: '公式サイト',
      download: 'ダウンロード',
      guide: 'ガイド',
      docs: 'ドキュメント',
      changelog: '更新履歴',
      issues: 'Issues'
    },
    buildTitle: 'ソースからのビルド',
    buildIntro: 'Rust バックエンドは Anki 26.05（e64c6b1）に固定されています。DevEco Studio 26.0.0.851、HarmonyOS SDK 26.0.0.105、Node.js 24.x、Rust 1.92.0 が必要です。詳細は README.md および docs/development/mac-build.md を参照してください。'
  },
  'ko-KR': {
    brand: 'JideCards · 记得闪卡',
    tagline: '매일 기억하세요, JideCards.',
    subtitle: 'Anki 덱과 호환되는 간편한 플래시카드 앱. HarmonyOS 지원, iOS·Android 곧 출시 예정.',
    intro: 'JideCards는 네이티브 ArkTS/ArkUI로 인터페이스를 구축하고, 저장·템플릿 렌더링·스케줄링·동기화에 고정 버전 Anki Rust Core를 사용합니다. FSRS 6, 양방향 링크, 자체 유리 재질, 샤오이 자동 읽기, 화웨이 네이티브 브러시, 3D 기억의 궁전 및 AnkiWeb/Huawei Cloud/LAN 동기화를 지원합니다.',
    downloadCta: 'AppGallery에서 무료 다운로드',
    sourceLabel: '현재 소스 버전',
    crossPlatform: 'HarmonyOS 버전은 지금 이용 가능하며, iOS·iPadOS·Android 버전은 2027년 1월 15일 이전 출시 예정입니다.',
    disclaimer: 'JideCards는 독립 오픈소스 프로젝트이며 Ankitects, AnkiWeb 또는 AnkiDroid와 무관합니다.',
    sections: {
      steps: '시작하기',
      scenarios: '활용',
      screenshots: '화면 (26.12.17.22)',
      features: '기능',
      jide: 'JIDE 인앱 어시스턴트',
      architecture: '네이티브 UI, 진짜 Anki 코어',
      topics: '주제 및 가이드',
      faq: '자주 묻는 질문',
      source: '소스 코드 및 라이선스',
      language: '언어'
    },
    steps: [
      ['덱 가져오기 또는 생성', '기존 Anki 덱(.apkg)을 단어·예문·미디어와 함께 그대로 가져오거나 새로 만들 수 있습니다.'],
      ['먼저 떠올리고 평가', '답을 확인한 뒤 기억 수준을 선택하면 FSRS가 다음 복습 시점을 자동으로 계산합니다.'],
      ['여러 기기에서 이어서 학습', 'AnkiWeb 동기화, Huawei Cloud 백업, 기기 직접 연결로 진도를 유지합니다.']
    ],
    scenarios: [
      ['단어 암기', '앞면에 단어와 예문, 뒷면에 뜻을 배치하고 타이핑 연습 및 APKG 가져오기를 지원합니다.'],
      ['개념·공식 정리', '핵심 개념을 독립 카드로 나누고 도표·지도는 이미지 가리기로 학습합니다.'],
      ['간격 반복', '답을 보기 전에 스스로 떠올리고 FSRS 6 스케줄링으로 효율적으로 복습합니다.']
    ],
    screenshots: [
      ['01-jidecards', 'HarmonyOS 네이티브, 전체 Anki 코어', '사용자 지정 템플릿으로 어휘, 고시, 수학 공식을 한 곳에서 학습합니다.'],
      ['02-fsrs6', 'FSRS 6 기억 알고리즘', '복습 기록과 평가를 바탕으로 다음 복습 간격을 계산합니다.'],
      ['03-note-links', '양방향 링크', '예제에서 공식을 바로 열고 공식에서 관련 예제를 역추적합니다.'],
      ['04-glass', '자체 유리 재질', '블러 강도와 모듈·버튼·대화상자 투명도를 각각 조절합니다.'],
      ['05-xiaoyi-tts', '샤오이 읽기 및 TTS 생성', '뒤집기/전환 시 자동 읽기 및 카드 제작 시 음성 생성을 지원합니다.'],
      ['06-huawei-brushes', '화웨이 네이티브 브러시', '지원 기기에서 카드 위에 직접 필기하고 확대/축소와 동기화합니다.'],
      ['07-memory-palace', '기억의 궁전 (3D)', '3D 공간 위치에 카드를 연결해 블록을 눌러 확인합니다.'],
      ['08-sync', '동기화 및 백업', 'AnkiWeb 동기화 및 Huawei Cloud 전체 라이브러리 백업을 지원합니다.']
    ],
    features: [
      ['복습·스케줄링', 'Anki 26.05 Core, FSRS 6 최적화, 4버튼/2버튼 평가, 실행 취소/다시 실행, 숨기기 및 일시 정지.'],
      ['카드 형식', '기본, 빈칸 채우기, 입력 답변, 이미지 가리기; 이미지·오디오·MathJax·mhchem·MathML.'],
      ['음성·필기', '샤오이 자동 읽기, TTS 생성, 화웨이 네이티브 브러시 필기.'],
      ['링크·3D 궁전', '양방향 노트 참조, 3D 기억의 궁전, Anki 데스크톱 애드온.'],
      ['테마·유리', '유리/플랫 재질, 7개 프리셋 테마, 사용자 지정 색상 및 배경화면.'],
      ['동기화·백업', 'AnkiWeb, 사용자 지정 서버, Huawei Cloud 백업, LAN 직접 연결(실험).'],
      ['가져오기/내보내기', '.apkg / .colpkg, CSV / TSV / TXT, 텍스트 내보내기.'],
      ['12개 로케일', '중국어 간/번체(HK/TW), 영어(US/UK), IT, JA, VI, KO, RU, DE, FR.']
    ],
    jideText: '자연어로 학습 상담, 자료 읽기, 카드 관리를 돕습니다. 모든 변경은 편집 가능한 초안을 먼저 생성하며 확인 후에만 저장됩니다(기본 숨김).',
    archText: 'UI는 ArkTS / ArkUI로, 핵심 엔진은 C ABI와 Node-API를 통해 Anki Rust Core로 연결됩니다.',
    topics: [
      ['Anki 코어와 FSRS', 'https://jidecards.com/guides/anki-core-vs-wrapper/'],
      ['양방향 링크', 'https://jidecards.com/features/bi-directional-links/'],
      ['3D 기억의 궁전', 'https://jidecards.com/ecosystem/memory-palace/'],
      ['JIDE·음성·필기', 'https://jidecards.com/features/jide-ai-and-native/'],
      ['학습 활용 사례', 'https://jidecards.com/use-cases/'],
      ['다운로드', 'https://jidecards.com/download/']
    ],
    faq: [
      ['어떤 기기를 지원하나요?', 'HarmonyOS NEXT 휴대폰, 태블릿, PC(API 21 이상)를 지원합니다.'],
      ['기존 Anki 덱을 쓸 수 있나요?', '네. .apkg 가져오기나 AnkiWeb 동기화로 그대로 이어서 학습할 수 있습니다.'],
      ['무료 오픈소스인가요?', '네. AGPL-3.0-or-later 라이선스로 GitHub, Gitee, GitCode에 공개되어 있습니다.']
    ],
    footerDev: '可塑性天赋(wuweiyouzuoju)가 단독 개발 및 유지보수합니다.',
    backToGuide: '전체 문서(중국어)',
    readmeLinks: {
      appgallery: 'AppGallery',
      website: '웹사이트',
      download: '다운로드',
      guide: '가이드',
      docs: '문서',
      changelog: '변경 로그',
      issues: 'Issues'
    },
    buildTitle: '소스에서 빌드',
    buildIntro: 'Rust 백엔드는 Anki 26.05(e64c6b1)에 고정되어 있으며 DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x, Rust 1.92.0이 필요합니다. 자세한 내용은 README.md 및 docs/development/mac-build.md를 참고하세요.'
  },
  'de-DE': {
    brand: 'JideCards · 记得闪卡',
    tagline: 'Jeden Tag erinnern — JideCards.',
    subtitle: 'Einfache Lernkarten-App, kompatibel mit Anki-Stapeln. Für HarmonyOS verfügbar, iOS & Android folgen.',
    intro: 'JideCards verbindet eine native ArkTS/ArkUI-Oberfläche mit dem fest verankerten Anki Rust Core für Speicherung, Vorlagen, Planung und Synchronisation. Mit FSRS 6, bidirektionalen Notizlinks, eigenem Glasmaterial, Xiaoyi-Vorlesen (Auto-Lesen beim Umblättern), Huawei-Stiftpinseln, 3D-Gedächtnispalast sowie AnkiWeb-, Huawei-Cloud- und LAN-Sync.',
    downloadCta: 'Kostenlos in AppGallery',
    sourceLabel: 'Aktuelle Quellcode-Version',
    crossPlatform: 'HarmonyOS ist verfügbar. iOS, iPadOS und Android sind bis zum 15. Januar 2027 geplant.',
    disclaimer: 'JideCards ist ein unabhängiges Open-Source-Projekt ohne Verbindung zu Ankitects, AnkiWeb oder AnkiDroid.',
    sections: {
      steps: 'Einstieg',
      scenarios: 'Einsatz',
      screenshots: 'Ansichten (26.12.17.22)',
      features: 'Funktionen',
      jide: 'JIDE-Assistent',
      architecture: 'Native UI, echter Anki-Core',
      topics: 'Themen & Leitfäden',
      faq: 'Häufige Fragen',
      source: 'Quellcode & Lizenz',
      language: 'Sprache'
    },
    steps: [
      ['Stapel importieren oder erstellen', 'Bestehende Anki-Stapel per .apkg inklusive Medien übernehmen oder neu anlegen.'],
      ['Erst erinnern, dann bewerten', 'Nach dem Aufdecken die Erinnerungsstärke wählen; FSRS plant die nächste Wiederholung.'],
      ['Geräteübergreifend lernen', 'Mit AnkiWeb, Huawei-Cloud-Backup oder direkter LAN-Kopplung synchron halten.']
    ],
    scenarios: [
      ['Vokabeln', 'Wörter und Beispielsätze auf der Vorderseite, Übersetzung auf der Rückseite inkl. Eingabeübung.'],
      ['Fachwissen & Formeln', 'Konzepte in präzise Fragen aufteilen und Grafiken per Bildverdeckung lernen.'],
      ['Verteilte Wiederholung', 'Aktives Abrufen vor dem Umdrehen und präzise FSRS-6-Intervalle.']
    ],
    screenshots: [
      ['01-jidecards', 'Natives HarmonyOS, voller Anki-Core', 'Eigene Kartenvorlagen für Vokabeln, Gedichte und Formeln in einer Bibliothek.'],
      ['02-fsrs6', 'FSRS-6-Algorithmus', 'Berechnet das nächste Intervall aus Lernverlauf und Bewertung.'],
      ['03-note-links', 'Bidirektionale Links', 'Direkt von Beispielaufgaben zu Formeln und wieder zurück springen.'],
      ['04-glass', 'Eigenes Glasmaterial', 'Unschärfe sowie Deckkraft für Module, Buttons und Dialoge getrennt steuern.'],
      ['05-xiaoyi-tts', 'Xiaoyi-Vorlesen & TTS', 'Automatisches Vorlesen beim Kartenwechsel und Audio-Erzeugung beim Erstellen.'],
      ['06-huawei-brushes', 'Huawei-Pinsel', 'Handschrift direkt auf der Karte mit synchronisiertem Zoom auf unterstützten Geräten.'],
      ['07-memory-palace', '3D-Gedächtnispalast', 'Karten mit Orten in einer 3D-Szene verknüpfen.'],
      ['08-sync', 'Sync & Backup', 'AnkiWeb-Synchronisation und Voll-Backups in der Huawei Cloud.']
    ],
    features: [
      ['Planung & Lernen', 'Anki 26.05 Core, FSRS 6 inkl. Optimierung, 4- oder 2-Tasten-Bewertung, Rückgängig/Wiederholen.'],
      ['Kartenformate', 'Frage/Antwort, Lückentext, Tippen, Bildverdeckung; Bilder, Audio, MathJax, mhchem, MathML.'],
      ['Sprache & Stift', 'Xiaoyi Auto-Vorlesen, TTS-Erzeugung, Huawei-Stiftpinsel.'],
      ['Links & 3D-Palast', 'Bidirektionale Notizverweise, 3D-Gedächtnispalast, optionales Anki-Desktop-Add-on.'],
      ['Design & Glas', 'Glas- und Flat-Material, 7 Themes, eigene Farben & Hintergrundbilder.'],
      ['Sync & Backup', 'AnkiWeb, eigene Sync-Server, Huawei Cloud, experimenteller LAN-Sync.'],
      ['Import & Export', '.apkg / .colpkg, CSV / TSV / TXT, Textexport.'],
      ['12 Sprachen', 'Chinesisch (vereinf./trad.), Englisch (US/UK), IT, JA, VI, KO, RU, DE, FR.']
    ],
    jideText: 'Unterstützt beim Lernen, Lesen von Unterlagen und Erstellen von Karten in natürlicher Sprache. Änderungen erzeugen immer zuerst einen bestätigungspflichtigen Entwurf (standardmäßig ausgeblendet).',
    archText: 'Oberfläche in ArkTS / ArkUI, Anki Rust Core über C ABI und Node-API, Kartenvorlagen über Web-Komponenten.',
    topics: [
      ['Anki Core & FSRS', 'https://jidecards.com/guides/anki-core-vs-wrapper/'],
      ['Bidirektionale Links', 'https://jidecards.com/features/bi-directional-links/'],
      ['3D-Gedächtnispalast', 'https://jidecards.com/ecosystem/memory-palace/'],
      ['JIDE, TTS & Pinsel', 'https://jidecards.com/features/jide-ai-and-native/'],
      ['Anwendungsfälle', 'https://jidecards.com/use-cases/'],
      ['Downloads', 'https://jidecards.com/download/']
    ],
    faq: [
      ['Welche Geräte werden unterstützt?', 'HarmonyOS-NEXT-Smartphones, -Tablets und -PCs (ab API 21).'],
      ['Funktionieren bestehende Anki-Stapel?', 'Ja, per .apkg-Import oder AnkiWeb-Synchronisation.'],
      ['Kostenlos und Open Source?', 'Ja, unter AGPL-3.0-or-later auf GitHub, Gitee und GitCode.']
    ],
    footerDev: 'Unabhängig entwickelt und gepflegt von 可塑性天赋 (wuweiyouzuoju).',
    backToGuide: 'Vollständige Dokumentation (Chinesisch)',
    readmeLinks: {
      appgallery: 'AppGallery',
      website: 'Website',
      download: 'Downloads',
      guide: 'Leitfaden',
      docs: 'Doku',
      changelog: 'Änderungen',
      issues: 'Issues'
    },
    buildTitle: 'Aus dem Quellcode bauen',
    buildIntro: 'Das Rust-Backend nutzt Anki 26.05 (e64c6b1). Benötigt DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x und Rust 1.92.0. Details in README.md und docs/development/mac-build.md.'
  },
  'fr-FR': {
    brand: 'JideCards · 记得闪卡',
    tagline: 'Se souvenir chaque jour — JideCards.',
    subtitle: 'Application de cartes mémoire simple, compatible avec Anki. Disponible sur HarmonyOS ; iOS et Android bientôt.',
    intro: 'JideCards associe une interface native ArkTS/ArkUI au cœur Rust d’Anki (stockage, modèles, planification et synchronisation). Elle intègre FSRS 6, les liens bidirectionnels, un matériau verre sur mesure, la lecture Xiaoyi automatique au retournement, les pinceaux natifs Huawei, le Palais de la mémoire 3D et la synchronisation AnkiWeb, Huawei Cloud ou LAN.',
    downloadCta: 'Télécharger sur AppGallery',
    sourceLabel: 'Version actuelle du code source',
    crossPlatform: 'Disponible sur HarmonyOS. Les versions iOS, iPadOS et Android sont prévues avant le 15 janvier 2027.',
    disclaimer: 'JideCards est un projet open source indépendant, non affilié à Ankitects, AnkiWeb ou AnkiDroid.',
    sections: {
      steps: 'Prise en main',
      scenarios: 'Usages',
      screenshots: 'Captures (26.12.17.22)',
      features: 'Fonctionnalités',
      jide: 'Assistant JIDE intégré',
      architecture: 'UI HarmonyOS native, vrai cœur Anki',
      topics: 'Dossiers et guides',
      faq: 'Questions fréquentes',
      source: 'Code source et licence',
      language: 'Langue'
    },
    steps: [
      ['Importer ou créer des paquets', 'Importez vos paquets Anki (.apkg) avec médias ou créez vos propres cartes.'],
      ['Rappeler d’abord, évaluer ensuite', 'Affichez la réponse et notez votre rappel : FSRS ajuste la prochaine révision.'],
      ['Poursuivre sur plusieurs appareils', 'Synchronisez via AnkiWeb, sauvegarde Huawei Cloud ou liaison LAN directe.']
    ],
    scenarios: [
      ['Vocabulaire', 'Mots et exemples au recto, définition au verso, saisie de réponse et import APKG.'],
      ['Connaissances & formules', 'Découpez concepts et formules en cartes précises, ou masquez des zones sur vos schémas.'],
      ['Répétition espacée', 'Rappel actif avant retournement et planification FSRS 6 adaptée à votre mémoire.']
    ],
    screenshots: [
      ['01-jidecards', 'HarmonyOS natif, cœur Anki complet', 'Modèles personnalisés pour vocabulaire, poésie et formules mathématiques.'],
      ['02-fsrs6', 'Algorithme FSRS 6', 'Calcule le prochain intervalle selon l’historique et votre note.'],
      ['03-note-links', 'Liens bidirectionnels', 'Passez d’un exercice aux formules liées et inversement.'],
      ['04-glass', 'Matériau verre sur mesure', 'Réglez le flou et l’opacité des modules, boutons et fenêtres.'],
      ['05-xiaoyi-tts', 'Lecture Xiaoyi & TTS', 'Lecture automatique au retournement et génération audio lors de l’édition.'],
      ['06-huawei-brushes', 'Pinceaux natifs Huawei', 'Écrivez directement sur les cartes avec zoom synchronisé sur les appareils compatibles.'],
      ['07-memory-palace', 'Palais de la mémoire 3D', 'Associez vos cartes à des repères dans une scène 3D.'],
      ['08-sync', 'Synchronisation et sauvegarde', 'AnkiWeb et sauvegardes complètes dans Huawei Cloud.']
    ],
    features: [
      ['Planification', 'Anki 26.05 Core, FSRS 6 optimisable, évaluation à 4 ou 2 boutons, annuler/rétablir.'],
      ['Formats de cartes', 'Basique, texte à trous, saisie, occlusion d’image ; médias, MathJax, mhchem, MathML.'],
      ['Voix & écriture', 'Lecture auto Xiaoyi, TTS, pinceaux natifs Huawei.'],
      ['Liens & palais 3D', 'Références bidirectionnelles, Palais 3D, extension Anki desktop optionnelle.'],
      ['Thèmes & verre', 'Verre et plat, 7 thèmes, couleurs et fonds personnalisés.'],
      ['Sync & sauvegarde', 'AnkiWeb, serveur personnalisé, Huawei Cloud, LAN expérimental.'],
      ['Import & export', '.apkg / .colpkg, CSV / TSV / TXT, export texte.'],
      ['12 langues', 'Chinois (simp./trad.), anglais (US/UK), IT, JA, VI, KO, RU, DE, FR.']
    ],
    jideText: 'Discutez de vos révisions, consultez des documents et créez des cartes en langage naturel. Chaque modification passe par un brouillon à confirmer (masqué par défaut).',
    archText: 'Interface ArkTS / ArkUI native, Anki Rust Core relié via C ABI et Node-API, rendu des cartes par composants Web.',
    topics: [
      ['Cœur Anki & FSRS', 'https://jidecards.com/guides/anki-core-vs-wrapper/'],
      ['Liens bidirectionnels', 'https://jidecards.com/features/bi-directional-links/'],
      ['Palais de la mémoire 3D', 'https://jidecards.com/ecosystem/memory-palace/'],
      ['JIDE, TTS & pinceaux', 'https://jidecards.com/features/jide-ai-and-native/'],
      ['Cas d’usage', 'https://jidecards.com/use-cases/'],
      ['Téléchargements', 'https://jidecards.com/download/']
    ],
    faq: [
      ['Quels appareils sont pris en charge ?', 'Téléphones, tablettes et PC HarmonyOS NEXT (API 21 minimum).'],
      ['Puis-je réutiliser mes paquets Anki ?', 'Oui, par import .apkg ou synchronisation AnkiWeb.'],
      ['Est-ce gratuit et open source ?', 'Oui, sous licence AGPL-3.0-or-later sur GitHub, Gitee et GitCode.']
    ],
    footerDev: 'Développé et maintenu de manière indépendante par 可塑性天赋 (wuweiyouzuoju).',
    backToGuide: 'Documentation complète (chinois)',
    readmeLinks: {
      appgallery: 'AppGallery',
      website: 'Site web',
      download: 'Téléchargements',
      guide: 'Guide',
      docs: 'Docs',
      changelog: 'Notes de version',
      issues: 'Issues'
    },
    buildTitle: 'Compiler depuis les sources',
    buildIntro: 'Le backend Rust utilise Anki 26.05 (e64c6b1). Requiert DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x et Rust 1.92.0. Voir README.md et docs/development/mac-build.md.'
  },
  'it-IT': {
    brand: 'JideCards · 记得闪卡',
    tagline: 'Ricorda ogni giorno — JideCards.',
    subtitle: 'App di flashcard semplice, compatibile con Anki. Disponibile su HarmonyOS; iOS e Android in arrivo.',
    intro: 'JideCards unisce un’interfaccia nativa ArkTS/ArkUI al core Rust di Anki per archiviazione, template, pianificazione e sincronizzazione. Include FSRS 6, collegamenti bidirezionali, materiale vetro personalizzato, lettura Xiaoyi automatica al giro della carta, pennelli nativi Huawei, Palazzo della memoria 3D e sync AnkiWeb, Huawei Cloud o LAN.',
    downloadCta: 'Scarica su AppGallery',
    sourceLabel: 'Versione sorgente attuale',
    crossPlatform: 'HarmonyOS è già disponibile. Le versioni iOS, iPadOS e Android sono previste entro il 15 gennaio 2027.',
    disclaimer: 'JideCards è un progetto open source indipendente, non affiliato ad Ankitects, AnkiWeb o AnkiDroid.',
    sections: {
      steps: 'Primi passi',
      scenarios: 'Utilizzi',
      screenshots: 'Schermate (26.12.17.22)',
      features: 'Funzioni',
      jide: 'Assistente JIDE integrato',
      architecture: 'UI nativa HarmonyOS, vero core Anki',
      topics: 'Approfondimenti e guide',
      faq: 'Domande frequenti',
      source: 'Codice sorgente e licenza',
      language: 'Lingua'
    },
    steps: [
      ['Importa o crea mazzi', 'Importa file .apkg esistenti con media inclusi oppure crea nuovi mazzi.'],
      ['Ricorda prima, valuta poi', 'Gira la carta e assegna una valutazione: FSRS pianifica la prossima ripetizione.'],
      ['Studia su più dispositivi', 'Sincronizza tramite AnkiWeb, backup Huawei Cloud o collegamento LAN diretto.']
    ],
    scenarios: [
      ['Vocabolario', 'Parole ed esempi sul fronte, significato sul retro, con esercizi di digitazione e import APKG.'],
      ['Concetti e formule', 'Suddividi formule e definizioni in carte chiare o copri aree su immagini e mappe.'],
      ['Ripetizione dilazionata', 'Richiamo attivo prima di girare la carta e intervalli FSRS 6 ottimizzati.']
    ],
    screenshots: [
      ['01-jidecards', 'HarmonyOS nativo, core Anki completo', 'Template personalizzati per lessico, poesie e formule nella stessa libreria.'],
      ['02-fsrs6', 'Algoritmo FSRS 6', 'Calcola la prossima revisione dalla cronologia e dalla valutazione.'],
      ['03-note-links', 'Collegamenti bidirezionali', 'Passa dagli esercizi alle formule collegate e viceversa.'],
      ['04-glass', 'Materiale vetro personalizzato', 'Regola sfocatura e opacità indipendenti per moduli, pulsanti e finestre.'],
      ['05-xiaoyi-tts', 'Lettura Xiaoyi & TTS', 'Lettura automatica e generazione audio durante la creazione delle carte.'],
      ['06-huawei-brushes', 'Pennelli nativi Huawei', 'Scrivi sulle carte nei dispositivi supportati con zoom sincronizzato.'],
      ['07-memory-palace', 'Palazzo della memoria 3D', 'Collega le carte a posizioni in una scena 3D.'],
      ['08-sync', 'Sincronizzazione e backup', 'AnkiWeb e backup completi su Huawei Cloud.']
    ],
    features: [
      ['Pianificazione', 'Anki 26.05 Core, FSRS 6, valutazione a 4 o 2 pulsanti, annulla/ripeti.'],
      ['Formati', 'Base, cloze, digitazione, occlusione immagine; media, MathJax, mhchem, MathML.'],
      ['Voce e scrittura', 'Lettura auto Xiaoyi, TTS, pennelli nativi Huawei.'],
      ['Link e palazzo 3D', 'Riferimenti bidirezionali, Palazzo 3D, estensione Anki desktop opzionale.'],
      ['Temi e vetro', 'Vetro e piatto, 7 temi, colori e sfondi personalizzati.'],
      ['Sync e backup', 'AnkiWeb, server personalizzato, Huawei Cloud, LAN sperimentale.'],
      ['Importazione', '.apkg / .colpkg, CSV / TSV / TXT, esportazione testo.'],
      ['12 lingue', 'Cinese (semp./trad.), inglese (US/UK), IT, JA, VI, KO, RU, DE, FR.']
    ],
    jideText: 'Discuti i progressi, leggi documenti e gestisci le carte in linguaggio naturale. Ogni modifica genera una bozza da confermare (nascosta per impostazione predefinita).',
    archText: 'UI nativa ArkTS / ArkUI, core Rust di Anki tramite C ABI e Node-API, rendering carte con componenti Web.',
    topics: [
      ['Core Anki & FSRS', 'https://jidecards.com/guides/anki-core-vs-wrapper/'],
      ['Collegamenti bidirezionali', 'https://jidecards.com/features/bi-directional-links/'],
      ['Palazzo della memoria 3D', 'https://jidecards.com/ecosystem/memory-palace/'],
      ['JIDE, TTS & pennelli', 'https://jidecards.com/features/jide-ai-and-native/'],
      ['Casi d’uso', 'https://jidecards.com/use-cases/'],
      ['Download', 'https://jidecards.com/download/']
    ],
    faq: [
      ['Quali dispositivi sono supportati?', 'Smartphone, tablet e PC HarmonyOS NEXT (API 21 minima).'],
      ['Posso usare i miei mazzi Anki?', 'Sì, importando .apkg o sincronizzando con AnkiWeb.'],
      ['È gratuito e open source?', 'Sì, licenza AGPL-3.0-or-later su GitHub, Gitee e GitCode.']
    ],
    footerDev: 'Sviluppato e mantenuto in modo indipendente da 可塑性天赋 (wuweiyouzuoju).',
    backToGuide: 'Documentazione completa (cinese)',
    readmeLinks: {
      appgallery: 'AppGallery',
      website: 'Sito web',
      download: 'Download',
      guide: 'Guida',
      docs: 'Docs',
      changelog: 'Changelog',
      issues: 'Issues'
    },
    buildTitle: 'Compilare dal sorgente',
    buildIntro: 'Il backend Rust utilizza Anki 26.05 (e64c6b1). Richiede DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x e Rust 1.92.0. Consulta README.md e docs/development/mac-build.md.'
  },
  'ru-RU': {
    brand: 'JideCards · 记得闪卡',
    tagline: 'Помнить каждый день — JideCards.',
    subtitle: 'Простое приложение для карточек, совместимое с Anki. Доступно на HarmonyOS; скоро на iOS и Android.',
    intro: 'JideCards сочетает нативный интерфейс ArkTS/ArkUI с зафиксированным ядром Anki Rust для хранения, шаблонов, планирования и синхронизации. Поддерживает FSRS 6, двусторонние ссылки, собственное стекло, автоозвучивание Xiaoyi при перевороте, кисти Huawei, 3D-дворец памяти и синхронизацию AnkiWeb, Huawei Cloud и LAN.',
    downloadCta: 'Скачать в AppGallery',
    sourceLabel: 'Текущая версия исходников',
    crossPlatform: 'Версия для HarmonyOS уже доступна. iOS, iPadOS и Android ожидаются до 15 января 2027 года.',
    disclaimer: 'JideCards — независимый проект с открытым исходным кодом, не связанный с Ankitects, AnkiWeb или AnkiDroid.',
    sections: {
      steps: 'Начало работы',
      scenarios: 'Сценарии',
      screenshots: 'Снимки экрана (26.12.17.22)',
      features: 'Возможности',
      jide: 'Встроенный помощник JIDE',
      architecture: 'Нативный UI, настоящее ядро Anki',
      topics: 'Статьи и руководства',
      faq: 'Частые вопросы',
      source: 'Исходный код и лицензия',
      language: 'Язык'
    },
    steps: [
      ['Импортируйте или создайте колоду', 'Перенесите существующие колоды .apkg вместе с медиафайлами или начните с нуля.'],
      ['Сначала вспомните, затем оцените', 'Откройте ответ и оцените результат — FSRS рассчитает дату следующего повторения.'],
      ['Продолжайте на других устройствах', 'Синхронизация через AnkiWeb, резервные копии Huawei Cloud или прямое LAN-подключение.']
    ],
    scenarios: [
      ['Словарь', 'Слова и примеры на лицевой стороне, перевод на обороте, ввод ответа и импорт APKG.'],
      ['Понятия и формулы', 'Разбивайте материал на чёткие вопросы или скрывайте области на схемах и картах.'],
      ['Интервальное повторение', 'Активное припоминание и точное расписание FSRS 6.']
    ],
    screenshots: [
      ['01-jidecards', 'Нативная HarmonyOS, полное ядро Anki', 'Свои шаблоны карточек для слов, стихов и формул в одной базе.'],
      ['02-fsrs6', 'Алгоритм FSRS 6', 'Вычисляет интервал повторения на основе истории и оценки.'],
      ['03-note-links', 'Двусторонние ссылки', 'Переход от примеров к формулам и обратно.'],
      ['04-glass', 'Собственный стеклянный материал', 'Настройка размытия и прозрачности модулей, кнопок и окон.'],
      ['05-xiaoyi-tts', 'Озвучивание Xiaoyi и TTS', 'Авточтение при смене стороны и генерация аудио при создании карт.'],
      ['06-huawei-brushes', 'Нативные кисти Huawei', 'Рукописные пометки прямо на карточке с синхронным масштабированием.'],
      ['07-memory-palace', '3D-дворец памяти', 'Привязка карточек к точкам в трёхмерной сцене.'],
      ['08-sync', 'Синхронизация и бэкап', 'AnkiWeb и полные резервные копии в Huawei Cloud.']
    ],
    features: [
      ['Планирование', 'Anki 26.05 Core, FSRS 6 с оптимизацией, 4 или 2 кнопки оценки, отмена/повтор.'],
      ['Форматы карточек', 'Вопрос/ответ, пропуски, ввод ответа, скрытие областей; MathJax, mhchem, MathML.'],
      ['Голос и перо', 'Авточтение Xiaoyi, TTS, нативные кисти Huawei.'],
      ['Ссылки и 3D-дворец', 'Двусторонние ссылки, 3D-дворец памяти, дополнение для Anki Desktop.'],
      ['Темы и стекло', 'Стекло и плоский стиль, 7 тем, свои цвета и обои.'],
      ['Синхронизация', 'AnkiWeb, свой сервер, Huawei Cloud, экспериментальный LAN-sync.'],
      ['Импорт и экспорт', '.apkg / .colpkg, CSV / TSV / TXT, экспорт текста.'],
      ['12 локалей', 'Китайский (упр./трад.), английский (US/UK), IT, JA, VI, KO, RU, DE, FR.']
    ],
    jideText: 'Обсуждайте обучение, читайте документы и создавайте карточки естественным языком. Все изменения сохраняются только после подтверждения черновика (скрыт по умолчанию).',
    archText: 'Нативный UI на ArkTS / ArkUI, ядро Anki Rust через C ABI и Node-API, отображение карточек через Web-компоненты.',
    topics: [
      ['Ядро Anki и FSRS', 'https://jidecards.com/guides/anki-core-vs-wrapper/'],
      ['Двусторонние ссылки', 'https://jidecards.com/features/bi-directional-links/'],
      ['3D-дворец памяти', 'https://jidecards.com/ecosystem/memory-palace/'],
      ['JIDE, TTS и кисти', 'https://jidecards.com/features/jide-ai-and-native/'],
      ['Сценарии учёбы', 'https://jidecards.com/use-cases/'],
      ['Загрузки', 'https://jidecards.com/download/']
    ],
    faq: [
      ['Какие устройства поддерживаются?', 'Смартфоны, планшеты и ПК на HarmonyOS NEXT (API 21 и выше).'],
      ['Можно ли перенести свои колоды Anki?', 'Да, через импорт .apkg или синхронизацию AnkiWeb.'],
      ['Это бесплатно и с открытым кодом?', 'Да, лицензия AGPL-3.0-or-later на GitHub, Gitee и GitCode.']
    ],
    footerDev: 'Разрабатывается и поддерживается независимо: 可塑性天赋 (wuweiyouzuoju).',
    backToGuide: 'Полная документация (китайский)',
    readmeLinks: {
      appgallery: 'AppGallery',
      website: 'Сайт',
      download: 'Загрузки',
      guide: 'Руководство',
      docs: 'Документация',
      changelog: 'Изменения',
      issues: 'Issues'
    },
    buildTitle: 'Сборка из исходников',
    buildIntro: 'Rust-бэкенд использует Anki 26.05 (e64c6b1). Требуются DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x и Rust 1.92.0. Подробности в README.md и docs/development/mac-build.md.'
  },
  'vi-VN': {
    brand: 'JideCards · 记得闪卡',
    tagline: 'Ghi nhớ mỗi ngày — JideCards.',
    subtitle: 'Ứng dụng flashcard đơn giản, tương thích Anki. Đã có trên HarmonyOS; sắp ra mắt trên iOS & Android.',
    intro: 'JideCards kết hợp giao diện ArkTS/ArkUI gốc với nhân Anki Rust cho lưu trữ, hiển thị mẫu thẻ, lập lịch và đồng bộ. Hỗ trợ FSRS 6, liên kết hai chiều, chất liệu kính tự phát triển, đọc tự động Xiaoyi khi lật thẻ, bút gốc Huawei, Cung điện trí nhớ 3D cùng đồng bộ AnkiWeb, Huawei Cloud và LAN.',
    downloadCta: 'Tải miễn phí trên AppGallery',
    sourceLabel: 'Phiên bản mã nguồn hiện tại',
    crossPlatform: 'Bản HarmonyOS đã sẵn sàng. Phiên bản iOS, iPadOS và Android dự kiến ra mắt trước ngày 15/01/2027.',
    disclaimer: 'JideCards là dự án mã nguồn mở độc lập, không liên kết với Ankitects, AnkiWeb hay AnkiDroid.',
    sections: {
      steps: 'Bắt đầu',
      scenarios: 'Trường hợp sử dụng',
      screenshots: 'Ảnh chụp (26.12.17.22)',
      features: 'Tính năng',
      jide: 'Trợ lý JIDE tích hợp',
      architecture: 'Giao diện gốc HarmonyOS, nhân Anki thực',
      topics: 'Chủ đề & hướng dẫn',
      faq: 'Câu hỏi thường gặp',
      source: 'Mã nguồn & giấy phép',
      language: 'Ngôn ngữ'
    },
    steps: [
      ['Nhập hoặc tạo bộ thẻ', 'Nhập file .apkg có sẵn kèm media hoặc tự tạo bộ thẻ mới.'],
      ['Tự nhớ trước, chấm điểm sau', 'Lật đáp án và đánh giá mức độ nhớ; FSRS sẽ sắp xếp lịch ôn tiếp theo.'],
      ['Học tiếp trên nhiều thiết bị', 'Đồng bộ qua AnkiWeb, sao lưu Huawei Cloud hoặc ghép nối LAN trực tiếp.']
    ],
    scenarios: [
      ['Học từ vựng', 'Từ mới và ví dụ ở mặt trước, nghĩa ở mặt sau, hỗ trợ nhập đáp án và nhập APKG.'],
      ['Khái niệm & công thức', 'Chia nhỏ kiến thức thành thẻ hỏi đáp hoặc che vùng trên sơ đồ và bản đồ.'],
      ['Ôn tập ngắt quãng', 'Chủ động hồi tưởng trước khi lật thẻ cùng lịch ôn FSRS 6.']
    ],
    screenshots: [
      ['01-jidecards', 'HarmonyOS gốc, đầy đủ nhân Anki', 'Hỗ trợ mẫu thẻ tùy chỉnh cho từ vựng, thơ ca và công thức toán học.'],
      ['02-fsrs6', 'Thuật toán FSRS 6', 'Tính toán khoảng cách ôn tiếp theo từ lịch sử học và điểm đánh giá.'],
      ['03-note-links', 'Liên kết hai chiều', 'Chuyển từ ví dụ sang công thức tham chiếu và ngược lại.'],
      ['04-glass', 'Chất liệu kính tự phát triển', 'Chỉnh độ mờ và độ trong suốt riêng cho mô-đun, nút và hộp thoại.'],
      ['05-xiaoyi-tts', 'Đọc Xiaoyi & tạo giọng TTS', 'Tự động đọc khi lật thẻ và tạo file âm thanh khi soạn thẻ.'],
      ['06-huawei-brushes', 'Bút gốc Huawei', 'Viết trực tiếp lên thẻ trên thiết bị hỗ trợ, phóng to đồng bộ nét bút.'],
      ['07-memory-palace', 'Cung điện trí nhớ 3D', 'Gắn thẻ với vị trí trong không gian 3D và chạm để xem nhanh.'],
      ['08-sync', 'Đồng bộ & sao lưu', 'AnkiWeb và sao lưu toàn bộ thư viện lên Huawei Cloud.']
    ],
    features: [
      ['Lập lịch ôn', 'Anki 26.05 Core, FSRS 6 tối ưu tham số, chấm 4 hoặc 2 nút, hoàn tác/làm lại.'],
      ['Định dạng thẻ', 'Cơ bản, điền khuyết, nhập đáp án, che ảnh; ảnh, âm thanh, MathJax, mhchem, MathML.'],
      ['Giọng nói & viết tay', 'Đọc tự động Xiaoyi, tạo TTS, bút gốc Huawei.'],
      ['Liên kết & cung điện 3D', 'Tham chiếu hai chiều, Cung điện 3D, tiện ích mở rộng Anki máy tính.'],
      ['Chủ đề & kính', 'Chất liệu kính và phẳng, 7 chủ đề, màu sắc và hình nền tùy chỉnh.'],
      ['Đồng bộ & sao lưu', 'AnkiWeb, máy chủ riêng, Huawei Cloud, LAN thử nghiệm.'],
      ['Nhập & xuất', '.apkg / .colpkg, CSV / TSV / TXT, xuất văn bản.'],
      ['12 ngôn ngữ', 'Trung (giản/phồn HK/TW), Anh (US/UK), IT, JA, VI, KO, RU, DE, FR.']
    ],
    jideText: 'Trao đổi việc học, đọc tài liệu và soạn thẻ bằng ngôn ngữ tự nhiên. Mọi thay đổi đều tạo bản nháp cần xác nhận trước khi lưu (mặc định ẩn).',
    archText: 'Giao diện gốc ArkTS / ArkUI, nhân Anki Rust qua C ABI và Node-API, hiển thị thẻ bằng thành phần Web.',
    topics: [
      ['Nhân Anki & FSRS', 'https://jidecards.com/guides/anki-core-vs-wrapper/'],
      ['Liên kết hai chiều', 'https://jidecards.com/features/bi-directional-links/'],
      ['Cung điện trí nhớ 3D', 'https://jidecards.com/ecosystem/memory-palace/'],
      ['JIDE, TTS & bút vẽ', 'https://jidecards.com/features/jide-ai-and-native/'],
      ['Kịch bản học tập', 'https://jidecards.com/use-cases/'],
      ['Tải xuống', 'https://jidecards.com/download/']
    ],
    faq: [
      ['Hỗ trợ những thiết bị nào?', 'Điện thoại, máy tính bảng và PC chạy HarmonyOS NEXT (tối thiểu API 21).'],
      ['Có dùng được bộ thẻ Anki cũ không?', 'Có. Nhập trực tiếp file .apkg hoặc đồng bộ bằng tài khoản AnkiWeb.'],
      ['Có miễn phí và mã nguồn mở không?', 'Có, giấy phép AGPL-3.0-or-later trên GitHub, Gitee và GitCode.']
    ],
    footerDev: 'Được phát triển và duy trì độc lập bởi 可塑性天赋 (wuweiyouzuoju).',
    backToGuide: 'Tài liệu đầy đủ (tiếng Trung)',
    readmeLinks: {
      appgallery: 'AppGallery',
      website: 'Trang chủ',
      download: 'Tải xuống',
      guide: 'Hướng dẫn',
      docs: 'Tài liệu',
      changelog: 'Nhật ký',
      issues: 'Issues'
    },
    buildTitle: 'Biên dịch từ mã nguồn',
    buildIntro: 'Backend Rust dùng Anki 26.05 (e64c6b1). Cần DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x và Rust 1.92.0. Xem chi tiết tại README.md và docs/development/mac-build.md.'
  }
};
