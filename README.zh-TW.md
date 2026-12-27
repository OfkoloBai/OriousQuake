<div align="center">

<img src="icon.png" width="112" alt="OriousQuake 圖示">

# OriousQuake

地震預警與地震速報用戶端（Android）

支援語言：[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md)

<p>
  <a href="https://kotlinlang.org/"><img src="https://img.shields.io/badge/Kotlin-2.0.21-7F52FF?logo=kotlin&logoColor=white" alt="Kotlin 2.0.21"></a>
  <a href="https://developer.android.com/"><img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white" alt="Android 8.0+"></a>
  <a href="https://developer.android.com/jetpack/compose"><img src="https://img.shields.io/badge/Jetpack%20Compose-Material%203-4285F4?logo=jetpackcompose&logoColor=white" alt="Jetpack Compose Material 3"></a>
  <a href="https://github.com/square/okhttp"><img src="https://img.shields.io/badge/OkHttp-4.12.0-00897B" alt="OkHttp 4.12.0"></a>
</p>

[下載最新版本](https://github.com/OfkoloBai/OriousQuake/releases/latest) · [許可協議](LICENSE)

</div>

## 關於

OriousQuake 是一款面向 Android 的地震預警（EEW）與地震速報用戶端。它彙整 [Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、[USGS](https://earthquake.usgs.gov/) 與 [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) 等公開資料來源，在手機上提供即時預警、地震資訊與歷史紀錄。

## 主要功能

- **即時地震預警**：接收 EEW，並透過一般通知、橫幅通知或全螢幕警報提醒；同一事件的修訂報會原位更新全螢幕內容且不中斷提示音，取消報則會撤銷警報。來自 Wolfx、WHEWS 等不同 API 的同一 EEW 會自動去重合併，並追蹤顯示實際 API 來源。
- **首頁與抵達倒數**：顯示目前預警、最近地震與資料來源狀態；設定「我的位置」後可估算 P / S 波抵達時間並倒數計時。
- **地震資訊與地圖**：多來源列表，支援篩選、排序與搜尋；一鍵切換全螢幕地震分布圖，檢視依震級與深度著色的震央地圖及地震詳情。
- **專項地震資訊**：集中呈現 JMA 震度與長週期震度、CWA 震度分布、CENC 烈度速報，以及 JMA 海嘯資訊與詳細電文；同一地震的多份報告自動彙整。
- **EEW 履歷與事件鏈**：記錄歷次預警與修訂報，自動合併來自不同 API 的同一事件及其來源，並串連同一地震的事件鏈，方便回顧。
- **通知與預警門檻**：自訂提示音、震動、勿擾模式及分來源預警門檻，多個通知提示音會依送達順序完整播放。
- **資料來源與自訂**：檢視各資料來源連線狀態，支援線上載入地震列表、自訂資料來源、本機封存與匯出。
- **篩選與歷史**：地震資訊與 EEW 履歷支援依震級、烈度/震度與自訂日期時間篩選，EEW 還支援依來源篩選；啟用篩選後可對全部已套用條件的結果整體反選。EEW 履歷提供可拖曳捲軸，歷史筆數與封存上限支援直接輸入。
- **流暢體驗**：最佳化地震資訊長列表滑動與篩選切換體驗，減少介面切換時的閃爍。
- **外觀與語言**：支援淺色、深色、跟隨系統、純黑模式與配色書色卡，自訂主題色可透過 HSV / RGB 色面、漸層滑軌或十六進位輸入選擇；提供簡體中文、繁體中文、English 與日本語介面。

## 螢幕截圖

| 首頁 · 監測狀態與即時 EEW 卡片 | 地震資訊 · 多來源篩選、排序與地圖入口 |
| --- | --- |
| <img src="screenshots/home.png" width="320" alt="首頁"> | <img src="screenshots/earthquakes.png" width="320" alt="地震資訊"> |
| **EEW 履歷** · 多報紀錄與接收時間 | **EEW 履歷詳情** · 多報鏈條、報告資訊與震央地圖 |
| <img src="screenshots/eew-history.png" width="320" alt="EEW 履歷"> | <img src="screenshots/eew-detail.png" width="320" alt="EEW 履歷詳情"> |
| **EEW 通知** · 展開查看震央地圖 | **地震詳情** · 參數、震央地圖與事件鏈條入口 |
| <img src="screenshots/eew-notification-map.png" width="320" alt="EEW 通知地圖"> | <img src="screenshots/quake-detail.png" width="320" alt="地震詳情"> |
| **地震頁分布圖** · 全螢幕地圖與彩色震央圓點 | **外觀設定** · 各類震央地圖預設縮放獨立調節 |
| <img src="screenshots/quake-map.png" width="320" alt="地震頁分布圖"> | <img src="screenshots/map-zoom-settings.png" width="320" alt="震央地圖預設縮放設定"> |
| **JMA 地震詳情** · 震度、地圖與詳細電文 | **關於 · 配色書色卡** · 圖例配色與刻度 |
| <img src="screenshots/jma-detail.png" width="320" alt="JMA 地震詳情"> | <img src="screenshots/color-book.png" width="320" alt="配色書色卡"> |

## 下載與安裝

最新版本見 [Releases](https://github.com/OfkoloBai/OriousQuake/releases/latest)：

| 檔案 | 說明 |
| --- | --- |
| `OriousQuake-x.y.z-release.apk` | 正式版安裝包，直接安裝 |
| `OriousQuake-x.y.z-release.zip` | 發布包：APK + `LICENSE` + 安裝說明 |

- 系統需求：Android 8.0 以上（minSdk 26，targetSdk 35）
- 安裝：允許瀏覽器或檔案管理員安裝未知來源應用程式，再開啟 APK 安裝；相同簽章金鑰的舊版本可直接覆寫升級，資料會保留。
- 自動更新：正式版內建可選自動更新（預設關閉），可在「設定 › 更新」中手動檢查，或開啟自動檢查與下載；偵錯版不包含此功能。

完整更新紀錄與歷史版本見 [Releases](https://github.com/OfkoloBai/OriousQuake/releases)。

## 使用者交流群

想聊聊地震預警、分享使用心得，或回報問題、提出建議？歡迎加入 OriousQuake 使用者交流群。

<div align="center">

<a href="https://qm.qq.com/q/4KWAQNHDiw"><img src="assets/qq-group-qr.png" width="220" alt="OriousQuake 使用者交流群二維碼"></a>

**QQ 群組號碼：1141953411** · [點擊連結加入群聊](https://qm.qq.com/q/4KWAQNHDiw)

</div>

## 許可協議

OriousQuake 的著作權歸 [Orious Studio](https://github.com/OfkoloBai) 所有，對個人使用者免費：可在自有裝置上安裝並用於個人、非商業用途，歡迎下載使用。

完整條款見 [LICENSE](LICENSE)，也可在應用程式內「設定 > 關於 > 許可協議」離線查看。商用或其他用途請以該協議為準；第三方開源元件遵循各自許可證，可在「設定 > 關於 > 開源許可」瞭解。

## 資料來源

地震預警與速報資訊由 [Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、經 WHEWS 取得的 [USGS](https://earthquake.usgs.gov/) 與 [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) 提供，僅供資訊參考，不代表官方發布；請始終以官方發布的預警資訊與避險指引為準。

---

[Orious Studio](https://github.com/OfkoloBai)
