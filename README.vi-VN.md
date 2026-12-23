<h1 align="center">JideCards · 记得闪卡</h1>

<p align="center"><strong>Ghi nhớ mỗi ngày — JideCards.</strong><br>Ứng dụng flashcard đơn giản, tương thích Anki. Đã có trên HarmonyOS; sắp ra mắt trên iOS & Android.</p>

<p align="center">

[![CI](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml)
[![Source 26.12.20.15](https://img.shields.io/badge/source-26.12.20.15-6750a4.svg)](AppScope/app.json5)
[![HarmonyOS NEXT](https://img.shields.io/badge/platform-HarmonyOS%20NEXT-0a59f7.svg)](https://www.harmonyos.com/)
[![AppGallery](https://img.shields.io/badge/AppGallery-Download-0a59f7.svg)](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue.svg)](LICENSE)

</p>

<p align="center">
  <a href="https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare">AppGallery</a> ·
  <a href="https://jidecards.com/vi-VN/">Trang chủ</a> ·
  <a href="https://jidecards.com/download/">Tải xuống</a> ·
  <a href="https://jidecards.com/guides/harmonyos-anki/">Hướng dẫn</a> ·
  <a href="docs/README.md">Tài liệu</a> ·
  <a href="CHANGELOG.md">Nhật ký</a> ·
  <a href="https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/issues">Issues</a>
</p>

<p align="center"><a href="README.md">简体中文</a> · <a href="README.zh-HK.md">繁體中文（香港）</a> · <a href="README.zh-TW.md">繁體中文（台灣）</a> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.en-US.md">English (US)</a> · <a href="README.it-IT.md">Italiano</a> · <a href="README.ja-JP.md">日本語</a> · <strong>Tiếng Việt</strong> · <a href="README.ko-KR.md">한국어</a> · <a href="README.ru-RU.md">Русский</a> · <a href="README.de-DE.md">Deutsch</a> · <a href="README.fr-FR.md">Français</a></p>

<p align="center"><img src="hosting/assets/jidecards-26.12.17.22-desktop-01-jidecards.png" alt="JideCards" width="760"></p>

JideCards kết hợp giao diện ArkTS/ArkUI gốc với nhân Anki Rust cho lưu trữ, hiển thị mẫu thẻ, lập lịch và đồng bộ. Hỗ trợ FSRS 6, liên kết hai chiều, chất liệu kính tự phát triển, đọc tự động Xiaoyi khi lật thẻ, bút gốc Huawei, Cung điện trí nhớ 3D cùng đồng bộ AnkiWeb, Huawei Cloud và LAN.

**Phiên bản mã nguồn hiện tại: 26.12.20.15 (versionCode 3173)**

- **Cập nhật 26.12.20.15**: Đọc Xiaoyi bổ sung chế độ tự động đọc mỗi khi lật hoặc chuyển thẻ.
- Bản HarmonyOS đã sẵn sàng. Phiên bản iOS, iPadOS và Android dự kiến ra mắt trước ngày 15/01/2027.

> JideCards là dự án mã nguồn mở độc lập, không liên kết với Ankitects, AnkiWeb hay AnkiDroid.

## Ảnh chụp (26.12.17.22)

<table>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-01-jidecards.png" alt="HarmonyOS gốc, đầy đủ nhân Anki" width="280"><br><sub><b>01</b> HarmonyOS gốc, đầy đủ nhân Anki</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-02-fsrs6.png" alt="Thuật toán FSRS 6" width="280"><br><sub><b>02</b> Thuật toán FSRS 6</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-03-note-links.png" alt="Liên kết hai chiều" width="280"><br><sub><b>03</b> Liên kết hai chiều</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-04-glass.png" alt="Chất liệu kính tự phát triển" width="280"><br><sub><b>04</b> Chất liệu kính tự phát triển</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-05-xiaoyi-tts.png" alt="Đọc Xiaoyi & tạo giọng TTS" width="280"><br><sub><b>05</b> Đọc Xiaoyi & tạo giọng TTS</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-06-huawei-brushes.png" alt="Bút gốc Huawei" width="280"><br><sub><b>06</b> Bút gốc Huawei</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-07-memory-palace.png" alt="Cung điện trí nhớ 3D" width="280"><br><sub><b>07</b> Cung điện trí nhớ 3D</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-08-sync.png" alt="Đồng bộ & sao lưu" width="280"><br><sub><b>08</b> Đồng bộ & sao lưu</sub></td>
  </tr>
</table>

## Bắt đầu

1. **Nhập hoặc tạo bộ thẻ** — Nhập file .apkg có sẵn kèm media hoặc tự tạo bộ thẻ mới.
2. **Tự nhớ trước, chấm điểm sau** — Lật đáp án và đánh giá mức độ nhớ; FSRS sẽ sắp xếp lịch ôn tiếp theo.
3. **Học tiếp trên nhiều thiết bị** — Đồng bộ qua AnkiWeb, sao lưu Huawei Cloud hoặc ghép nối LAN trực tiếp.

## Trường hợp sử dụng

- **Học từ vựng** — Từ mới và ví dụ ở mặt trước, nghĩa ở mặt sau, hỗ trợ nhập đáp án và nhập APKG.
- **Khái niệm & công thức** — Chia nhỏ kiến thức thành thẻ hỏi đáp hoặc che vùng trên sơ đồ và bản đồ.
- **Ôn tập ngắt quãng** — Chủ động hồi tưởng trước khi lật thẻ cùng lịch ôn FSRS 6.

## Tính năng

| Area | Details |
| --- | --- |
| Lập lịch ôn | Anki 26.05 Core, FSRS 6 tối ưu tham số, chấm 4 hoặc 2 nút, hoàn tác/làm lại. |
| Định dạng thẻ | Cơ bản, điền khuyết, nhập đáp án, che ảnh; ảnh, âm thanh, MathJax, mhchem, MathML. |
| Giọng nói & viết tay | Đọc tự động Xiaoyi, tạo TTS, bút gốc Huawei. |
| Liên kết & cung điện 3D | Tham chiếu hai chiều, Cung điện 3D, tiện ích mở rộng Anki máy tính. |
| Chủ đề & kính | Chất liệu kính và phẳng, 7 chủ đề, màu sắc và hình nền tùy chỉnh. |
| Đồng bộ & sao lưu | AnkiWeb, máy chủ riêng, Huawei Cloud, LAN thử nghiệm. |
| Nhập & xuất | .apkg / .colpkg, CSV / TSV / TXT, xuất văn bản. |
| 12 ngôn ngữ | Trung (giản/phồn HK/TW), Anh (US/UK), IT, JA, VI, KO, RU, DE, FR. |

## Trợ lý JIDE tích hợp

Trao đổi việc học, đọc tài liệu và soạn thẻ bằng ngôn ngữ tự nhiên. Mọi thay đổi đều tạo bản nháp cần xác nhận trước khi lưu (mặc định ẩn).

## Giao diện gốc HarmonyOS, nhân Anki thực

Giao diện gốc ArkTS / ArkUI, nhân Anki Rust qua C ABI và Node-API, hiển thị thẻ bằng thành phần Web.

## Chủ đề & hướng dẫn

- [Nhân Anki & FSRS](https://jidecards.com/guides/anki-core-vs-wrapper/)
- [Liên kết hai chiều](https://jidecards.com/features/bi-directional-links/)
- [Cung điện trí nhớ 3D](https://jidecards.com/ecosystem/memory-palace/)
- [JIDE, TTS & bút vẽ](https://jidecards.com/features/jide-ai-and-native/)
- [Kịch bản học tập](https://jidecards.com/use-cases/)
- [Tải xuống](https://jidecards.com/download/)

## Câu hỏi thường gặp

### Hỗ trợ những thiết bị nào?

Điện thoại, máy tính bảng và PC chạy HarmonyOS NEXT (tối thiểu API 21).

### Có dùng được bộ thẻ Anki cũ không?

Có. Nhập trực tiếp file .apkg hoặc đồng bộ bằng tài khoản AnkiWeb.

### Có miễn phí và mã nguồn mở không?

Có, giấy phép AGPL-3.0-or-later trên GitHub, Gitee và GitCode.

## Biên dịch từ mã nguồn

Backend Rust dùng Anki 26.05 (e64c6b1). Cần DevEco Studio 26.0.0.851, HarmonyOS SDK 26.0.0.105, Node.js 24.x và Rust 1.92.0. Xem chi tiết tại README.md và docs/development/mac-build.md.

- [Tài liệu đầy đủ (tiếng Trung)](README.md) · [docs/README.md](docs/README.md) · [LICENSE](LICENSE)

## Mã nguồn & giấy phép

AGPL-3.0-or-later · Được phát triển và duy trì độc lập bởi 可塑性天赋 (wuweiyouzuoju).
