<div align="center">

<img src="./assets/hero-top-shelf-zh.jpg" alt="tivinbplus — 秒切不卡，原彩直出" width="100%" />

<h1>tivinbplus</h1>

<p><strong>面向 Apple TV (tvOS 17+)、Android TV 与 macOS 的极简极速 IPTV 直播播放器。</strong></p>

<p>
  <a href="./README.md">English</a> · <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="https://wangyooujin.github.io/tivinbplus-site/">官网</a> ·
  <a href="https://github.com/wangyooujin/tivinbplus-site/releases/tag/v0.2.2">Android TV v0.2.2</a>
</p>

<p>
  <code>tvOS 17+</code> · <code>Android TV 8.0+</code> · <code>macOS 14+ (arm64)</code> · <code>Rust + UniFFI</code> · <code>FCC 毫秒级换台</code> · <code>10 种语言（含 RTL）</code>
</p>

</div>

> **免责声明：** tivinbplus 仅提供本地播放器能力，**不内置、不提供、不推荐**任何电视频道或第三方 IPTV 订阅源。请仅导入你合法拥有的 M3U / M3U8 列表或 Xtream Codes 账号。

## 界面预览

| 播放信息条 | 频道与节目单 |
| :---: | :---: |
| ![tivinbplus 播放界面与信息条](./assets/screen-zh-player.jpg) | ![tivinbplus 频道列表与 EPG 节目单](./assets/screen-zh-epg.jpg) |

| 分组浏览 | 播放列表管理 |
| :---: | :---: |
| ![tivinbplus 分组浏览界面](./assets/screen-zh-groups.jpg) | ![tivinbplus 播放列表管理界面](./assets/screen-zh-playlists.jpg) |

![tivinbplus 界面设置](./assets/screen-zh-settings.jpg)

<sub>真实应用实拍截图（画面来自用户自备订阅源，应用本身不内置任何频道）。</sub>

## 核心特性

- **FCC 毫秒级换台与预热** — 支持运营商 FCC 快速换台参数（配合 `rtp2httpd` 等上游实现毫秒级出帧）；内置仅绑定 `127.0.0.1` 的 Rust HTTP 代理，提供邻台预拉流、TS 解复用、fMP4/AU 双模供流与多源自动故障切换。
- **1080i 反交错与 4K HDR 直通** — 渐进式 4K H.265 HDR10/HLG 走系统原生硬解与色彩管线；tvOS 隔行（1080i / MBAFF）流自动启用 FFmpeg `bwdif` 自适应反交错并按 VUI 色彩标记输出，配合显示模式去重与冷却防抖，缓解电视/投影频繁黑屏握手。
- **启动即播的极简交互** — 纯黑扁平影院风格，无首页广告，无账号体系。三端统一“播放列表 › 分组 › 频道 › 节目单/回放”抽屉结构，支持长按收藏、回放暂停加速选点与万级频道 SQLite 毫秒级筛选。
- **零成本端侧实时字幕翻译与局域网 Mac 算力协同（macOS 26+ / tvOS 26+）** — 内置 `VoxLingua107` Core ML 语种识别模型（3 秒自动判别），搭配 Apple 原生端侧 `SpeechTranscriber`（11 种源语种）与 `Translation` 框架（19+ 目标语言）。Apple TV 通过 Bonjour（`_tivinbcap._tcp`）自动发现同局域网 Mac，经 4 位配对码完成 `Curve25519` ECDH + `AES-256-GCM` 端到端加密配对，直接复用 Mac 算力实时出字幕——**零 API 费用、零云端上传、音频永不出内网。**
- **本地优先与隐私保护** — 订阅源、频道列表、收藏、EPG 与播放设置全部保存在本地 SQLite (WAL) 数据库中，应用不包含账号系统、广告 SDK 或行为统计上报。

## 多端支持与下载

| 平台 | 系统要求 | 当前版本 | 状态 / 下载 |
| :--- | :--- | :--- | :--- |
| **Android TV** | Android TV 8.0+ (API 26+) · `arm64-v8a` / `armeabi-v7a` / `x86_64` | `v0.2.2` (2026-12-24) | [下载 APK (10M)](https://github.com/wangyooujin/tivinbplus-site/releases/download/v0.2.2/tivinbplus-0.2.2-android-tv.apk) · [更新日志](https://github.com/wangyooujin/tivinbplus-site/releases/tag/v0.2.2) |
| **Apple TV (tvOS)** | tvOS 17+ | `v0.1.0` | 提审筹备中（App Store / TestFlight） |
| **macOS** | macOS 14+ · Apple Silicon (`arm64`) | `v1.0.0` | 提审筹备中（App Store / TestFlight） |

### Android TV v0.2.2 SHA-256 校验值

```text
9e53e40dbccd294dfcaeeba24753c6a02263e39807dabb743f69cc41c535a163
```

### Android TV 侧载安装

1. 在电视“安全与限制”中允许安装未知来源应用，通过 U 盘或文件管理器安装 APK。
2. 若已开启网络调试，也可用 ADB 安装：

```bash
adb connect <电视IP>:5555 && adb install -r tivinbplus-0.2.2-android-tv.apk
```

<sub>组播流（`udp`/`rtp`）建议配合 `rtp2httpd` 或 `udpxy` 转为 HTTP 单播。</sub>

## 技术规格

| 项目 | 说明 |
| :--- | :--- |
| **内核与架构** | 共享 Rust 内核 (`UniFFI`) + SwiftUI/FFmpeg (tvOS, macOS) · Kotlin/Media3 ExoPlayer 1.5.1 (Android TV) |
| **播放列表协议** | M3U / M3U8（含 `tvg-id`、`tvg-logo`、`catchup` 属性）、Xtream Codes |
| **节目指南 (EPG)** | XMLTV、M3U `url-tvg`、Xtream `xmltv.php` |
| **回放模板** | `default` / `append` / `shift` / `timeshift` / `archive` / `xc` / OTT Navigator |
| **本地缓存** | 沙盒 SQLite (WAL) + 台标 LRU 缓存（可自定义上限） |
| **界面语言（10 种）** | English、简体中文、繁體中文、Español、Português (Brasil)、Français、Deutsch、日本語、한국어、العربية（RTL） |
| **开源组件说明** | tvOS / macOS 版内含裁剪版 FFmpeg 7.1.1（LGPL 2.1+） |

## 仓库结构

本仓库托管 **tivinbplus** 官方产品站点（GitHub Pages）与发行版下载入口。

```text
.
├── index.html          # 中文产品首页
├── en/index.html       # 英文产品首页
├── support.html        # 技术支持与反馈（中/英）
├── privacy.html        # 隐私政策
├── style.css / site.js # 站点样式与交互脚本
├── assets/             # 应用图标、主视觉图与界面预览截图
└── demo/               # 无版权示例 M3U 与 XMLTV 文件
```

## 链接与支持

- **官网：** https://wangyooujin.github.io/tivinbplus-site/
- **技术支持与反馈：** [support.html](./support.html) · `wangyooujin@gmail.com`
- **隐私政策：** [privacy.html](./privacy.html)

反馈问题时建议附上设备型号、系统版本、应用版本号，以及“播放诊断”中的编码格式、解码路径与首帧耗时（**请勿发送包含个人账号密码的完整订阅链接**）。

<div align="center">
  <sub>© 2026 tivinbplus. 仅作为播放器软件提供。</sub>
</div>
