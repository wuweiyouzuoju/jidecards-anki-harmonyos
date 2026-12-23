// SPDX-License-Identifier: AGPL-3.0-or-later
import { SITE_LOCALES, NON_DEFAULT_LOCALES, SITE_TRANSLATIONS } from './i18n.mjs';
import { esc, icon, arrow } from './layout.mjs';

const RATING_LABELS = {
  'zh-HK': ['忘記', '困難', '良好', '簡單'],
  'zh-TW': ['忘記', '困難', '良好', '簡單'],
  'en-US': ['Again', 'Hard', 'Good', 'Easy'],
  'en-GB': ['Again', 'Hard', 'Good', 'Easy'],
  'ja-JP': ['やり直し', '難しい', '正解', '簡単'],
  'ko-KR': ['다시', '어려움', '알맞음', '쉬움'],
  'de-DE': ['Nochmal', 'Schwer', 'Gut', 'Einfach'],
  'fr-FR': ['À revoir', 'Difficile', 'Bien', 'Facile'],
  'it-IT': ['Ripeti', 'Difficile', 'Bene', 'Facile'],
  'ru-RU': ['Снова', 'Трудно', 'Хорошо', 'Легко'],
  'vi-VN': ['Học lại', 'Khó', 'Tốt', 'Dễ']
};

const SAMPLE_CARD = {
  'zh-HK': { label: '試翻一張詞彙卡', front: 'recall', back: '回想，回憶起', open: '翻看釋義', close: '收起釋義' },
  'zh-TW': { label: '試翻一張詞彙卡', front: 'recall', back: '回想，回憶起', open: '翻看釋義', close: '收起釋義' },
  'en-US': { label: 'Try flipping a card', front: 'recall', back: 'to bring back to mind', open: 'Show answer', close: 'Hide answer' },
  'en-GB': { label: 'Try flipping a card', front: 'recall', back: 'to bring back to mind', open: 'Show answer', close: 'Hide answer' },
  'ja-JP': { label: 'カードをめくる', front: 'recall', back: '思い出す、記憶を呼び起こす', open: '答えを見る', close: '閉じる' },
  'ko-KR': { label: '카드 뒤집어 보기', front: 'recall', back: '떠올리다, 기억해 내다', open: '정답 보기', close: '닫기' },
  'de-DE': { label: 'Karte umdrehen', front: 'recall', back: 'sich erinnern, abrufen', open: 'Antwort zeigen', close: 'Ausblenden' },
  'fr-FR': { label: 'Retourner la carte', front: 'recall', back: 'se souvenir, se rappeler', open: 'Voir la réponse', close: 'Masquer' },
  'it-IT': { label: 'Gira la carta', front: 'recall', back: 'ricordare, richiamare', open: 'Mostra risposta', close: 'Nascondi' },
  'ru-RU': { label: 'Перевернуть карту', front: 'recall', back: 'вспоминать, воспроизводить', open: 'Показать ответ', close: 'Скрыть' },
  'vi-VN': { label: 'Lật thử thẻ', front: 'recall', back: 'nhớ lại, hồi tưởng', open: 'Xem đáp án', close: 'Ẩn đáp án' }
};

function hreflangLinks(siteUrl) {
  const links = SITE_LOCALES.map(loc =>
    `  <link rel="alternate" hreflang="${esc(loc.htmlLang)}" href="${siteUrl}${loc.prefix}/">`
  );
  links.push(`  <link rel="alternate" hreflang="x-default" href="${siteUrl}/">`);
  return links.join('\n');
}

function langLinks(currentCode) {
  return SITE_LOCALES.map(loc => {
    const href = `/?lang=${encodeURIComponent(loc.code)}`;
    if (loc.code === currentCode) return `<span aria-current="page">${esc(loc.nativeName)}</span>`;
    return `<a href="${href}">${esc(loc.nativeName)}</a>`;
  }).join('');
}

function figureCard(item, code) {
  const [slug, title, caption] = item;
  const src = `/assets/promo/${code}/${slug}.png`;
  return `<figure class="product-media"><a href="${src}" aria-label="${esc(title)}"><img src="${src}" alt="${esc(title)}. ${esc(caption)}" width="1080" height="1920" loading="lazy" decoding="async"></a><figcaption><strong>${esc(title)}</strong><p>${esc(caption)}</p></figcaption></figure>`;
}

