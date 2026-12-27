<div align="center">

<img src="icon.png" width="112" alt="OriousQuake icon">

# OriousQuake

Earthquake Early Warning and Rapid Earthquake Information Client for Android

Languages: [简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md)

<p>
  <a href="https://kotlinlang.org/"><img src="https://img.shields.io/badge/Kotlin-2.0.21-7F52FF?logo=kotlin&logoColor=white" alt="Kotlin 2.0.21"></a>
  <a href="https://developer.android.com/"><img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white" alt="Android 8.0+"></a>
  <a href="https://developer.android.com/jetpack/compose"><img src="https://img.shields.io/badge/Jetpack%20Compose-Material%203-4285F4?logo=jetpackcompose&logoColor=white" alt="Jetpack Compose Material 3"></a>
  <a href="https://github.com/square/okhttp"><img src="https://img.shields.io/badge/OkHttp-4.12.0-00897B" alt="OkHttp 4.12.0"></a>
</p>

[Download the latest release](https://github.com/OfkoloBai/OriousQuake/releases/latest) · [License](LICENSE)

</div>

## About

OriousQuake is an Android client for earthquake early warnings (EEW) and rapid earthquake reports. It brings together public data sources such as [Wolfx Open API](https://wolfx.jp/zh/docs/open-api), [WHEWS](https://api.beecld.com/docs#overview), [USGS](https://earthquake.usgs.gov/), and [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) to deliver real-time alerts, earthquake information, and history on your phone.

## Features

- **Real-time EEW alerts**: Receive EEW reports and get notified through standard notifications, heads-up banners, or full-screen alarms. Revised reports for the same event update the active alarm in place without interrupting its alert sound, while cancellation reports dismiss it. Identical EEW reports arriving from different APIs such as Wolfx and WHEWS are deduplicated and merged automatically, with the contributing APIs shown on the event.
- **Home dashboard and arrival countdown**: See active alerts, recent earthquakes, and data-source status at a glance. Set “My location” to estimate P/S-wave arrival times and start a countdown.
- **Earthquake information and maps**: Browse multi-source lists with filters, sorting, and search, then switch to a full-screen earthquake distribution map or open detailed epicenter maps colored by magnitude and depth.
- **Specialized earthquake details**: View JMA seismic intensity and long-period ground-motion classes, CWA intensity distributions, CENC seismic intensity bulletins, and JMA tsunami information and detailed reports. Multiple reports for the same earthquake are grouped automatically.
- **EEW history and event chains**: Review earlier warnings and revisions, keep unified records for the same event from different APIs with their contributing sources, and follow linked event chains for each earthquake.
- **Notifications and alert thresholds**: Customize alert sounds, vibration, Do Not Disturb, and per-source thresholds; when several notifications have sounds, they play one after another in full.
- **Data sources and customization**: Check source connection status, load earthquake lists online, add custom data sources, and archive or export data locally.
- **Filters and history**: Filter earthquake information and EEW history by magnitude, intensity, and custom date/time ranges, with source filters for EEW; when filters are active, invert the complete filtered result. EEW history includes a draggable scrollbar, and history and archive limits accept direct numeric entry.
- **Smooth experience**: Enjoy more responsive scrolling through long earthquake lists, smoother filter transitions, and less flicker when switching views.
- **Appearance and languages**: Choose light, dark, system, or pure-black themes and the color-book palette; custom accent colors support HSV/RGB color pickers, gradient sliders, and hex input. Use the app in Simplified Chinese, Traditional Chinese, English, or Japanese.

## Screenshots

| Home · monitoring status and live EEW card | Earthquakes · multi-source filters, sorting, and map entry |
| --- | --- |
| <img src="screenshots/home.png" width="320" alt="Home"> | <img src="screenshots/earthquakes.png" width="320" alt="Earthquakes"> |
| **EEW history** · multi-report records and reception times | **EEW history detail** · report chain, details, and epicenter map |
| <img src="screenshots/eew-history.png" width="320" alt="EEW history"> | <img src="screenshots/eew-detail.png" width="320" alt="EEW history detail"> |
| **EEW notification** · expanded epicenter map | **Earthquake detail** · parameters, epicenter map, and event-chain entry |
| <img src="screenshots/eew-notification-map.png" width="320" alt="EEW notification map"> | <img src="screenshots/quake-detail.png" width="320" alt="Earthquake detail"> |
| **Earthquake page map** · full-screen map with colored epicenter dots | **Appearance settings** · independent default zoom for each map type |
| <img src="screenshots/quake-map.png" width="320" alt="Earthquake page map"> | <img src="screenshots/map-zoom-settings.png" width="320" alt="Default epicenter map zoom settings"> |
| **JMA earthquake detail** · shindo, map, and detailed messages | **About · color-book swatches** · legend colors and ticks |
| <img src="screenshots/jma-detail.png" width="320" alt="JMA earthquake detail"> | <img src="screenshots/color-book.png" width="320" alt="Color book"> |

## Download and Installation

See [Releases](https://github.com/OfkoloBai/OriousQuake/releases/latest) for the latest version:

| File | Description |
| --- | --- |
| `OriousQuake-x.y.z-release.apk` | Official APK, ready to install |
| `OriousQuake-x.y.z-release.zip` | Release package: APK + `LICENSE` + installation notes |

- Requirements: Android 8.0 or later (minSdk 26, targetSdk 35)
- Installation: allow your browser or file manager to install unknown apps, then open the APK. Newer builds signed with the same key can be installed over older versions without losing data.
- Auto-update: release builds include optional automatic updates (off by default). Check manually under Settings › Update, or enable automatic checks and downloads. Debug builds do not include this feature.

For the full changelog and earlier versions, see [Releases](https://github.com/OfkoloBai/OriousQuake/releases).

## User Community

Want to talk about earthquake early warnings, share tips, report a problem, or suggest a feature? Join the OriousQuake community on QQ.

<div align="center">

<a href="https://qm.qq.com/q/4KWAQNHDiw"><img src="assets/qq-group-qr.png" width="220" alt="OriousQuake user community QQ group QR code"></a>

**QQ group number: 1141953411** · [Join the group chat](https://qm.qq.com/q/4KWAQNHDiw)

</div>

## License

OriousQuake is copyrighted by [Orious Studio](https://github.com/OfkoloBai) and offered free of charge to individual users: you may install it on your own devices and use it for personal, non-commercial purposes. You are welcome to download and use it.

The full terms are in [LICENSE](LICENSE) and can also be read offline in the app under Settings > About > License. Commercial or other uses are governed by that license; third-party open-source components follow their respective licenses, which are available under Settings > About > Open-source licenses.

## Data Sources

Earthquake early warning and rapid report information is provided by [Wolfx Open API](https://wolfx.jp/zh/docs/open-api), [WHEWS](https://api.beecld.com/docs#overview), [USGS](https://earthquake.usgs.gov/) via WHEWS, and [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq), and is for reference only and does not represent official releases; always follow official warning information and safety guidance.

---

[Orious Studio](https://github.com/OfkoloBai)
