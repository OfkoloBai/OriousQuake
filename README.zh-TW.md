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

OriousQuake 是一款 Android 平台的地震預警與地震速報用戶端，整合 [Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、[USGS](https://earthquake.usgs.gov/) 與 [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) 等公開資料來源，提供即時 EEW 地震預警與地震資訊列表。

主要功能：

- 即時地震預警（EEW）接收、通知與全螢幕預警
- EEW 多事件輪播：首頁同時存在多條未過期的地震預警時，以可橫向滑動的輪播卡片呈現，預設每 5 秒自動切換下一條；手指接觸卡片或內嵌地圖時暫停自動切換，鬆手後重新計時；長按卡片 1 秒可確認刪除並忽略該事件 24 小時
- 我的位置與地震波抵達倒數（依震央距、震源深度與 JMA2001 / AK135 走時表估算 P / S 波抵達時間）
- 地震資訊列表、依來源篩選、依時間／規模／震度排序與本機搜尋；長地名自動左右捲動顯示完整內容；僅有烈度、暫無震央的速報不會以「未知地點」佔位卡片出現，待完整資訊到達後合併顯示，缺失地點但有有效座標時顯示座標；支援清單與全螢幕地震分布地圖一鍵切換，篩選、搜尋、排序與來源條件在地圖中繼續生效，地圖上以彩色圓點顯示震央並依規模、深度與發震時間著色
- GQ 機關名稱統一顯示為 GQ，Pancakes 僅作為資料來源與 API 名稱；Pancakes API GQ 同時接入 EEW 地震預警與最近地震列表，支援最小規模接收門檻；GQ 烈度優先採用上游提供的 MMI，缺失時依 GlobalQuake 的 PGA→MMI 門檻表（0.5–1972 Gal 對應 I–XII 度）換算；EEW 履歷與事件詳情顯示 GQ 品質、定位測站與定位誤差；同一地震被上游以不同事件編號重複發布時，依發震時刻、地點／震央距離與規模合併為一筆，事件詳情鏈條聚合同一震動的規範事件與舊別名下的全部 EEW 報文及通知；地震資訊詳情 EEW 鏈條條目的機關徽章位於容器右上角，與震央標題同行，規模、深度、烈度標籤另起一行；首頁最近地震與地震資訊卡片的機關徽章位於卡片右上角、資料來源名稱標籤位於右下角，地震資訊卡片的深度與烈度/震度標籤緊貼地名下方
- GQ（Pancakes）連線穩定性：獨立的 WebSocket / HTTP 用戶端、20 秒握手逾時、2–60 秒指数退避、60 秒內最多 10 次握手；斷網立即取消舊連線並等待網路，恢復後立即重連；規模門檻調整只刷新清單不重建 WebSocket
- 震央地圖：首頁 EEW 卡片、強震警報頁、EEW 履歷詳情、地震詳情、CENC 烈度等值線圖與地震頁全螢幕分布地圖均使用線上柵格地圖；支援自動選擇最快圖磚源，也可固定為高德、Esri World Street Map 或 OpenStreetMap，並分別依 GCJ-02 / WGS-84 換算；震央叉號實心填色遵循震級配色書、描邊遵循震源深度配色書；支援單指拖動、雙指縮放，點擊「震央位置」重設，座標缺失或無效時不顯示地圖。展開的 EEW 通知與歷史地震通知也會顯示同一色系的震央地圖快照，折疊時只顯示彩色正文。設定 › 外觀 › 震央地圖預設縮放可依首頁預警卡片、強震警報頁、EEW 履歷詳情、地震詳情、烈度等值線圖、地震頁分布圖、EEW 通知地圖與歷史地震通知地圖分別設定 1–17 級預設視野；各滑桿互不影響，預設 9 級保持原有視野，每升一級約放大 25%，手動調整過的鏡頭不受影響
- EEW 履歷與事件鏈條紀錄；支援依來源（帶核取方塊的下拉多選，可同時勾選多個來源，未選時顯示「全部」）、震級、烈度/震度與日期時間組合篩選，原日期時間篩選併入統一篩選彈層；刪除確認彈窗跟隨應用淺色/深色主題（含純黑模式）與自訂強調色切換配色
- 線上地震載入：一鍵拉取所有已啟用線上通道的地震列表（WHEWS/USGS、Wolfx、Pancakes GQ 與啟用 HTTP 自訂地震源），去重後更新地震頁與封存；拉取期間顯示靜音常駐進度通知
- 首頁監測狀態與各資料來源健康狀態（即時連線與心跳存活即顯示正常，不再因長時間無業務訊息誤報降級）；點擊首頁監測卡片可開啟「資料來源連線詳情」底部彈層，查看各資料來源連線方式、即時連線、最近通訊、最近錯誤、已啟用通道與最小震級閾值；首頁監測詳情、地震詳情與 EEW 詳情彈層上劃展開時頂部保留狀態列安全區域與 8dp 間距，不會貼住螢幕上邊緣
- 提示音、震動、勿擾與預警閾值設定；每個 EEW 來源可獨立設定三檔閾值與「同時滿足（與）／滿足任一（或）」關係，且每個來源只顯示並儲存其實際提供的閾值項目（中國地震預警網等烈度來源為震級＋CSIS 烈度，日本氣象廳／台灣中央氣象署為震級＋JMA 震度，福建省地震局／ShakeAlert／Early-est 僅震級），升級時舊設定中不適用的條件會自動清空，舊版全域閾值自動遷移為各來源初始設定
- 通知：EEW 支援一般通知、橫幅通知與全螢幕警報，歷史地震支援橫幅與一般通知；重要參數依配色書著色，展開後顯示震央地圖；點擊 EEW 或歷史地震通知直接開啟對應詳情，原通知自動消失
- 地震專項資訊：JMA 地震詳情（震源候選、各產品電文、都道府縣／區域／市町村／測站分級震度與長週期震度、長文段折疊）、JMA 海嘯與特別地震資訊；CWA 震度分布與 CENC 烈度速報；同一地震的多份報告自動聚合，可展開歷史報告並查看對應詳情
- 外觀與設定：支援淺色、深色、跟隨系統與純黑模式，預設主題色、桌布取色與自訂強調色；關於頁提供配色書色卡，展示應用實際使用的配色書映射（含細分的海嘯高度刻度）；支援地圖圖磚源、封存筆數上限、日誌長按複製與恢復出廠設定
- 自訂資料來源、本機封存與匯出
- 近期增強：後端監測改為依事件與下次執行時間喚醒，待機時不再以 1–5 秒週期檢查連線、校準或重試，沒有有效預警時小工具倒數不再每秒更新；合併來源活躍狀態的寫入並略過未變動的地震封存，WHEWS 即時推送在線時 Wolfx 的重複 CWA 輪詢降為每 30 秒，震波進度條將刷新限制為每秒 20 次並重用條帶繪製快取，降低後端耗電與預警卡片的繪製開銷
- 自動更新提示（1.26.203）：正式版開啟自動更新後，自動檢查發現可用新版本時會彈出更新提示；已下載並驗證通過的待安裝版本也會提示，手動檢查、已是最新版本或檢查失敗時不彈出，提示顯示失敗不會影響背景下載與驗證
- EEW 履歷事件級合併與時效過濾（1.26.204、1.26.205）：同一地震因上游事件編號變更或重複判定差異而被拆開的多筆修訂依遞移關係合併為一張卡片，相同報告序號僅保留最新修訂，列表統計改稱「事件」；接收時間較發震時間晚超過 1 小時的舊歷史重播報文不再寫入，讀取時也自動隱藏
- GQ（Pancakes）連線恢復與告警降噪（1.26.206）：斷網、網域名稱解析失敗時等待網路恢復後自動重連，即時推送暫時不可用但近期 HTTP 列表校準仍新鮮時維持降級狀態而不誤報異常；斷網或可恢復的網路異常僅記錄資訊，單筆詳情補全失敗依指數退避重試（最長 30 分鐘），不影響其他事件
- 地震詳情與列表體驗（1.26.207–1.26.210）：GQ 列表從本機封存補回近期仍滿足最小規模門檻的歷史事件（上游介面僅回傳最近約 3 小時）；JMA、CWA、CENC 的震度／烈度分布與詳細電文改為逐筆延遲載入，只渲染可見列，展開都道府縣→區域→市町村→測站（或省→市→區縣→測站）等子層時只重建可見項目並帶淡入與位移過渡；詳情彈層在內容未捲到頂端時下滑只捲動列表，捲到頂端後繼續下拉才會收起；JMA 詳情標題與地圖之間恢復間距與分隔線，CWA 詳情「最大烈度」改為「最大震度」，CENC 測站列表逐層依烈度由高到低排序
- EEW 履歷首次接收時間與彈層防誤觸（1.26.211）：「接收於」顯示該地震 EEW 第一次被用戶端真實收到的時刻（卡片含秒、詳情不含秒），不再隨最新一報變化，列表仍依最新接收活動排序；EEW 履歷詳情彈層同樣在內容未到頂端時下滑只捲動列表、不誤觸關閉
- 效能與功耗最佳化（1.26.212）：即時推送只更新各資料來源的最近通訊時間，不再連帶刷新整份應用狀態與首頁列表；首頁的監測摘要、資料來源健康狀態與 JMA 海嘯卡片僅在結論變化時刷新，「最近通訊」只更新所在的那一行；EEW 履歷與地震詳情的事件鏈條改為在報告或通知寫入、刪除後即時讀取，不再每秒查詢資料庫，減少背景執行緒與介面刷新的開銷
- KMA 預警發震時間修正（1.26.213）：經 WHEWS 即時推送接收的韓國氣象廳（KMA）地震預警，在首頁預警卡片、通知與 EEW 履歷中的發震時間已按官方時刻修正，不再早 9 小時；KMA 普通地震情報與其他機構來源不受影響
- 偵錯日誌：結構化顯示時間、等級、模組、正文與異常堆疊，支援依等級與關鍵字篩選（多個關鍵字須同時命中、支援雙引號片語、不分大小寫）、匯出 TXT 與清除；清除僅處理目前符合的日誌，匯出始終包含全部日誌；統一中文日誌措辭，主動停止／切換資料來源等預期關閉不再記為警告或錯誤
- 简体中文、English、日本語、繁體中文介面

OriousQuake 對個人使用者免費提供，可在自有裝置上安裝並用於個人、非商業用途；本儲存庫用於發布正式版安裝包與更新說明。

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
| `OriousQuake-x.y.z-release.zip` | 網路發布包：APK + `LICENSE` + 安裝說明 |

- 系統需求：Android 8.0 以上（minSdk 26，targetSdk 35）
- 安裝方式：允許瀏覽器或檔案管理員的「安裝未知來源應用程式」權限後開啟 APK 安裝
- 升級：相同簽章金鑰的舊版本可直接覆寫安裝，資料保留
- 正式版內建可選自動更新（預設關閉）：可在「設定 › 更新」中手動檢查新版本，或開啟「自動檢查並下載更新」；下載完成後驗證 APK 的 SHA-256、套件名稱、版本與發布簽章一致，再交由系統安裝器完成升級；偵錯版不包含此功能

完整更新紀錄見 [Releases](https://github.com/OfkoloBai/OriousQuake/releases)。

## 許可協議

OriousQuake 的著作權歸 [Orious Studio](https://github.com/OfkoloBai) 所有，對個人使用者免費：可在自有裝置上安裝並用於個人、非商業用途，歡迎下載使用。

完整條款見 [LICENSE](LICENSE)，也可在應用程式內「設定 > 關於 > 許可協議」離線查看。商用或其他用途請以該協議為準；第三方開源元件遵循各自許可證，可在「設定 > 關於 > 開源許可」瞭解。

## 資料來源

地震預警與速報資訊由 [Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、經 WHEWS 取得的 [USGS](https://earthquake.usgs.gov/) 與 [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) 提供，僅供資訊參考，不代表官方發布；請始終以官方發布的預警資訊與避險指引為準。

---

[Orious Studio](https://github.com/OfkoloBai)
