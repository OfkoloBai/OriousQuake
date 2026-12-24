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

OriousQuake is an Android client for earthquake early warnings (EEW) and rapid earthquake reports. It aggregates public data sources such as [Wolfx Open API](https://wolfx.jp/zh/docs/open-api), [WHEWS](https://api.beecld.com/docs#overview), [USGS](https://earthquake.usgs.gov/), and [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq), providing real-time EEW alerts and earthquake information lists.

Features:

- Real-time Earthquake Early Warning (EEW) reception, notifications, and full-screen alerts
- Multi-event EEW carousel: when several unexpired warnings are present on the home screen, they appear as swipeable carousel cards that advance every 5 seconds; touching a card or its embedded map pauses auto-advance and the timer restarts after release; long-press a card for 1 second to remove the event after confirmation and ignore its future reports for 24 hours
- My location and earthquake wave arrival countdown (estimates P/S wave arrival times from epicentral distance, focal depth, and the JMA2001 / AK135 travel-time tables)
- Earthquake list with source filtering, sorting by time, magnitude, or intensity, and local search; long place names scroll horizontally to show the full text; intensity-only reports without an epicenter are not shown as placeholder “Unknown location” cards and are merged once complete data arrives, while missing places with valid coordinates display the coordinates; switch between the list and a full-screen earthquake distribution map with one tap, while filters, search, sorting, and source selection keep working; colored circles mark epicenters by magnitude, depth, and origin time
- GQ is shown as the institution/source name while Pancakes is used only as the data-source/API name; Pancakes API GQ is used for both EEW alerts and the recent-earthquake list, with a minimum-magnitude receive threshold; GQ intensity uses the upstream MMI when provided and otherwise falls back to GlobalQuake's PGA→MMI threshold table (0.5–1972 Gal for I–XII); EEW history and event details show GQ quality, locating stations, and location error; duplicate GQ entries for the same earthquake published under different event IDs are merged by origin time, place/epicentral distance, and magnitude, and event-detail chains aggregate all EEW reports and notifications across the canonical and alias event IDs of the same earthquake; in the earthquake-detail EEW chain, each entry places the institution badge at the top-right corner beside the epicenter title, with magnitude, depth, and intensity chips on their own row below; on home recent-earthquake cards and earthquake info cards the institution badge is at the top-right and the data-source label at the bottom-right, and earthquake info cards place depth and intensity chips right below the place name
- GQ (Pancakes) connection stability: separate WebSocket and HTTP clients, a 20-second handshake timeout, 2–60 second exponential backoff, and at most 10 handshakes per 60 seconds; network loss closes the old connection immediately and waits for the network, then reconnects as soon as it returns; changing the minimum magnitude refreshes the list without rebuilding the WebSocket
- Epicenter maps: the home EEW card, strong-alarm page, EEW history detail, earthquake detail, CENC intensity contour map, and full-screen earthquake distribution map all use online raster maps. Tile sources can be chosen automatically for the fastest response or pinned to Amap, Esri World Street Map, or OpenStreetMap, with GCJ-02 / WGS-84 conversion as appropriate. The epicenter cross is filled with the magnitude-book color and outlined with the focal-depth color; maps support single-finger pan, pinch zoom, and tap “Epicenter location” to reset, and stay hidden when coordinates are missing or invalid. Expanded EEW and earthquake-info notifications also show an epicenter map snapshot in the same colors, hidden while collapsed. Settings › Appearance › Default epicenter map zoom configures independent 1–17 default zoom levels for the home warning card, strong-alarm page, EEW history detail, earthquake detail, intensity contour map, earthquake page distribution map, EEW notification map, and earthquake-info notification map; each slider is independent, the default level 9 keeps the previous view, each step up zooms by about 25%, and manually adjusted cameras are left untouched
- EEW history and event chain records; filter by source (multi-select checkbox dropdown, several sources at once; “All” when none selected), magnitude, intensity/shindo, and date-time in a unified filter sheet (the previous date-time filter moved into it); the delete confirmation dialog follows the app's light/dark theme (including pure black mode) and custom accent colors
- Online earthquake loading: fetch lists from all enabled online channels (WHEWS/USGS, Wolfx, Pancakes GQ, and enabled HTTP custom earthquake sources), deduplicate, then update the earthquake list and archive; a silent ongoing progress notification is shown while loading
- Monitoring status and data source health on the home screen (a live WebSocket with heartbeat is healthy and is not marked degraded just because no business messages arrive for a while); tap the monitoring card to open a Data Source Connection Details sheet with each source's connection mode, real-time status, last activity, last error, enabled channels, and minimum-magnitude thresholds; when expanded upward, the monitor, earthquake, and EEW detail sheets keep a status-bar safe inset plus an 8dp gap at the top instead of touching the screen edge
- Alert sounds, vibration, Do Not Disturb, and warning thresholds; each EEW source independently configures its three alert tiers and its own "all conditions (AND) / any condition (OR)" mode; each source's threshold settings only show and save criteria the source actually provides (CENC and similar CSIS sources: magnitude + CSIS intensity; JMA/CWA: magnitude + JMA shindo; FJ/ShakeAlert/Early-est: magnitude only), and unsupported legacy criteria are cleared on upgrade, with legacy global thresholds migrated as each source's initial settings
- Notifications: EEW supports normal, banner, and full-screen alerts, while earthquake info supports banner and normal notifications; key values are color-coded with the color book, expanded notifications show the epicenter map, and tapping an EEW or earthquake-info notification opens the corresponding detail while dismissing the original notification
- Specialized earthquake data: JMA earthquake details (hypocenter candidates, product messages, prefecture/region/municipality/station shindo and long-period ground motion tables, with collapsible long sections), JMA tsunami and special earthquake information, CWA shindo distribution, and CENC rapid intensity reports; multiple reports for the same earthquake are grouped automatically and historical reports can be expanded to view each report's detail
- Appearance and settings: light, dark, follow-system, and pure-black modes, preset theme colors, wallpaper-based colors, and custom accent colors; the About page's color-book swatches show the mapping actually used by the app, including refined tsunami-height ticks; map tile source selection, archive size limit, long-press log copy, and factory reset
- Custom data sources, local archive, and export
- Recent enhancements: background monitoring now wakes on events and the next scheduled run, so idle sources no longer check connections, calibrations, or retries every 1–5 seconds, and the widget countdown stops refreshing every second when no valid warning is active. Activity timestamps are coalesced and unchanged earthquake archives skip writes; duplicate Wolfx CWA polling slows to every 30 seconds while the WHEWS real-time feed is online, and the wave progress bar caps refreshes at 20 per second while reusing cached stripe paths, reducing background power use and warning-card drawing cost
- Auto-update notification (1.26.203): in the release build with automatic updates enabled, an automatic check that finds a newer version shows an update toast; a previously downloaded and verified update awaiting installation is also announced. No toast is shown for manual checks, when already up to date, or when a check fails, and a toast failure never interrupts background downloading or verification
- Event-level EEW history merging and freshness filtering (1.26.204, 1.26.205): multiple GQ revisions of the same earthquake that were split by upstream event-ID changes or duplicate checks are merged transitively into one card, while revisions with the same report number keep only the latest one; list counts now read “events”. Replayed history reports received more than one hour after their origin time are neither stored nor displayed
- GQ (Pancakes) recovery and quieter alerts (1.26.206): waits for the network after going offline or a DNS failure and reconnects automatically; when the live feed is temporarily unavailable but a recent HTTP list calibration is still fresh, GQ stays degraded without false alarms; offline or recoverable network errors are logged as info only, and failed per-event detail loads are retried with exponential backoff up to 30 minutes without blocking other events
- Earthquake details and list experience (1.26.207–1.26.210): the GQ list backfills recent events from the local archive that still meet the minimum magnitude (the upstream endpoint returns only about the last three hours); JMA, CWA, and CENC shindo/intensity distributions and detailed messages are rendered lazily item by item, composing only visible rows, and expanding prefecture → region → municipality → station (or province → city → county → station) rebuilds only visible rows with fade-in and placement transitions; dragging down in a detail sheet scrolls the list while it is not at the top and collapses the sheet only after reaching the top; the JMA detail heading has its original spacing and divider back above it, the CWA detail label reads “maximum shindo” instead of “maximum intensity”, and CENC station lists are sorted from high to low intensity at every level
- EEW history first-received time and sheet drag guard (1.26.211): “Received” shows the moment this earthquake's EEW was first actually received by the client (with seconds on cards, without in the detail sheet), no longer changing with the latest report, while list ordering still follows latest received activity; the EEW history detail sheet also only scrolls the list when dragged down before reaching the top, preventing accidental dismissal
- Performance and power optimizations (1.26.212): live updates now refresh only each source's last-activity time instead of the whole app state and home list; the home monitoring summary, source health, and JMA tsunami card recompose only when their conclusions change, and “last activity” refreshes only its own row; the EEW history and earthquake-detail event chain now read the database when reports or notifications are written or deleted rather than polling every second, cutting background work and UI refreshes
- KMA EEW origin time fix (1.26.213): the origin time of Korea Meteorological Administration (KMA) earthquake early warnings received via the WHEWS live feed is now corrected to the official time in home alert cards, notifications, and EEW history, instead of appearing 9 hours early; regular KMA earthquake bulletins and other agency sources are unaffected
- Place trees and color-book labels (1.26.214): collapsing a parent group in the nested JMA, CWA, or CENC place lists now resets all of its descendant groups, so expanding it again no longer resumes a deep station view; long discrete color-book labels wrap as needed within equal-width columns, keeping names such as “Older than 1 month” fully visible and aligned with the bar
- Sequential notification sounds (1.26.215): notification channels now handle only display, banners, vibration, and DND, while multiple sounding notifications play one by one in delivery order (including mixed EEW and earthquake-history notifications), each finishing before the next begins; a full-screen alarm cancels the notification queue and takes exclusive audio control, and stop or late callbacks cannot interrupt a new sound
- Custom simulated bulletins in debug builds (1.26.217, debug builds only): each report now has its own draft card; you can duplicate the previous report with an auto-incremented report number, edit or delete individual reports and flags, and submit reports at their configured intervals through the real sync, notification, banner, and full-screen alarm paths to test consecutive updates of one event; this debug-only entry is not included in release builds
- Full-screen alarm refresh for later reports (1.26.218): when a later revision of the same EEW event arrives while its full-screen alarm is open, the existing screen updates in place with the new magnitude, estimated maximum intensity, depth, origin and report time, report number, map, and safety guidance without recreating the screen or interrupting alarm audio; a cancellation report withdraws the alarm, later reports do not reopen an alarm the user closed or cancelled, and stale launches cannot overwrite or close a newer session
- Debug logs: structured entries showing time, level, component, message, and stack details, with filtering by level and keywords (case-insensitive; all terms must match; quoted phrases supported), TXT export, and clear; clear removes only currently matched logs while export always includes all saved logs; unified Chinese log wording, and expected shutdowns such as stopping monitoring or switching sources are no longer logged as warnings or errors
- Interface in Simplified Chinese, English, Japanese, and Traditional Chinese

OriousQuake is free for personal use: you may install it on your own devices and use it for personal, non-commercial purposes. This repository publishes official release builds and release notes.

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
- Installation: allow "Install unknown apps" for your browser or file manager, then open the APK to install
- Upgrading: builds signed with the same key can be installed over older versions with data preserved
- Release builds include optional auto-update (off by default): check manually under Settings › Update, or enable automatic checks and downloads; after downloading, the APK's SHA-256, package name, version, and release signing certificate are verified before the system installer completes the upgrade. Debug builds do not include this feature

For the full changelog, see [Releases](https://github.com/OfkoloBai/OriousQuake/releases).

## License

OriousQuake is copyrighted by [Orious Studio](https://github.com/OfkoloBai) and offered free of charge to individual users: you may install it on your own devices and use it for personal, non-commercial purposes. You are welcome to download and use it.

The full terms are in [LICENSE](LICENSE) and can also be read offline in the app under Settings > About > License. Commercial or other uses are governed by that license; third-party open-source components follow their respective licenses, which are available under Settings > About > Open-source licenses.

## Data Sources

Earthquake early warning and rapid report information is provided by [Wolfx Open API](https://wolfx.jp/zh/docs/open-api), [WHEWS](https://api.beecld.com/docs#overview), [USGS](https://earthquake.usgs.gov/) via WHEWS, and [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq), and is for reference only and does not represent official releases; always follow official warning information and safety guidance.

---

[Orious Studio](https://github.com/OfkoloBai)
