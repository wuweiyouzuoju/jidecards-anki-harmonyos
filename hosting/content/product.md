# 记得闪卡 JideCards

原文：https://jidecards.com/works/jidecards/

记得闪卡是面向 HarmonyOS NEXT 的开源闪卡应用，兼容 Anki 牌组，适配鸿蒙手机、平板和电脑。可以自己做卡，也可以导入已有的 APKG 牌组。每次先回想答案，再翻卡评分，FSRS 按你的回忆情况安排下次复习。换设备时，用 AnkiWeb 同步卡片和学习进度。

- 最新版本 26.12.20.15
- 平台：HarmonyOS NEXT
- 许可证：AGPL-3.0-or-later
- 作者：[可塑性天赋](https://jidecards.com/about/)
- 下载：[华为应用市场](https://appgallery.huawei.com/app/detail?id=com.jide.kapian&channelId=SHARE&source=appshare)
- 源码：[GitHub](https://github.com/wuweiyouzuoju/jidecards-anki-harmonyos) · [Gitee](https://gitee.com/wuweiyouzuoju/jidecards-anki-harmonyos) · [GitCode](https://gitcode.com/wuweiyouzuoju/jidecards-anki-harmonyos)
- 更新日期：2026-12-17

记得闪卡是使用 Anki Core 的独立开源项目。

[独立开发声明](https://jidecards.com/about/independent-development/)

## 学习场景

- 背单词：把单词和例句放在正面，释义放在背面。想练拼写，可以做成输入答案的卡，也可以导入已有的 APKG 词汇牌组。
- 记忆知识点：把一个概念、公式或考点拆成一个能单独回答的问题。遇到解剖图、地图等图片，可以遮住要记住的部位。
- 间隔复习：翻面前先试着回答。翻面后按刚才的回忆情况评分，让 FSRS 安排下一次复习。

## 功能概览

- [导入或新建牌组](https://jidecards.com/works/jidecards/technical/#apkg) — 已有 Anki 牌组就导入 APKG，词汇、例句和备考卡片原样带到鸿蒙。也可以从空白牌组开始自己做卡。
- [先回想，再翻面评分](https://jidecards.com/works/jidecards/technical/#fsrs) — 翻面后按实际回忆情况选一档评分，FSRS 据此安排下一次复习，记得牢的卡会隔得更久。
- [换设备接着学](https://jidecards.com/works/jidecards/technical/#ankiweb) — 用同一个 AnkiWeb 账号同步卡片、媒体和学习记录，在另一台设备上接着同一份进度。

## 全部功能

- FSRS 复习：每张卡有四档评分。误点可以撤销或重做，也可以暂时埋藏或暂停某张卡、整条笔记。
- 卡片编辑：做问答卡、挖空卡、输入答案卡或图像遮挡卡。字段里可以放图片、音频与数学公式。
- 同步：用 AnkiWeb 同步集合与媒体，也可以连接自定义同步服务器。华为云空间提供手动卡库同步。个人设备直连仍是实验功能。
- 导入与备份：用 APKG 移动牌组，用 COLPKG 备份整套集合。可以从应用导入，也可以从支持 Anki 文件类型的系统入口打开牌组。
- 牌组与统计：牌组可以分层管理，卡片可以按标签搜索和批量编辑。统计页可以查看复习记录与到期情况。
- 外观与提醒：设置学习提醒或添加桌面服务卡片。可切换浅色、深色与跟随系统外观，也可为文字、卡片和弹窗调整颜色与边框。
- 键盘与鼠标：在学习帮助里查各页快捷键。牌组、浏览列表和目录树可用鼠标右键打开操作菜单。
- 查找与批量编辑：在浏览页按条件查卡片，或切到传统表格。卡片与笔记分别保存显示列。编辑时可以使用富文本、白板和字段工具转盘。
- 笔记引用：笔记正文可以链接到其他笔记，学习和预览时都能打开。电脑端需另外安装配套 Anki 插件。
- 语言与地区：应用有 12 种语言与地区选项，包括简体中文、香港与台湾繁体中文、英式与美式英语、意大利语、日语、越南语、韩语、俄语、德语和法语。日期与数字按所选地区显示。

## 应用截图

### 鸿蒙原生，完整 Anki 内核

支持自定义卡片模板，可在同一套卡库中学习词汇、古诗和数学公式。

![鸿蒙原生，完整 Anki 内核](https://jidecards.com/assets/jidecards-26.12.17.22-phone-01-jidecards.png)

手机端宣传图，2026-12-18 制作。

### FSRS 6 记忆算法

根据每张卡片的复习记录和本次评分，计算下次复习时间。

![FSRS 6 记忆算法](https://jidecards.com/assets/jidecards-26.12.17.22-phone-02-fsrs6.png)

手机端宣传图，2026-12-18 制作。

### 双向链接与立体关联

从例题查看引用的公式，也能从公式反查相关例题。

![双向链接与立体关联](https://jidecards.com/assets/jidecards-26.12.17.22-phone-03-note-links.png)

手机端宣传图，2026-12-18 制作。

### 自研玻璃材质

调整玻璃模糊度，分别设置模块、按钮和弹窗的透明度。

![自研玻璃材质](https://jidecards.com/assets/jidecards-26.12.17.22-phone-04-glass.png)

手机端宣传图，2026-12-18 制作。

### 小艺朗读与 TTS 语音生成

翻面或换卡时自动朗读，制卡时可将文字转成音频。

![小艺朗读与 TTS 语音生成](https://jidecards.com/assets/jidecards-26.12.17.22-phone-05-xiaoyi-tts.png)

手机端宣传图，2026-12-18 制作。

### 华为原生笔刷

在支持的设备上直接在卡面书写，双指缩放时笔迹与卡面同步。

![华为原生笔刷](https://jidecards.com/assets/jidecards-26.12.17.22-phone-06-huawei-brushes.png)

手机端宣传图，2026-12-18 制作。

### 记得记忆宫殿

关联三维场景中的位置，点开方块查看对应的闪卡。

![记得记忆宫殿](https://jidecards.com/assets/jidecards-26.12.17.22-phone-07-memory-palace.png)

手机端宣传图，2026-12-18 制作。

### 同步与备份

用 AnkiWeb 同步卡片和学习进度，将整套卡库备份到华为云空间。

![同步与备份](https://jidecards.com/assets/jidecards-26.12.17.22-phone-08-sync.png)

手机端宣传图，2026-12-18 制作。

### 鸿蒙原生，完整 Anki 内核

支持自定义卡片模板，可在同一套卡库中学习词汇、古诗和数学公式。

![鸿蒙原生，完整 Anki 内核](https://jidecards.com/assets/jidecards-26.12.17.22-tablet-01-jidecards.png)

平板端宣传图，2026-12-18 制作。

### FSRS 6 记忆算法

根据每张卡片的复习记录和本次评分，计算下次复习时间。

![FSRS 6 记忆算法](https://jidecards.com/assets/jidecards-26.12.17.22-tablet-02-fsrs6.png)

平板端宣传图，2026-12-18 制作。

### 双向链接与立体关联

从例题查看引用的公式，也能从公式反查相关例题。

![双向链接与立体关联](https://jidecards.com/assets/jidecards-26.12.17.22-tablet-03-note-links.png)

平板端宣传图，2026-12-18 制作。

### 自研玻璃材质

调整玻璃模糊度，分别设置模块、按钮和弹窗的透明度。

![自研玻璃材质](https://jidecards.com/assets/jidecards-26.12.17.22-tablet-04-glass.png)

平板端宣传图，2026-12-18 制作。

### 小艺朗读与 TTS 语音生成

翻面或换卡时自动朗读，制卡时可将文字转成音频。

![小艺朗读与 TTS 语音生成](https://jidecards.com/assets/jidecards-26.12.17.22-tablet-05-xiaoyi-tts.png)

平板端宣传图，2026-12-18 制作。

### 华为原生笔刷

在支持的设备上直接在卡面书写，双指缩放时笔迹与卡面同步。

![华为原生笔刷](https://jidecards.com/assets/jidecards-26.12.17.22-tablet-06-huawei-brushes.png)

平板端宣传图，2026-12-18 制作。

### 记得记忆宫殿

关联三维场景中的位置，点开方块查看对应的闪卡。

![记得记忆宫殿](https://jidecards.com/assets/jidecards-26.12.17.22-tablet-07-memory-palace.png)

平板端宣传图，2026-12-18 制作。

### 同步与备份

用 AnkiWeb 同步卡片和学习进度，将整套卡库备份到华为云空间。

![同步与备份](https://jidecards.com/assets/jidecards-26.12.17.22-tablet-08-sync.png)

平板端宣传图，2026-12-18 制作。

### 鸿蒙原生，完整 Anki 内核

支持自定义卡片模板，可在同一套卡库中学习词汇、古诗和数学公式。

![鸿蒙原生，完整 Anki 内核](https://jidecards.com/assets/jidecards-26.12.17.22-desktop-01-jidecards.png)

电脑端宣传图，2026-12-18 制作。

### FSRS 6 记忆算法

根据每张卡片的复习记录和本次评分，计算下次复习时间。

![FSRS 6 记忆算法](https://jidecards.com/assets/jidecards-26.12.17.22-desktop-02-fsrs6.png)

电脑端宣传图，2026-12-18 制作。

### 双向链接与立体关联

从例题查看引用的公式，也能从公式反查相关例题。

![双向链接与立体关联](https://jidecards.com/assets/jidecards-26.12.17.22-desktop-03-note-links.png)

电脑端宣传图，2026-12-18 制作。

### 自研玻璃材质

调整玻璃模糊度，分别设置模块、按钮和弹窗的透明度。

![自研玻璃材质](https://jidecards.com/assets/jidecards-26.12.17.22-desktop-04-glass.png)

电脑端宣传图，2026-12-18 制作。

### 小艺朗读与 TTS 语音生成

翻面或换卡时自动朗读，制卡时可将文字转成音频。

![小艺朗读与 TTS 语音生成](https://jidecards.com/assets/jidecards-26.12.17.22-desktop-05-xiaoyi-tts.png)

电脑端宣传图，2026-12-18 制作。

### 华为原生笔刷

在支持的设备上直接在卡面书写，双指缩放时笔迹与卡面同步。

![华为原生笔刷](https://jidecards.com/assets/jidecards-26.12.17.22-desktop-06-huawei-brushes.png)

电脑端宣传图，2026-12-18 制作。

### 记得记忆宫殿

关联三维场景中的位置，点开方块查看对应的闪卡。

![记得记忆宫殿](https://jidecards.com/assets/jidecards-26.12.17.22-desktop-07-memory-palace.png)

电脑端宣传图，2026-12-18 制作。

### 同步与备份

用 AnkiWeb 同步卡片和学习进度，将整套卡库备份到华为云空间。

![同步与备份](https://jidecards.com/assets/jidecards-26.12.17.22-desktop-08-sync.png)

电脑端宣传图，2026-12-18 制作。

## 常见问题

### 支持哪些设备？

记得闪卡面向 HarmonyOS NEXT。能否安装可在华为应用市场详情页查看。

### 能继续使用已有的 Anki 牌组吗？

可以。拿到 .apkg 文件就用导入入口。如果还想接着原来的复习进度，用同一个 AnkiWeb 账号同步，迁移前先保留备份。

### 免费吗？源码在哪里？

应用免费下载，采用 AGPL-3.0-or-later 许可证。GitHub、Gitee 和 GitCode 都提供项目仓库。

[进阶功能与兼容性](https://jidecards.com/works/jidecards/technical/) · [26.12.20.15 更新说明](https://jidecards.com/releases/)
