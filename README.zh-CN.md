<div align="center">

<img src="./assets/hero-top-shelf-zh.jpg" alt="tivinbplus — 秒切不卡，原彩直出" width="100%" />

<h1>tivinbplus</h1>

<p><strong>面向 Apple TV (tvOS 17+)、Android TV / 兼容鸿蒙（HarmonyOS 2.0–4.3）与 macOS 的清爽 IPTV 直播播放器。</strong></p>

<p>
  <a href="./README.md">English</a> · <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="https://wangyooujin.github.io/tivinbplus-site/">官网</a> ·
  <a href="https://github.com/wangyooujin/tivinbplus-site/releases/tag/v1.0.16">Android TV / 兼容鸿蒙 v1.0.16</a> ·
  <a href="https://afdian.com/a/tivinbplus">爱发电（获取 Pro / 支持开发）</a>
</p>

<p>
  <code>tvOS 17+</code> · <code>Android TV 8.0+ / HarmonyOS 2.0–4.3</code> · <code>macOS 14+ (arm64)</code> · <code>Rust + UniFFI</code> · <code>10 种语言（含 RTL）</code>
</p>

</div>

> **免责声明：** tivinbplus 仅提供本地播放器能力，**不内置、不提供、不推荐**任何电视频道或第三方 IPTV 订阅源。请仅导入你合法拥有的 M3U / M3U8 列表或 Xtream Codes 账号。

