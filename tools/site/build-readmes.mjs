// SPDX-License-Identifier: AGPL-3.0-or-later
// Generates README.<locale>.md for all 11 non-default locales aligned with AppLocales.ts.
import JSON5 from 'json5';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_LOCALES, NON_DEFAULT_LOCALES, SITE_TRANSLATIONS } from './i18n.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { app: { versionName: version, versionCode } } = JSON5.parse(await readFile(path.join(root, 'AppScope/app.json5'), 'utf8'));

function langBar(currentCode) {
  return SITE_LOCALES.map(loc => {
    if (loc.code === currentCode) return `<strong>${loc.nativeName}</strong>`;
    return `<a href="${loc.readmeFile}">${loc.nativeName}</a>`;
  }).join(' · ');
}

function renderReadme(loc, t) {
  const shotRows = [];
  for (let i = 0; i < t.screenshots.length; i += 2) {
    const pair = t.screenshots.slice(i, i + 2).map(([slug, title], j) => {
      const num = String(i + j + 1).padStart(2, '0');
      return `    <td align="center" width="50%"><img src="hosting/assets/promo/${loc.code}/${slug}.png" alt="${title}" width="280"><br><sub><b>${num}</b> ${title}</sub></td>`;
    }).join('\n');
    shotRows.push(`  <tr>\n${pair}\n  </tr>`);
  }
  const featureRows = t.features.map(([k, v]) => `| ${k} | ${v} |`).join('\n');
  const topicLines = t.topics.map(([label, href]) => `- [${label}](${href})`).join('\n');
  const stepLines = t.steps.map(([title, body], idx) => `${idx + 1}. **${title}** — ${body}`).join('\n');
  const scenarioLines = t.scenarios.map(([title, body]) => `- **${title}** — ${body}`).join('\n');
  const faqLines = t.faq.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n');

  return `<h1 align="center">${t.brand}</h1>

<p align="center"><strong>${t.tagline}</strong><br>${t.subtitle}</p>

<p align="center">

[![CI](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml)
[![Source ${version}](https://img.shields.io/badge/source-${version}-6750a4.svg)](AppScope/app.json5)
[![HarmonyOS NEXT](https://img.shields.io/badge/platform-HarmonyOS%20NEXT-0a59f7.svg)](https://www.harmonyos.com/)
[![AppGallery](https://img.shields.io/badge/AppGallery-Download-0a59f7.svg)](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue.svg)](LICENSE)

</p>

<p align="center">
  <a href="https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare">${t.readmeLinks.appgallery}</a> ·
  <a href="https://jidecards.com${loc.prefix}/">${t.readmeLinks.website}</a> ·
  <a href="https://jidecards.com/download/">${t.readmeLinks.download}</a> ·
  <a href="https://jidecards.com/guides/harmonyos-anki/">${t.readmeLinks.guide}</a> ·
  <a href="docs/README.md">${t.readmeLinks.docs}</a> ·
  <a href="CHANGELOG.md">${t.readmeLinks.changelog}</a> ·
  <a href="https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/issues">${t.readmeLinks.issues}</a>
</p>

<p align="center">${langBar(loc.code)}</p>

<p align="center"><img src="hosting/assets/promo/${loc.code}/desktop-01-jidecards.png" alt="JideCards" width="760"></p>

${t.intro}

**${t.sourceLabel}: ${version} (versionCode ${versionCode})** · [${version}](docs/releases/${version}.md)

- ${t.crossPlatform}

> ${t.disclaimer}

## ${t.sections.screenshots}

<table>
${shotRows.join('\n')}
</table>

## ${t.sections.steps}

${stepLines}

## ${t.sections.scenarios}

${scenarioLines}

## ${t.sections.features}

| Area | Details |
| --- | --- |
${featureRows}

## ${t.sections.jide}

${t.jideText}

## ${t.sections.architecture}

${t.archText}

## ${t.sections.topics}

${topicLines}

## ${t.sections.faq}

${faqLines}

## ${t.buildTitle}

${t.buildIntro}

- [${t.backToGuide}](README.md) · [docs/README.md](docs/README.md) · [LICENSE](LICENSE)

## ${t.sections.source}

AGPL-3.0-or-later · ${t.footerDev}
`;
}

for (const loc of NON_DEFAULT_LOCALES) {
  const t = SITE_TRANSLATIONS[loc.code];
  if (!t) continue;
  await writeFile(path.join(root, loc.readmeFile), renderReadme(loc, t), 'utf8');
}
console.log(`Generated ${NON_DEFAULT_LOCALES.length} localized README files.`);
