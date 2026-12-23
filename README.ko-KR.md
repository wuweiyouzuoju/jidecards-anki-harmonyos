<h1 align="center">JideCards · 记得闪卡</h1>

<p align="center"><strong>매일 기억하세요, JideCards.</strong><br>Anki 덱과 호환되는 간편한 플래시카드 앱. HarmonyOS 지원, iOS·Android 곧 출시 예정.</p>

<p align="center">

[![CI](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml)
[![Source 26.12.20.15](https://img.shields.io/badge/source-26.12.20.15-6750a4.svg)](AppScope/app.json5)
[![HarmonyOS NEXT](https://img.shields.io/badge/platform-HarmonyOS%20NEXT-0a59f7.svg)](https://www.harmonyos.com/)
[![AppGallery](https://img.shields.io/badge/AppGallery-Download-0a59f7.svg)](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue.svg)](LICENSE)

</p>

<p align="center">
  <a href="https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare">AppGallery</a> ·
  <a href="https://jidecards.com/ko-KR/">웹사이트</a> ·
  <a href="https://jidecards.com/download/">다운로드</a> ·
  <a href="https://jidecards.com/guides/harmonyos-anki/">가이드</a> ·
  <a href="docs/README.md">문서</a> ·
  <a href="CHANGELOG.md">변경 로그</a> ·
  <a href="https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/issues">Issues</a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.zh-HK.md">繁體中文（香港）</a> · <a href="README.zh-TW.md">繁體中文（台灣）</a> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.en-US.md">English (US)</a> · <a href="README.it-IT.md">Italiano</a> · <a href="README.ja-JP.md">日本語</a> · <a href="README.vi-VN.md">Tiếng Việt</a> · <strong>한국어</strong> · <a href="README.ru-RU.md">Русский</a> · <a href="README.de-DE.md">Deutsch</a> · <a href="README.fr-FR.md">Français</a></p>

<p align="center"><img src="hosting/assets/jidecards-26.12.17.22-desktop-01-jidecards.png" alt="JideCards" width="760"></p>

JideCards는 네이티브 ArkTS/ArkUI로 인터페이스를 구축하고, 저장·템플릿 렌더링·스케줄링·동기화에 고정 버전 Anki Rust Core를 사용합니다. FSRS 6, 양방향 링크, 자체 유리 재질, 샤오이 자동 읽기, 화웨이 네이티브 브러시, 3D 기억의 궁전 및 AnkiWeb/Huawei Cloud/LAN 동기화를 지원합니다.

**현재 소스 버전: 26.12.20.15 (versionCode 3173)**

- **26.12.20.15 업데이트**: 샤오이 읽기에 "넘김 시 자동 읽기"가 추가되어 카드를 뒤집거나 전환할 때마다 현재 면을 자동으로 읽어 줍니다.
- HarmonyOS 버전은 지금 이용 가능하며, iOS·iPadOS·Android 버전은 2027년 1월 15일 이전 출시 예정입니다.

> JideCards는 독립 오픈소스 프로젝트이며 Ankitects, AnkiWeb 또는 AnkiDroid와 무관합니다.

## 화면 (26.12.17.22)

<table>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-01-jidecards.png" alt="HarmonyOS 네이티브, 전체 Anki 코어" width="280"><br><sub><b>01</b> HarmonyOS 네이티브, 전체 Anki 코어</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-02-fsrs6.png" alt="FSRS 6 기억 알고리즘" width="280"><br><sub><b>02</b> FSRS 6 기억 알고리즘</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-03-note-links.png" alt="양방향 링크" width="280"><br><sub><b>03</b> 양방향 링크</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-04-glass.png" alt="자체 유리 재질" width="280"><br><sub><b>04</b> 자체 유리 재질</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-05-xiaoyi-tts.png" alt="샤오이 읽기 및 TTS 생성" width="280"><br><sub><b>05</b> 샤오이 읽기 및 TTS 생성</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-06-huawei-brushes.png" alt="화웨이 네이티브 브러시" width="280"><br><sub><b>06</b> 화웨이 네이티브 브러시</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-07-memory-palace.png" alt="기억의 궁전 (3D)" width="280"><br><sub><b>07</b> 기억의 궁전 (3D)</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-08-sync.png" alt="동기화 및 백업" width="280"><br><sub><b>08</b> 동기화 및 백업</sub></td>
  </tr>
</table>

## 시작하기

1. **덱 가져오기 또는 생성** — 기존 Anki 덱(.apkg)을 단어·예문·미디어와 함께 그대로 가져오거나 새로 만들 수 있습니다.
2. **먼저 떠올리고 평가** — 답을 확인한 뒤 기억 수준을 선택하면 FSRS가 다음 복습 시점을 자동으로 계산합니다.
3. **여러 기기에서 이어서 학습** — AnkiWeb 동기화, Huawei Cloud 백업, 기기 직접 연결로 진도를 유지합니다.

## 활용

- **단어 암기** — 앞면에 단어와 예문, 뒷면에 뜻을 배치하고 타이핑 연습 및 APKG 가져오기를 지원합니다.
- **개념·공식 정리** — 핵심 개념을 독립 카드로 나누고 도표·지도는 이미지 가리기로 학습합니다.
- **간격 반복** — 답을 보기 전에 스스로 떠올리고 FSRS 6 스케줄링으로 효율적으로 복습합니다.

## 기능

| Area | Details |
| --- | --- |
| 복습·스케줄링 | Anki 26.05 Core, FSRS 6 최적화, 4버튼/2버튼 평가, 실행 취소/다시 실행, 숨기기 및 일시 정지. |
| 카드 형식 | 기본, 빈칸 채우기, 입력 답변, 이미지 가리기; 이미지·오디오·MathJax·mhchem·MathML. |
| 음성·필기 | 샤오이 자동 읽기, TTS 생성, 화웨이 네이티브 브러시 필기. |
| 링크·3D 궁전 | 양방향 노트 참조, 3D 기억의 궁전, Anki 데스크톱 애드온. |
| 테마·유리 | 유리/플랫 재질, 7개 프리셋 테마, 사용자 지정 색상 및 배경화면. |
| 동기화·백업 | AnkiWeb, 사용자 지정 서버, Huawei Cloud 백업, LAN 직접 연결(실험). |
| 가져오기/내보내기 | .apkg / .colpkg, CSV / TSV / TXT, 텍스트 내보내기. |
| 12개 로케일 | 중국어 간/번체(HK/TW), 영어(US/UK), IT, JA, VI, KO, RU, DE, FR. |

## JIDE 인앱 어시스턴트

자연어로 학습 상담, 자료 읽기, 카드 관리를 돕습니다. 모든 변경은 편집 가능한 초안을 먼저 생성하며 확인 후에만 저장됩니다(기본 숨김).

## 네이티브 UI, 진짜 Anki 코어

UI는 ArkTS / ArkUI로, 핵심 엔진은 C ABI와 Node-API를 통해 Anki Rust Core로 연결됩니다.

## 주제 및 가이드

- [Anki 코어와 FSRS](https://jidecards.com/guides/anki-core-vs-wrapper/)
- [양방향 링크](https://jidecards.com/features/bi-directional-links/)
- [3D 기억의 궁전](https://jidecards.com/ecosystem/memory-palace/)
- [JIDE·음성·필기](https://jidecards.com/features/jide-ai-and-native/)
- [학습 활용 사례](https://jidecards.com/use-cases/)
- [다운로드](https://jidecards.com/download/)

## 자주 묻는 질문

### 어떤 기기를 지원하나요?

HarmonyOS NEXT 휴대폰, 태블릿, PC(API 21 이상)를 지원합니다.

### 기존 Anki 덱을 쓸 수 있나요?

네. .apkg 가져오기나 AnkiWeb 동기화로 그대로 이어서 학습할 수 있습니다.

### 무료 오픈소스인가요?

네. AGPL-3.0-or-later 라이선스로 GitHub, Gitee, GitCode에 공개되어 있습니다.

## 소스에서 빌드

Rust 백엔드는 Anki 26.05(e64c6b1)에 고정되어 있으며 DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x, Rust 1.92.0이 필요합니다. 자세한 내용은 README.md 및 docs/development/mac-build.md를 참고하세요.

- [전체 문서(중국어)](README.md) · [docs/README.md](docs/README.md) · [LICENSE](LICENSE)

## 소스 코드 및 라이선스

AGPL-3.0-or-later · 可塑性天赋(wuweiyouzuoju)가 단독 개발 및 유지보수합니다.
