<h1 align="center">记得闪卡 · jidecards</h1>

<p align="center"><strong>每天记得，记得闪卡</strong><br>简单好用的闪卡软件，兼容 Anki 牌组，现已支持鸿蒙，iOS 与 Android 版即将推出。</p>

<p align="center">

[![CI](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/actions/workflows/ci.yml)
[![Source 26.12.20.15](https://img.shields.io/badge/source-26.12.20.15-6750a4.svg)](AppScope/app.json5)
[![HarmonyOS NEXT](https://img.shields.io/badge/platform-HarmonyOS%20NEXT-0a59f7.svg)](https://www.harmonyos.com/)
[![AppGallery](https://img.shields.io/badge/AppGallery-Download-0a59f7.svg)](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue.svg)](LICENSE)

</p>

<p align="center">
  <a href="https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare">华为应用市场下载</a> ·
  <a href="https://jidecards.com/">官网</a> ·
  <a href="https://jidecards.com/download/">各平台下载</a> ·
  <a href="https://jidecards.com/guides/harmonyos-anki/">使用指南</a> ·
  <a href="https://jidecards.com/guides/anki-core-vs-wrapper/">Anki 内核与 FSRS</a> ·
  <a href="docs/README.md">开发文档</a> ·
  <a href="CHANGELOG.md">更新记录</a> ·
  <a href="https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/issues">问题反馈</a>
</p>

<p align="center"><strong>简体中文</strong> · <a href="README.zh-HK.md">繁體中文（香港）</a> · <a href="README.zh-TW.md">繁體中文（台灣）</a> · <a href="README.en-GB.md">English (UK)</a> · <a href="README.en-US.md">English (US)</a> · <a href="README.it-IT.md">Italiano</a> · <a href="README.ja-JP.md">日本語</a> · <a href="README.vi-VN.md">Tiếng Việt</a> · <a href="README.ko-KR.md">한국어</a> · <a href="README.ru-RU.md">Русский</a> · <a href="README.de-DE.md">Deutsch</a> · <a href="README.fr-FR.md">Français</a></p>

<p align="center"><img src="hosting/assets/jidecards-26.12.17.22-desktop-01-jidecards.png" alt="记得闪卡桌面端主界面" width="760"></p>

记得闪卡是面向 HarmonyOS NEXT 的开源闪卡应用，兼容 Anki 牌组，适配鸿蒙手机、平板和电脑。界面由原生 ArkTS/ArkUI 构建，集合、模板渲染、调度和同步复用锁定版本的 Anki Rust Core。支持 **FSRS 6 记忆算法**、**双向链接与立体关联**、**自研玻璃材质**、**小艺朗读与翻页自动朗读**、**华为原生笔刷**、**记得记忆宫殿**，以及 AnkiWeb、华为云空间与设备直连同步。

**当前源码版本：26.12.20.15（versionCode 3173）** · [26.12.20.15 更新说明](docs/releases/26.12.20.15.md)

- **26.12.20.15 更新**：小艺朗读新增「翻页自动朗读」，开启后每次翻面或切换卡片都会自动朗读当前面内容。
- **跨平台计划**：HarmonyOS 版现已可用；iOS、iPadOS 和 Android 版预计于 2027 年 1 月 15 日前推出，详见 [各平台下载](https://jidecards.com/download/)。

仓库版本号只以 [AppScope/app.json5](AppScope/app.json5) 为准；应用市场实际上架的版本以 AppGallery 页面为准，README 不另行维护商店版本号。

> 记得闪卡是独立开源项目，与 Ankitects、AnkiWeb 或 AnkiDroid 无关，也未获得其认可。

## 目录

- [应用截图](#应用截图)
- [官网专题](#官网专题)
- [功能一览](#功能一览)
- [安装](#安装)
- [数据与隐私](#数据与隐私)
- [从源码构建](#从源码构建)
- [架构与工程质量](#架构与工程质量)
- [项目结构与文档](#项目结构与文档)
- [参与贡献](#参与贡献)
- [版本与发布](#版本与发布)
- [许可证与第三方声明](#许可证与第三方声明)

## 应用截图

以下为手机端最新宣传图（26.12.17.22 版），画面来自实际运行界面。

<table>
  <tr>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-01-jidecards.png" alt="鸿蒙原生，完整 Anki 内核" width="280"><br><sub><b>01</b> 鸿蒙原生，完整 Anki 内核</sub></td>
    <td align="center" width="50%"><img src="hosting/assets/jidecards-26.12.17.22-phone-02-fsrs6.png" alt="FSRS 6 记忆算法" width="280"><br><sub><b>02</b> FSRS 6 记忆算法</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="hosting/assets/jidecards-26.12.17.22-phone-03-note-links.png" alt="双向链接与立体关联" width="280"><br><sub><b>03</b> 双向链接与立体关联</sub></td>
    <td align="center"><img src="hosting/assets/jidecards-26.12.17.22-phone-04-glass.png" alt="自研玻璃材质" width="280"><br><sub><b>04</b> 自研玻璃材质</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="hosting/assets/jidecards-26.12.17.22-phone-05-xiaoyi-tts.png" alt="小艺朗读与 TTS 语音生成" width="280"><br><sub><b>05</b> 小艺朗读与 TTS 语音生成</sub></td>
    <td align="center"><img src="hosting/assets/jidecards-26.12.17.22-phone-06-huawei-brushes.png" alt="华为原生笔刷" width="280"><br><sub><b>06</b> 华为原生笔刷</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="hosting/assets/jidecards-26.12.17.22-phone-07-memory-palace.png" alt="记得记忆宫殿" width="280"><br><sub><b>07</b> 记得记忆宫殿</sub></td>
    <td align="center"><img src="hosting/assets/jidecards-26.12.17.22-phone-08-sync.png" alt="同步与备份" width="280"><br><sub><b>08</b> 同步与备份</sub></td>
  </tr>
</table>

平板端与电脑端同主题的宣传图位于 [hosting/assets/](hosting/assets/)（`jidecards-26.12.17.22-tablet-*.png` 与 `jidecards-26.12.17.22-desktop-*.png`），也可直接浏览 [官网功能与截图](https://jidecards.com/works/jidecards/)。

## 官网专题

- [Anki 内核与 FSRS](https://jidecards.com/guides/anki-core-vs-wrapper/) — 为什么复用 Anki Core 与 FSRS 6
- [双向链接与立体关联](https://jidecards.com/features/bi-directional-links/) — 例题与公式双向跳转
- [记得记忆宫殿（3D 场景）](https://jidecards.com/ecosystem/memory-palace/) — 关联三维场景位置查看闪卡
- [JIDE、朗读与手写](https://jidecards.com/features/jide-ai-and-native/) — 原生能力与 AI 助手边界
- [备考方法与使用场景](https://jidecards.com/use-cases/) — 考研、词汇、古诗、医学等场景
- [各平台下载](https://jidecards.com/download/) — 鸿蒙版及跨平台计划

## 功能一览

| 领域 | 主要能力 |
| --- | --- |
| 复习与调度 | Anki 26.05 Core 调度、FSRS 6 与参数优化、四档或双按钮评分、撤销重做、埋藏与暂停 |
| 卡片呈现 | 问答、完形填空、拼写输入、图片遮罩；图片、音频、MathJax、mhchem、MathML |
| 朗读与手写 | 小艺朗读与翻页自动朗读、制卡 TTS 语音生成、华为原生笔刷卡面书写与缩放同步 |
| 关联与生态 | 笔记双向链接与引用预览、记得记忆宫殿三维关联、Anki 电脑端配套插件 |
| 视觉与材质 | 自研玻璃材质与扁平材质、独立模块/按钮/弹窗透明度、七套主题、自定义色与壁纸 |
| 牌组与浏览 | 层级牌组、Cards/Notes 浏览、Anki 搜索语法、传统多列表格、批量编辑、查找替换 |
| 同步与备份 | AnkiWeb 与自定义服务器、华为云空间整库备份、设备直连（实验）、自动历史备份 |
| 导入导出 | `.apkg` / `.colpkg`、CSV / TSV / TXT、系统文件打开入口、文本导出 |
| 鸿蒙多端 | 手机、平板、鸿蒙电脑自适应布局，键盘鼠标操作，服务卡片，12 种语言与地区 |
| JIDE 助手 | 自然语言制卡改卡、资料阅读、联网检索，所有写入先出草稿再确认（默认隐藏） |

### 复习与调度

- 复用 Anki 26.05 Rust Core，集合格式、模板渲染与调度结果与 Anki 保持一致。
- 支持 FSRS、目标记忆保持率、FSRS 参数优化、复习负担模拟，以及日切时间、提前学习窗口、时间盒等全局偏好。
- 答案面可用四档评分，或只保留“忘记”和“良好”的双按钮评分；评分栏可停靠底部或悬浮。
- 支持撤销与重做、按卡片或整条笔记埋藏与暂停、学习完成页、卡片提示和上一张卡片信息。
- 学习页可录制和回放本次学习录音，白板可将当前卡面和笔迹保存为 PNG。详见[学习与媒体](docs/development/study-media.md)。
- 深色模式改善固定字色和脚本追加正文的对比度，切回浅色时恢复作者原有样式。

### 牌组、浏览与编辑

- 层级牌组支持新建、重命名、排序、拖动、别名、隐藏和背景图片；牌组选项使用独立页面，带草稿保护与预设管理。详见[首页与牌组选项](docs/development/home.md)。
- 浏览页提供卡片与笔记两种视图、牌组树和标签树、保存搜索和批量操作；传统表格模式下两种视图各自保存列配置。大屏下可分栏浏览与编辑。
- 新建和编辑笔记可预览未保存内容、多模板与填空编号；支持字段查重、富文本、绘图、录音与音频附件，以及笔记类型和模板管理。
- 正文可插入卡片引用，学习和预览时跳转到目标卡片；[Anki 电脑端配套插件](desktop/anki-note-links/README.md)需单独安装。
- 统计包含学习进度、预测、年历热力图、复习间隔、记忆稳定期、难度、可提取性和新增卡片，并提供 2×4 桌面服务卡片。
- 简洁版覆盖日常学习；实验版开放高级调度、自定义学习、过滤牌组等能力。

### 同步、导入与维护

- AnkiWeb 集合与媒体同步、自定义同步端点、自动同步及全量上传/下载；自定义 CA 证书暂无配置入口，见[同步边界](docs/development/sync-data.md#自定义同步端点与证书边界)。
- 华为云空间使用包含媒体的 Anki 整库备份包，恢复前自动创建本地备份，校验通过后才提示成功。
- 设备直连（实验）：同一 Wi-Fi 或热点下扫码配对，可分别授权学习记录同步或整库与媒体同步。真实双机与 AnkiWeb 账号组合尚未完成验收，范围见[同步与数据](docs/development/sync-data.md)。
- `.apkg` 导入可配置更新策略、查看进度和取消；整库替换提供空间预检和进程中断恢复。系统文件打开入口兼容 `application/vnd.anki`，见 [APKG 系统打开入口](docs/development/home.md#apkg-系统打开入口)。
- CSV / TSV / TXT 导入支持预览、字段映射和重复处理，详见[数据导入](docs/development/import-data.md)；笔记与卡片文本导出不含媒体和复习进度。
- 提供媒体引用与缺失检查、媒体回收站、数据库检查，以及标签和笔记维护工具。

### 鸿蒙多端体验

- 同一套代码适配手机、平板和鸿蒙电脑：宽屏首页记住上次选择的牌组，短横屏和小窗口单独优化工具栏与操作区。
- 鸿蒙电脑支持窗口置顶；鼠标右键打开牌组菜单或扩展多选，新增和编辑笔记支持 Ctrl+Enter 保存等快捷键。完整列表在“设置 → 学习帮助 → 键盘快捷键”，焦点规则见[浏览与编辑](docs/development/browser-stats.md)。
- 七套预设主题，以及 RGB／HEX 自定义主题色、自定义壁纸、玻璃和扁平两种材质；支持浅色、深色和跟随系统。
- 界面提供 12 种语言与地区：简体中文、香港与台湾繁体中文、英式与美式英语、意大利语、日语、越南语、韩语、俄语、德语和法语，日期和数字按地区格式显示。
- 导航、列表、设置和统计使用 ArkUI；Anki 卡片 HTML/CSS 由 HarmonyOS Web 组件渲染。

### JIDE 应用内助手

JIDE 是统一的自然语言对话入口，也可以从牌组、浏览或学习页带着当前上下文进入，通过受控工具协助学习和资料维护。

| 能力 | 范围 |
| --- | --- |
| 制卡与改卡 | 生成和编辑字段、标签，选择或新建牌组与笔记类型，预览后确认保存 |
| 资料阅读 | PDF、办公文档、电子书、文本、图片和视频；PDF 按需逐页读取，支持视觉理解、OCR 和视频按时间取帧 |
| 学习与设置 | 读取学习概览、卡片统计和牌组选项；经确认修改部分设置、共享模板和卡片外观 |
| 联网 | 独立开关下搜索并读取公开网页；Wikimedia 图片候选可随草稿确认导入 |
| 外部 Agent | 鸿蒙电脑实验版可开启本机 MCP 接入，供外部 Agent 调用；写入仍在应用内确认 |

卡库修改先生成可编辑草稿，列出字段、标签、目标和影响范围，确认后才写入；删除、类型迁移、共享模板等高风险操作需二次确认，执行前重新检查数据基线。

**AI 会话、制卡、改卡及设置入口默认隐藏。** 可通过实验版开发者调试或远程权益开放，启动时恢复已保存的状态。登录华为账号后，在 AI 设置中配置自己的模型 API Key。联网默认自动，保留已保存的关闭选择。搜索服务需要可用密钥，未配置时仍可使用普通对话。详见[应用内 Agent 说明](docs/development/agent.md)和[外部 Agent 本地 MCP](docs/development/external-agent.md)。

## 安装

### 普通用户

在[华为应用市场](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)搜索“记得闪卡”安装，导入已有 `.apkg` 牌组即可开始学习。建议先使用默认设置，熟悉评分和复习节奏后再调整 FSRS、提醒和外观。

鸿蒙电脑另有独立应用“记得闪卡 PC”（`com.jide.kapian.pc`），可与原版同时安装，两者数据和授权互不迁移，构建方式见 [PC 构建与发布](docs/development/pc-build.md)。

### 签名 HAP 开发包

[GitHub Release v26.11.09.9](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/releases/tag/v26.11.09.9) 提供 [签名 HAP](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/releases/download/v26.11.09.9/jidecards-v26.11.09.9-signed.hap) 与 [SHA-256 校验](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/releases/download/v26.11.09.9/SHA256SUMS.txt)。该包为 debug 开发构建，含 arm64-v8a 与 x86_64 原生库，安装受包内签名和设备授权限制，不等同于应用市场安装包。开发设备只做覆盖安装：`hdc -t <connect-key> install -r <signed-hap>`。

### 兼容范围

- 搭载 HarmonyOS NEXT 的手机、平板和电脑（含 2-in-1 设备），最低兼容 API 21。
- 支持常用 Anki 牌组格式和自带媒体；自定义模板、插件字段和历史 schema 仍可能存在差异。作者 HTTP 脚本与授权表单的处理见[作者脚本与授权表单](docs/development/study-media.md#作者脚本授权表单与网络兼容2026-10-15)。
- AnkiWeb 同步需要用户自己的账号；自定义同步服务器需要可用的 HTTPS 端点。
- 不包含 Anki 桌面插件、Qt/Python 界面和桌面 LaTeX 运行时。锁定 Core 的往返回归不代表所有客户端与设备组合都已验收，证据见[核心互通说明](docs/development/core-interop.md)。

## 数据与隐私

卡库、媒体、备份和 JIDE 会话保存在本机。同步只按用户的配置连接 AnkiWeb、自定义服务器或华为云空间；设备直连的配对信息保存在本机，数据只在同一网络下已配对的个人设备之间传输。

使用 JIDE 时，消息及工具提供的卡片字段、资料片段或图片会发送给所选模型服务，联网检索的查询会发送给所选搜索服务。请按资料敏感程度选择服务；模型、搜索和同步凭证不应出现在问题报告或示例牌组中。

## 从源码构建

### 环境要求

| 工具 | 版本 |
| --- | --- |
| DevEco Studio | 26.0.0.851 |
| HarmonyOS SDK | 26.0.0.105，最低兼容 API 21，目标 SDK 26.0.0 |
| Node.js | 24.x（与 CI 一致） |
| Rust | 1.92.0，见 [rust-toolchain.toml](rust-toolchain.toml) |
| 其他 | `protoc`。Windows 原生主机测试需要 Visual Studio/MSVC，或 `cargo-zigbuild` 加 `zig` |

### 1. 获取源码与 Anki Core

```bash
git clone https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos.git
cd jidecards-anki-harmonyos
```

Rust 后端锁定 Anki 26.05，提交 `e64c6b1`（见 [UPSTREAM.lock](UPSTREAM.lock)）。`third_party/` 不是 Git submodule，首次构建前在本地准备：

```bash
git clone https://github.com/ankitects/anki.git third_party/anki
git -C third_party/anki checkout --detach e64c6b1
git -C third_party/anki rev-parse --short=7 HEAD
git -C third_party/anki submodule update --init --depth 1 -- ftl/core-repo ftl/qt-repo
```

### 2. 准备公共 HAR 和签名

将「记得系列基础」源码放在本仓库的同级目录，目录名为 `记得系列基础`。在基础库执行 `npm run build:harmony`，或从维护者取得与当前源码匹配的 `jide_foundation.har`，放到基础库的 `.local/packages/`。闪卡从 [模块依赖配置](entry/oh-package.json5) 引用该 HAR，从新检出开始时需先准备它，再执行 `ohpm install`。

公共 [build-profile.json5](build-profile.json5) 不保存个人签名材料。复制 [config/signing.example.json](config/signing.example.json) 为 `.local/signing.json` 并填入本机签名，或用环境变量 `JIDECARDS_SIGNING_CONFIG` 指向外部 JSON。覆盖安装必须沿用原签名身份，详见[签名文档](docs/development/signing.md)。

### 3. 安装依赖、构建与测试

```bash
ohpm install
npm ci
npm run doctor      # 检查本机工具链
npm run build:app   # 构建 HAP
npm test            # Node 契约与单元测试
```

日常修改先看[任务入口](PROJECT_CONTEXT.md)和[分级验证](docs/development/verification.md#按变更路径选择验证)。按实际范围选一项，完整验证包含仓库检查。

```bash
npm run verify -- repo     # 跨平台，全部 Node 回归
npm run verify -- native   # 仅 Windows DevEco 主机，含仓库、原生与协议验证
npm run verify             # 仅 Windows DevEco 主机，另加双架构与签名 HAP
```

设备验收只能用 `hdc -t <connect-key> install -r <signed-hap>` 覆盖安装，不要卸载应用或清除用户数据。Mac 环境与干净检出记录见 [Mac 构建](docs/development/mac-build.md)。

## 架构与工程质量

```text
ArkUI 页面 / 组件          entry/src/main/ets/pages、components
  -> 编排与纯模型          model/（*Session、*Controller，纯 TS，可在 Node 中直接测试）
  -> 领域 Service          backend/（protobuf 编解码与写入边界）
  -> Node-API 桥           native/（C++，只转发 3 个函数）
  -> Rust FFI + Anki Core  native/rsharmony，锁定 Anki 26.05
```

上层依赖下层，下层不反向依赖页面或组件，`model/` 中的纯模型不接触平台 Kit。这些规则由测试强制检查，不只靠约定。

| 方面 | 做法与证据 |
| --- | --- |
| 代码规范 | DevEco Code Linter（`@performance`、`@typescript-eslint` 推荐规则集），通过 `npm run lint:arkts` 复核，配置见 [code-linter.json5](code-linter.json5)，结果与规则调整依据见[代码检查记录](docs/quality/code-linter.md) |
| 编码约定 | [编码规范](docs/development/coding-standards.md)：分层、命名、ArkTS 约束、资源、统一日志、注释与测试 |
| 分层与依赖 | [architecture-boundaries 测试](tools/tests/architecture-boundaries.test.mjs)：导入可解析、无循环依赖、下层不依赖 UI、纯模型隔离平台能力 |
| 自动化测试 | `npm test -- --list` 列出领域，`npm test` 自动发现用例，覆盖调度、同步、导入、浏览、学习和 JIDE；Rust 侧另有 FFI 单元测试和真实 Anki Core 集成测试 |
| 持续集成 | [CI](.github/workflows/ci.yml)：仓库测试、源码导出校验、浏览器卡片渲染、`cargo fmt` / `clippy -D warnings`、RPC 协议指纹 |
| 文档契约 | 文档中的版本、SDK、锁定提交和发布开关由测试与源码配置比对，相对链接和章节锚点自动校验 |

## 项目结构与文档

| 路径 | 内容 |
| --- | --- |
| [entry/src/main/ets/](entry/src/main/ets/) | ArkTS 页面、组件、模型和应用内 Agent |
| [native/](native/) | C++ Node-API 桥接与 Rust FFI |
| [native/agent-sandbox/](native/agent-sandbox/) | 独立的 QuickJS-NG / wasmi 纯计算沙箱 |
| [tools/](tools/) | 测试、诊断、构建和 APKG 工具 |
| [docs/](docs/) | 架构、开发约定、数据格式、验证与发布说明 |
| [docs/assets/promo/](docs/assets/promo/) | 手机、平板、电脑三端宣传图 |
| [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) | 编程 Agent 的任务入口与事实来源 |
| [AGENTS.md](AGENTS.md) | 仓库开发约定与不变量 |

推荐阅读顺序：[文档导航](docs/README.md) → [当前架构](docs/architecture.md) → [编码规范](docs/development/coding-standards.md) → [模块责任与边界](docs/development/ownership.md) → [开发任务契约](docs/development/task-contract.md)。发布门禁见[开发状态与发布门禁](docs/DEVELOPMENT_PLAN.md)。

## 参与贡献

欢迎通过 [Issues](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/issues) 报告问题、提出建议，通过 [Pull Requests](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos/pulls) 提交修复、文档和翻译。问题报告请附应用版本、设备型号、系统版本、复现步骤及预期与实际结果；日志和示例牌组请先移除账号、密钥和个人学习内容。

修改代码前先读[贡献指南](CONTRIBUTING.md)，再按[项目任务入口](PROJECT_CONTEXT.md)定位领域文档和验证范围。每次提交保持一个明确目的，包含实现、回归测试和说明；PR 模板区分自动检查与实际设备验收。适合入手的方向：

- 在不同 HarmonyOS 版本和设备上做兼容性回归。
- 改进 Anki 牌组导入、公式、媒体、同步和统计的兼容性。
- 完善多语言界面、用户文档、测试和构建工具。
- 在实体设备上验证 JIDE 的联网、取消和写入确认边界。

## 版本与发布

源码版本由 [AppScope/app.json5](AppScope/app.json5) 中的 `versionName` 和 `versionCode` 定义。每次版本的变更见[更新记录](CHANGELOG.md)，逐版说明在 [docs/releases/](docs/releases/)。华为应用市场的上架版本以下载页面为准。

发布前的构建、测试和设备验收要求见[开发状态与发布门禁](docs/DEVELOPMENT_PLAN.md)和[应用市场发布](docs/development/appgallery-release.md)。CI 通过不代替实体设备验收；源码中的能力以当前发布开关为准。

## 许可证与第三方声明

本项目采用 [AGPL-3.0-or-later](LICENSE) 许可。Anki rslib 由 Ankitects Pty Ltd 及其贡献者提供，依据 AGPL-3.0-or-later 授权；MathJax、HarmonyOS 组件及其他依赖的版权与许可见 [NOTICE.md](NOTICE.md) 及各自源文件说明。

## 独立开发声明

截至目前，记得闪卡（jidecards）的开发与维护仍全程由可塑性天赋（wuweiyouzuoju）本人独立完成，不涉及团队协作或多人共同开发。任何声称“带领团队完成记得闪卡开发”，或将本项目归为团队开发成果的表述，均与事实不符。
