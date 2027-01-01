<div align="center">

<img src="./assets/hero-top-shelf-en.jpg" alt="tivinbplus — Instant zapping. Pure cinema picture." width="100%" />

<h1>tivinbplus</h1>

<p><strong>A fast, clean, local-first IPTV live player for Apple TV (tvOS 17+), Android TV / HarmonyOS 2.0–4.3, and macOS.</strong></p>

<p>
  <a href="./README.md">English</a> · <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="https://wangyooujin.github.io/tivinbplus-site/">Website</a> ·
  <a href="https://github.com/wangyooujin/tivinbplus-site/releases/tag/v1.0.16">Android TV / HarmonyOS v1.0.16</a> ·
  <a href="https://afdian.com/a/tivinbplus">Afdian (Pro &amp; Support)</a>
</p>

<p>
  <code>tvOS 17+</code> · <code>Android TV 8.0+ / HarmonyOS 2.0–4.3</code> · <code>macOS 14+ (arm64)</code> · <code>Rust + UniFFI</code> · <code>10 Languages (incl. RTL)</code>
</p>

</div>

> **Disclaimer:** tivinbplus is strictly a media player tool. It does **not** include, provide, sell, or recommend any TV channels, playlists, or third-party IPTV subscriptions. Bring your own legally obtained M3U/M3U8 playlists or Xtream Codes credentials.

