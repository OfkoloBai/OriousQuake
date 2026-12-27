<div align="center">

<img src="icon.png" width="112" alt="OriousQuake 图标">

# OriousQuake

地震预警与地震速报客户端（Android）

支持语言：[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md)

<p>
  <a href="https://kotlinlang.org/"><img src="https://img.shields.io/badge/Kotlin-2.0.21-7F52FF?logo=kotlin&logoColor=white" alt="Kotlin 2.0.21"></a>
  <a href="https://developer.android.com/"><img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white" alt="Android 8.0+"></a>
  <a href="https://developer.android.com/jetpack/compose"><img src="https://img.shields.io/badge/Jetpack%20Compose-Material%203-4285F4?logo=jetpackcompose&logoColor=white" alt="Jetpack Compose Material 3"></a>
  <a href="https://github.com/square/okhttp"><img src="https://img.shields.io/badge/OkHttp-4.12.0-00897B" alt="OkHttp 4.12.0"></a>
</p>

[下载最新版本](https://github.com/OfkoloBai/OriousQuake/releases/latest) · [许可协议](LICENSE)

</div>

## 关于

OriousQuake 是一款面向 Android 的地震预警（EEW）与地震速报客户端。它聚合 [Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、[USGS](https://earthquake.usgs.gov/) 与 [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) 等公开数据源，在手机上提供实时预警、地震信息与历史记录。

## 主要功能

- **实时地震预警**：接收 EEW，通过普通通知、横幅通知或全屏警报提醒；同一事件的修订报会原位刷新全屏内容而不打断提示音，取消报会撤销警报。来自 Wolfx、WHEWS 等不同 API 的同一 EEW 会自动去重合并，并追踪显示实际 API 来源。
- **首页与到达倒计时**：展示当前预警、最近地震与数据源状态；设置“我的位置”后可估算 P / S 波到达时间并倒计时。
- **地震信息与地图**：多来源列表，支持筛选、排序与搜索；一键切换全屏地震分布图，查看按震级和深度着色的震中地图及地震详情。
- **专项地震信息**：集中呈现 JMA 震度与长周期震度、CWA 震度分布、CENC 烈度速报，以及 JMA 海啸信息与详细电文；同一地震的多份报告自动聚合。
- **EEW 履历与事件链**：记录历次预警和修订报，自动合并来自不同 API 的同一事件及其来源，并串联同一地震的事件链，便于回看。
- **通知与预警阈值**：自定义提示音、振动、免打扰及分来源预警阈值，多个通知提示音按送达顺序完整播放。
- **数据源与自定义**：查看各数据源连接状态，支持在线载入地震列表、自定义数据源、本机归档与导出。
- **筛选与历史**：地震信息与 EEW 履历支持按震级、烈度/震度与自定义日期时间筛选，EEW 还支持按来源筛选；启用筛选后可对全部已应用条件的结果整体反选。EEW 履历提供可拖动滚动条，历史条数与归档上限支持直接输入。
- **流畅体验**：优化地震信息长列表滑动与筛选切换体验，减少界面切换时的闪烁。
- **外观与语言**：支持浅色、深色、跟随系统、纯黑模式与配色书色卡，自定义主题色可通过 HSV / RGB 色面、渐变滑轨或十六进制输入选择；提供简体中文、繁體中文、English 和日本語界面。

## 截图

| 首页 · 监测状态与实时 EEW 卡片 | 地震信息 · 多来源筛选、排序与地图入口 |
| --- | --- |
| <img src="screenshots/home.png" width="320" alt="首页"> | <img src="screenshots/earthquakes.png" width="320" alt="地震信息"> |
| **EEW 履历** · 多报记录与接收时间 | **EEW 履历详情** · 多报链路、报告信息与震中地图 |
| <img src="screenshots/eew-history.png" width="320" alt="EEW 履历"> | <img src="screenshots/eew-detail.png" width="320" alt="EEW 履历详情"> |
| **EEW 通知** · 展开查看震中地图 | **地震详情** · 参数、震中地图与事件链条入口 |
| <img src="screenshots/eew-notification-map.png" width="320" alt="EEW 通知地图"> | <img src="screenshots/quake-detail.png" width="320" alt="地震详情"> |
| **地震页分布图** · 全屏地图与彩色震中圆点 | **外观设置** · 各类震中地图默认缩放独立调节 |
| <img src="screenshots/quake-map.png" width="320" alt="地震页分布图"> | <img src="screenshots/map-zoom-settings.png" width="320" alt="震中地图默认缩放设置"> |
| **JMA 地震详情** · 震度、地图与详细电文 | **关于 · 配色书色卡** · 图例配色与刻度 |
| <img src="screenshots/jma-detail.png" width="320" alt="JMA 地震详情"> | <img src="screenshots/color-book.png" width="320" alt="配色书色卡"> |

## 下载与安装

最新版本见 [Releases](https://github.com/OfkoloBai/OriousQuake/releases/latest)：

| 文件 | 说明 |
| --- | --- |
| `OriousQuake-x.y.z-release.apk` | 正式版安装包，直接安装 |
| `OriousQuake-x.y.z-release.zip` | 发布包：APK + `LICENSE` + 安装说明 |

- 系统要求：Android 8.0 及以上（minSdk 26，targetSdk 35）
- 安装：允许浏览器或文件管理器安装未知来源应用，然后打开 APK 安装；同一签名密钥的旧版本可直接覆盖升级，数据会保留。
- 自动更新：正式版内置可选自动更新（默认关闭），可在“设置 › 更新”中手动检查或开启自动检查与下载；调试版不包含该功能。

完整更新记录与历史版本见 [Releases](https://github.com/OfkoloBai/OriousQuake/releases)。

## 用户交流群

想聊聊地震预警、分享使用心得，或者反馈问题、提出建议？欢迎加入 OriousQuake 用户交流群。

<div align="center">

<a href="https://qm.qq.com/q/4KWAQNHDiw"><img src="assets/qq-group-qr.png" width="220" alt="OriousQuake 用户交流群二维码"></a>

**QQ 群号：1141953411** · [点击链接加入群聊](https://qm.qq.com/q/4KWAQNHDiw)

</div>

## 许可协议

OriousQuake 的著作权归 [Orious Studio](https://github.com/OfkoloBai) 所有，对个人用户免费：可在自有设备上安装并用于个人、非商业用途，欢迎下载使用。

完整条款见 [LICENSE](LICENSE)，也可在应用内“设置 > 关于 > 许可协议”离线查看。商用或其他用途请以该协议为准；第三方开源组件遵循其各自许可证，可在“设置 > 关于 > 开源许可”了解。

## 数据来源

地震预警与速报信息由 [Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、经 WHEWS 获取的 [USGS](https://earthquake.usgs.gov/) 与 [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) 提供，仅作信息参考，不代表官方发布；请始终以官方发布的预警信息与避险指引为准。

---

[Orious Studio](https://github.com/OfkoloBai)