export function renderLocalizedHomePages(content) {
  const { work, origin, assets, repositories } = content;
  const siteUrl = origin || 'https://jidecards.com';
  const version = work.sourceVersion;
  const market = work.marketplace;
  const repo = work.repository;
  const logoSrc = `${work.brand.logo}?v=${assets.logo}`;
  const cssHref = `/styles.css?v=${assets.css}`;
  const groupKinds = ['review', 'edit', 'sync', 'package', 'chart', 'theme', 'keyboard', 'globe'];
  const repoLinks = repositories.map(item => `<a href="${esc(item.url)}">${esc(item.name)} ${arrow}</a>`).join('');
  const stackMeta = [
    ['ArkTS / ArkUI', 'UI'],
    ['C ABI · Node-API', 'Bridge'],
    ['Anki Rust Core', 'Engine']
  ];

  const files = {};
  for (const loc of NON_DEFAULT_LOCALES) {
    const t = SITE_TRANSLATIONS[loc.code];
    if (!t) continue;
    const canonical = `${siteUrl}${loc.prefix}/`;
    const shortBrand = t.brand.split(' · ')[0];
    const ratings = RATING_LABELS[loc.code] || ['Again', 'Hard', 'Good', 'Easy'];
    const sample = SAMPLE_CARD[loc.code] || SAMPLE_CARD['en-US'];

    const structured = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'JideCards',
      alternateName: '记得闪卡',
      applicationCategory: 'EducationalApplication',
      operatingSystem: work.platform,
      inLanguage: loc.htmlLang,
      softwareVersion: version,
      url: canonical,
      downloadUrl: market.url,
      description: t.intro,
      isAccessibleForFree: true,
      license: 'https://spdx.org/licenses/AGPL-3.0-or-later.html'
    };

    const heroShot = t.screenshots[0];
    const railShots = t.screenshots.slice(1);
    const stepsHtml = t.steps.map(([title, body], idx) =>
      `<li><span class="step-number" aria-hidden="true">${idx + 1}</span><h3>${esc(title)}</h3><p>${esc(body)}</p></li>`
    ).join('');
    const casesHtml = t.scenarios.map(([title, body]) =>
      `<article><h3>${esc(title)}</h3><p>${esc(body)}</p></article>`
    ).join('');
    const groupsHtml = t.features.map(([title, body], idx) =>
      `<article class="capability"><span class="feature-icon">${icon(groupKinds[idx] || 'cards')}</span><div><h3>${esc(title)}</h3><p>${esc(body)}</p></div></article>`
    ).join('');
    const topicHtml = t.topics.map(([label, href]) =>
      `<a class="text-link" href="${esc(href)}">${esc(label)} <span aria-hidden="true">→</span></a>`
    ).join('');
    const stackHtml = stackMeta.map(([name, role]) => `<li><strong>${esc(name)}</strong><span>${esc(role)}</span></li>`).join('');
    const faqHtml = t.faq.map(([q, a]) =>
      `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`
    ).join('');
    const navLinks = [
      ['/works/jidecards/', t.sections.features],
      ['/guides/harmonyos-anki/', t.readmeLinks.guide],
      ['/releases/', t.readmeLinks.changelog],
      ['/developers/', t.readmeLinks.docs]
    ].map(([href, label]) => `<a href="${href}">${esc(label)}</a>`).join('');

    files[`${loc.code}/index.html`] = `<!doctype html>
<html lang="${esc(loc.htmlLang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(t.brand)} — ${esc(t.tagline)}</title>
  <meta name="description" content="${esc(t.subtitle)}">
  <meta name="theme-color" content="#f8f7fd">
  <link rel="canonical" href="${canonical}">
${hreflangLinks(siteUrl)}
  <link rel="icon" href="/favicon.ico?v=${assets.logo}" sizes="16x16 32x32 48x48">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=${assets.logo}">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=${assets.logo}">
  <link rel="stylesheet" href="${cssHref}">
  <script type="application/ld+json">${JSON.stringify(structured).replace(/</g, '\\u003c')}</script>
</head>
<body>
  <a class="skip-link" href="#content">Skip to content</a>
  <header class="site-header"><nav class="nav shell" aria-label="Main navigation">
    <a class="brand" href="${loc.prefix}/"><img class="brand-logo" src="${logoSrc}" alt="JideCards Logo" width="38" height="38"><span><strong>${esc(shortBrand)}</strong><small>jidecards</small></span></a>
    <div class="nav-links">${navLinks}</div>
    <a class="nav-download" href="${esc(market.url)}">${esc(t.readmeLinks.download)} ${arrow}</a>
    <details class="mobile-nav"><summary><span aria-hidden="true">☰</span><span>Menu</span></summary><div>${navLinks}<a href="${esc(market.url)}">${esc(t.downloadCta)} ${arrow}</a></div></details>
  </nav></header>

  <main id="content" class="shell home">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow"><span class="release-dot"></span> ${esc(work.platform)} · AGPL-3.0</p>
        <h1 id="hero-title">${esc(shortBrand)}<span>${esc(t.tagline)}</span></h1>
        <p class="hero-description">${esc(t.intro)}</p>
        <p><a href="/download/">${esc(t.crossPlatform)}</a></p>
        <div class="actions"><a class="button" href="${esc(market.url)}">${esc(t.downloadCta)} ${arrow}</a></div>
        <p class="download-meta">${esc(t.sourceLabel)} ${esc(version)} · ${esc(work.platform)}</p>
      </div>
      <div class="hero-visual">
        ${figureCard(heroShot, loc.code)}
        <details class="sample-card">
          <summary><img class="hero-logo" src="${logoSrc}" alt="JideCards Logo" width="56" height="56"><span class="sample-label">${esc(sample.label)}</span><strong lang="en">${esc(sample.front)}</strong><span class="sample-action"><span class="sample-open">${esc(sample.open)}</span><span class="sample-close">${esc(sample.close)}</span></span></summary>
          <div class="sample-answer"><p>${esc(sample.back)}</p><ul class="rating-row">${ratings.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
        </details>
      </div>
    </section>

    <ul class="fact-strip">
      <li><strong>0</strong><span>${esc(market.name)}</span></li>
      <li><strong>${esc(work.license)}</strong><span>GitHub · Gitee · GitCode</span></li>
      <li><strong>12</strong><span>${esc(t.sections.language)}</span></li>
      <li><strong>APKG · AnkiWeb</strong><span>Anki 26.05 Core</span></li>
    </ul>

    <section class="home-section" id="steps"><div class="section-heading"><h2>${esc(t.sections.steps)}</h2><a class="text-link" href="/works/jidecards/">${esc(t.sections.features)} <span aria-hidden="true">→</span></a></div>
      <ol class="step-list">${stepsHtml}</ol>
    </section>

    <section class="home-section"><div class="section-heading"><h2>${esc(t.sections.topics)}</h2></div><div class="repository-links">${topicHtml}</div></section>

    <section class="home-section band" id="screenshots"><div class="section-heading"><div><h2>${esc(t.sections.screenshots)}</h2></div><a class="text-link" href="/works/jidecards/#screenshots">${esc(t.readmeLinks.website)} <span aria-hidden="true">→</span></a></div>
      <div class="poster-rail" role="region" aria-label="${esc(t.sections.screenshots)}" tabindex="0">${railShots.map(item => figureCard(item, loc.code)).join('\n')}</div>
    </section>

    <section class="home-section" id="use-cases"><div class="section-heading"><h2>${esc(t.sections.scenarios)}</h2></div>
      <div class="case-grid">${casesHtml}</div>
    </section>

    <section class="home-section" id="capabilities"><div class="section-heading"><h2>${esc(t.sections.features)}</h2><a class="text-link" href="/works/jidecards/technical/">${esc(t.backToGuide)} <span aria-hidden="true">→</span></a></div>
      <div class="capability-grid">${groupsHtml}</div>
    </section>

    <section class="home-section assistant" id="jide"><div><p class="eyebrow">JIDE</p><h2>${esc(t.sections.jide)}</h2><p>${esc(t.jideText)}</p></div>
      <p class="note">${esc(t.disclaimer)}</p>
    </section>

    <section class="home-section" id="native"><div class="section-heading"><h2>${esc(t.sections.architecture)}</h2></div>
      <p class="section-lede">${esc(t.archText)}</p>
      <ol class="stack-list">${stackHtml}</ol>
    </section>

    <section class="launch-band home-section" id="source-update">
      <div><p class="eyebrow">${esc(version)}</p><h2>${esc(t.sourceLabel)}</h2></div>
      <a class="button secondary" href="/releases/">${esc(t.readmeLinks.changelog)}</a>
    </section>

    <section class="home-section block-layout" id="questions"><h2>${esc(t.sections.faq)}</h2><div class="faq">${faqHtml}</div></section>

    <section class="home-section open-source" id="open-source"><div><h2>${esc(t.sections.source)}</h2><p>${esc(t.buildIntro)}</p></div><div class="repository-links">${repoLinks}<a href="/developers/">${esc(t.readmeLinks.docs)}</a><a href="${esc(repo)}/issues">${esc(t.readmeLinks.issues)} ${arrow}</a></div></section>
  </main>

  <footer class="footer"><div class="shell"><div class="footer-grid">
    <div class="footer-brand"><a class="brand" href="${loc.prefix}/"><img class="brand-logo" src="${logoSrc}" alt="JideCards Logo" width="38" height="38"><span><strong>${esc(shortBrand)}</strong><small>JideCards</small></span></a><p>${esc(work.platform)}</p><p>${esc(version)}</p></div>
    <nav aria-label="${esc(t.sections.language)}" style="grid-column:span 2"><h2>${esc(t.sections.language)}</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px 16px;width:100%">${langLinks(loc.code)}</div></nav>
    <nav aria-label="${esc(t.sections.source)}"><h2>${esc(t.sections.source)}</h2>${repoLinks}<a href="/developers/">${esc(t.readmeLinks.docs)}</a><a href="/releases/">${esc(t.readmeLinks.changelog)}</a></nav>
  </div><div class="footer-bottom"><p>${esc(t.footerDev)} · ${esc(t.disclaimer)}</p><a href="/?lang=zh-Hans">简体中文</a></div></div></footer>
</body>
</html>
`;
  }
  return files;
}