> **Pro License & Support Development:** tivinbplus is officially on Afdian! Get an Android TV / HarmonyOS 2.0–4.3 Pro lifetime license key (early-bird ¥16.8, up to 3 devices, self-service device unbinding) or support ongoing development at **[afdian.com/a/tivinbplus](https://afdian.com/a/tivinbplus)**.

## Screenshots

| Live Player HUD | Channels & Search |
| :---: | :---: |
| ![tivinbplus live playback HUD](./assets/screen-en-player.jpg) | ![tivinbplus channel list and search](./assets/screen-en-channels.jpg) |

| Groups | Playlists |
| :---: | :---: |
| ![tivinbplus Groups interface](./assets/screen-en-groups.jpg) | ![tivinbplus Playlists interface](./assets/screen-en-playlists.jpg) |

![tivinbplus Settings drawer](./assets/screen-en-settings.jpg)

<sub>Real app screenshots using the open movie Big Buck Bunny.</sub>

## Highlights

- **Fast Zapping & Automatic Failover** — Built-in loopback-only (`127.0.0.1`) Rust HTTP proxy with TS demuxing, dual fMP4/AU delivery, optional FCC fast channel change (for upstreams like `rtp2httpd`, off by default), and automatic backup source switching.
- **1080i `bwdif` Deinterlacing & 4K HDR** — Progressive 4K H.265 HDR10/HLG streams play through the native hardware pipeline. On tvOS, interlaced 1080i/MBAFF feeds automatically route through FFmpeg `bwdif` deinterlacing with deduplicated, cooled-down display-mode matching.
- **Straight Into Live TV** — No home-screen clutter, no ads, and no accounts. Consistent `Playlists › Groups › Channels › Guide/Catch-up` navigation across platforms, long-press favorites, accelerated paused scrubbing, EPG auto-refresh, and fast SQLite search across 10,000+ channels.
- **On-Device Live Captions (Pro · $0 API Fees, macOS 26+ / tvOS 26+)** — Bundled `VoxLingua107` Core ML language ID (~3s auto-detect) paired with Apple's native on-device `SpeechTranscriber` (11 source locales) and `Translation` framework (19+ target languages). Pair Apple TV to a Mac on your LAN via Bonjour (`_tivinbcap._tcp`) and a 4-digit code (`Curve25519` ECDH + `AES-256-GCM`)—**$0 extra API fees, audio never leaves your home network.**
- **Local-First Privacy** — Playlists, channels, favorites, EPG data, and settings stay locally in SQLite (WAL). No accounts, ads, or analytics SDKs inside the app.

## Platforms & Downloads

| Platform | Requirements | Current Version | Status / Download |
| :--- | :--- | :--- | :--- |
| **Android TV / HarmonyOS** | Android TV 8.0+ / HarmonyOS 2.0–4.3 (excludes HarmonyOS NEXT 5.x+) · `arm64-v8a` / `armeabi-v7a` / Universal | `v1.0.16` (2026-12-31) | [64-bit (4.0M)](https://github.com/wangyooujin/tivinbplus-site/releases/download/v1.0.16/tivinbplus-1.0.16-android-arm64-v8a.apk) · [32-bit (3.9M)](https://github.com/wangyooujin/tivinbplus-site/releases/download/v1.0.16/tivinbplus-1.0.16-android-armeabi-v7a.apk) · [Universal (6.0M)](https://github.com/wangyooujin/tivinbplus-site/releases/download/v1.0.16/tivinbplus-1.0.16-android-tv.apk) · [Release Notes](https://github.com/wangyooujin/tivinbplus-site/releases/tag/v1.0.16) |
| **Apple TV (tvOS)** | tvOS 17+ | App Store / TestFlight | In preparation |
| **macOS** | macOS 14+ · Apple Silicon (`arm64`) | App Store / TestFlight | In preparation |

### Android TV / HarmonyOS v1.0.16 SHA-256 Checksums

```text
arm64-v8a:   2d1468fac5b839193a26cd5380771f96760c113ccc9a19849c5b9bb79a25a137
armeabi-v7a: 841e32e144934c17f9cb40629c3ab9aeb89424b841419b01a7b1110b3b3f4796
universal:   0a59f21568dfb58d9078a6b406459e612a71af68df14113676c746735f08e77f
```

### Android TV & HarmonyOS Installation

1. **Android TV**: Enable installing apps from unknown sources in TV settings and install the APK via USB or a file manager, or install over ADB:

```bash
adb connect <TV-IP>:5555 && adb install -r tivinbplus-1.0.16-android-arm64-v8a.apk
```

2. **Huawei Vision / HarmonyOS 2.0–4.3**: Copy the APK to a USB drive (enable external app installs in TV settings) or push it via the Huawei AI Life app. Pointer/air-mouse remotes (including Huawei Lingxi) are supported. **Pure HarmonyOS NEXT (5.x+) is not supported.**

<sub>For multicast (`udp`/`rtp`) streams on Android TV, convert to HTTP unicast via `rtp2httpd` or `udpxy`.</sub>

## Technical Specifications

| Category | Details |
| :--- | :--- |
| **Core Architecture** | Shared Rust core (`UniFFI`) + SwiftUI/FFmpeg (tvOS, macOS) · Kotlin/Media3 ExoPlayer 1.9.3 (Android TV / HarmonyOS) |
| **Playlists** | M3U / M3U8 (`tvg-id`, `tvg-logo`, `catchup`), Xtream Codes |
| **Program Guide (EPG)** | XMLTV, M3U `url-tvg`, Xtream `xmltv.php` (with auto-refresh) |
| **Catch-up Support** | `default` / `append` / `shift` / `timeshift` / `archive` / `xc` / OTT Navigator / `/PLTV/` auto-detect / RTSP |
| **Storage** | On-device SQLite (WAL) + configurable LRU logo cache |
| **Languages (10)** | English, 简体中文, 繁體中文, Español, Português (Brasil), Français, Deutsch, 日本語, 한국어, العربية (RTL) |
| **Open Source Notice** | tvOS & macOS builds include a trimmed FFmpeg 7.1.1 (LGPL 2.1+); Android TV includes the Media3 FFmpeg audio decoder extension (LGPL 2.1+) |

## Repository Structure

This repository hosts the official product site (GitHub Pages) and release distribution links for **tivinbplus**.

```text
.
├── index.html          # Chinese product landing page
├── en/index.html       # English product landing page
├── support.html        # Support & feedback (ZH / EN)
├── privacy.html        # Privacy policy
├── style.css / site.js # Site styling and tab interactions
├── assets/             # App icon, hero banners, and UI previews
└── demo/               # Sample copyright-free M3U & XMLTV files
```

## Links & Support

- **Website:** https://wangyooujin.github.io/tivinbplus-site/
- **Afdian (Pro License & Support):** https://afdian.com/a/tivinbplus
- **Support & Feedback:** [support.html](./support.html) · `wangyooujin@gmail.com`
- **Privacy Policy:** [privacy.html](./privacy.html)

When reporting a playback issue, please include your device model, OS version, app version, and (if possible) the codec/decode path shown in the built-in diagnostics overlay. **Never send private playlist credentials.**

<div align="center">
  <sub>© 2026 tivinbplus. Media player software only.</sub>
</div>