> **获取 Pro / 支持开发：** tivinbplus 已正式入驻爱发电！Android TV / 兼容鸿蒙（HarmonyOS 2.0–4.3）Pro 终身买断激活码（早鸟价 ¥16.8，最多绑定 3 台设备，换机可自助解绑）可前往 **[爱发电官方主页](https://afdian.com/a/tivinbplus)** 获取。

## 界面预览

| 播放信息条 | 频道与节目单 |
| :---: | :---: |
| ![tivinbplus 播放界面与信息条](./assets/screen-zh-player.jpg) | ![tivinbplus 频道列表与 EPG 节目单](./assets/screen-zh-epg.jpg) |

| 分组浏览 | 播放列表管理 |
| :---: | :---: |
| ![tivinbplus 分组浏览界面](./assets/screen-zh-groups.jpg) | ![tivinbplus 播放列表管理界面](./assets/screen-zh-playlists.jpg) |

![tivinbplus 界面设置](./assets/screen-zh-settings.jpg)

<sub>应用实拍截图（画面来自自备测试源，软件本身不含任何频道）。</sub>

## 核心特性

- **换台快，断流自动切源** — 内置仅监听 `127.0.0.1` 的 Rust 代理，支持 TS 解复用、fMP4/AU 供流与多源故障自动切换；配合支持 FCC 的上游（如 `rtp2httpd`）也可按需开启 FCC 快速换台（默认关闭）。
- **1080i 反交错与 4K HDR** — 渐进式 4K H.265 HDR10/HLG 走系统原生硬解；tvOS 遇到 1080i / MBAFF 隔行流时自动启用 FFmpeg `bwdif` 反交错，并对显示模式切换做去重和冷却，减少电视/投影频繁黑屏。
- **打开就看直播** — 没有首页广告，不需要注册账号。三端统一“播放列表 › 分组 › 频道 › 节目单/回放”结构，支持长按收藏、回放暂停左右加速选点、EPG 自动刷新与万级频道秒搜。
- **端侧实时字幕翻译（Pro · 零 API 费用，macOS 26+ / tvOS 26+）** — 内置 `VoxLingua107` Core ML 语种识别模型（约 3 秒自动判别），搭配 Apple 原生端侧 `SpeechTranscriber`（11 种源语种）与 `Translation` 框架（19+ 目标语言）。Apple TV 通过 Bonjour（`_tivinbcap._tcp`）自动发现同局域网 Mac，经 4 位配对码完成 `Curve25519` ECDH + `AES-256-GCM` 加密配对，直接用家里的 Mac 实时出字幕——**零额外 API 费用、音频不出局域网。**
- **本地优先与隐私保护** — 订阅源、频道列表、收藏、EPG 与播放设置全部保存在本地 SQLite (WAL) 数据库中，无账号系统、无广告或第三方追踪 SDK。

## 多端支持与下载

| 平台 | 系统要求 | 当前版本 | 状态 / 下载 |
| :--- | :--- | :--- | :--- |
| **Android TV / 兼容鸿蒙** | Android TV 8.0+ / HarmonyOS 2.0–4.3（不含纯血鸿蒙 5.x+）· `arm64-v8a` / `armeabi-v7a` / 通用合包 | `v1.0.16` (2026-12-31) | [64 位推荐 (4.0M)](https://github.com/wangyooujin/tivinbplus-site/releases/download/v1.0.16/tivinbplus-1.0.16-android-arm64-v8a.apk) · [32 位 (3.9M)](https://github.com/wangyooujin/tivinbplus-site/releases/download/v1.0.16/tivinbplus-1.0.16-android-armeabi-v7a.apk) · [通用合包 (6.0M)](https://github.com/wangyooujin/tivinbplus-site/releases/download/v1.0.16/tivinbplus-1.0.16-android-tv.apk) · [更新日志](https://github.com/wangyooujin/tivinbplus-site/releases/tag/v1.0.16) |
| **Apple TV (tvOS)** | tvOS 17+ | App Store / TestFlight | 提审筹备中 |
| **macOS** | macOS 14+ · Apple Silicon (`arm64`) | App Store / TestFlight | 提审筹备中 |

### Android TV / 兼容鸿蒙 v1.0.16 SHA-256 校验值

```text
arm64-v8a:   2d1468fac5b839193a26cd5380771f96760c113ccc9a19849c5b9bb79a25a137
armeabi-v7a: 841e32e144934c17f9cb40629c3ab9aeb89424b841419b01a7b1110b3b3f4796
universal:   0a59f21568dfb58d9078a6b406459e612a71af68df14113676c746735f08e77f
```

### Android TV / 兼容鸿蒙安装说明

1. **Android TV**：在电视“安全与限制”中允许安装未知来源应用，通过 U 盘或文件管理器安装 APK；若已开启网络调试，也可用 ADB 安装：

```bash
adb connect <电视IP>:5555 && adb install -r tivinbplus-1.0.16-android-arm64-v8a.apk
```

2. **华为鸿蒙智慧屏（HarmonyOS 2.0–4.3）**：将 APK 拷入 U 盘插入电视（在设置中允许安装外部来源应用），或通过手机「智慧生活」App 推送安装；已适配灵犀指向遥控器。**暂不支持纯血鸿蒙（HarmonyOS NEXT / 5.x+）**。

<sub>组播流（`udp`/`rtp`）建议配合 `rtp2httpd` 或 `udpxy` 转为 HTTP 单播。</sub>

## 技术规格

| 项目 | 说明 |
| :--- | :--- |
| **内核与架构** | 共享 Rust 内核 (`UniFFI`) + SwiftUI/FFmpeg (tvOS, macOS) · Kotlin/Media3 ExoPlayer 1.9.3 (Android TV / 兼容鸿蒙) |
| **播放列表协议** | M3U / M3U8（含 `tvg-id`、`tvg-logo`、`catchup` 属性）、Xtream Codes |
| **节目指南 (EPG)** | XMLTV、M3U `url-tvg`、Xtream `xmltv.php`（支持后台自动刷新） |
| **回放支持** | `default` / `append` / `shift` / `timeshift` / `archive` / `xc` / OTT Navigator / `/PLTV/` 自动推断 / RTSP 回放 |
| **本地缓存** | 沙盒 SQLite (WAL) + 台标 LRU 缓存（可自定义上限） |
| **界面语言（10 种）** | English、简体中文、繁體中文、Español、Português (Brasil)、Français、Deutsch、日本語、한국어、العربية（RTL） |
| **开源组件说明** | tvOS / macOS 版内含裁剪版 FFmpeg 7.1.1（LGPL 2.1+）；Android TV 版内含 Media3 FFmpeg 音频解码扩展（LGPL 2.1+） |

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
- **爱发电（Pro 激活码 / 支持开发）：** https://afdian.com/a/tivinbplus
- **技术支持与反馈：** [support.html](./support.html) · `wangyooujin@gmail.com`
- **隐私政策：** [privacy.html](./privacy.html)

反馈问题时建议附上设备型号、系统版本、应用版本号，以及“播放诊断”中的编码格式、解码路径与首帧耗时（**请勿发送包含个人账号密码的完整订阅链接**）。

<div align="center">
  <sub>© 2026 tivinbplus. 仅作为播放器软件提供。</sub>
</div>
