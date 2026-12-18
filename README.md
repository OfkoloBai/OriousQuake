<div align="center">

<img src="icon.png" width="112" alt="OriousQuake 图标">

# OriousQuake

地震预警与地震速报客户端（Android）

支持语言：[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md)

<p>
  <a href="https://kotlinlang.org/"><img src="https://img.shields.io/badge/Kotlin-2.0.21-7F52FF?logo=kotlin&logoColor=white" alt="Kotlin 2.0.21"></a>
  <a href="https://developer.android.com/"><img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white" alt="Android 8.0+"></a>
  <a href="https://developer.android.com/jetpack/compose"><img src="https://img.shields.io/badge/Jetpack%20Compose-Material%203-4285F4?logo=jetpackcompose&logoColor=white" alt="Jetpack Compose Material 3"></a>
  <a href="https://square.github.io/okhttp/"><img src="https://img.shields.io/badge/OkHttp-4.12.0-00897B" alt="OkHttp 4.12.0"></a>
</p>

[下载最新版本](https://github.com/OfkoloBai/OriousQuake/releases/latest) · [许可协议](LICENSE)

</div>

## 关于

OriousQuake 是一款 Android 平台的地震预警与地震速报客户端，聚合 [Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、[USGS](https://earthquake.usgs.gov/) 与 [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) 等公开数据源，提供实时 EEW 地震预警与地震信息列表。

主要功能：

- 实时地震预警（EEW）接收、通知与全屏预警
- 我的位置与地震波到达倒计时（按震中距、震源深度和 JMA2001 / AK135 走时表估算 P / S 波到达时间）
- 地震信息列表、按来源筛选、按时间/震级/烈度排序与本地搜索；长地名自动左右滚动显示完整内容；仅有烈度、暂无震中的速报不会以“未知地点”占位卡片出现，待完整信息到达后合并显示，缺失地点但有有效坐标时显示坐标
- GQ 机构名称统一显示为 GQ，Pancakes 仅作为数据源与 API 名称；Pancakes API GQ 同时接入 EEW 地震预警与最近地震列表，支持最小震级接收阈值；GQ 烈度优先采用 MMI，缺失时按 maxPGA 估算；EEW 履历与事件详情显示 GQ 质量、定位台站与定位误差；同一地震被上游以不同事件编号重复发布时按同震规则（发震时刻、地点/震中距、震级）合并为一条，事件详情链条聚合同一震动的规范事件与旧别名下的全部 EEW 报文及通知；地震信息详情 EEW 链条条目的机构徽章位于容器右上角，与震中标题同行，震级、深度、烈度标签另起一行；首页最近地震与地震信息卡片的机构徽章位于卡片右上角、数据源名称标签位于右下角，地震信息卡片的深度与烈度/震度标签紧贴地名下方
- GQ（Pancakes）连接稳定性：独立 WebSocket / HTTP 客户端，20 秒握手超时，2–60 秒指数退避，60 秒内最多 10 次握手；断网立即取消旧连接并等待网络，恢复后立即重连；最小震级调整只刷新列表不重建 WebSocket
- 地震详情弹层新增震中地图：使用 OpenStreetMap 在线栅格图块（失败时回退 Esri 街区图）并带缓存，以 Web Mercator 投影显示陆地、海洋、道路与河流，不绘制经纬网与坐标标注；采用高并发图块请求与低分辨率概览图块先行铺底，打开地图时快速显示区域底图；每次打开默认显示 500 km 视野并支持双指缩放与单指拖动（缩放后仍可拖动，右上角显示当前视野宽度），震中叉号实心填充色遵循震级配色书、描边色遵循震源深度配色书；坐标缺失或无效时不显示地图
- EEW 履历与事件链条记录；支持按来源（带复选框的下拉多选，可同时勾选多个来源，未选时显示“全部”）、震级、烈度/震度与日期时间组合筛选，原日期时间筛选并入统一筛选弹层；删除确认弹窗跟随应用浅色/深色主题（含纯黑模式）与自定义强调色切换配色
- 在线地震载入：一键拉取所有已启用在线通道的地震列表（WHEWS/USGS、Wolfx、Pancakes GQ 与启用 HTTP 自定义地震源），去重后更新地震页与归档；拉取期间显示静音常驻进度通知
- 首页监测状态与各数据源健康状态（实时连接与心跳存活即显示正常，不再因长时间无业务消息误报降级）；点击首页监测卡片可打开“数据源连接详情”底部弹层，查看各数据源连接方式、实时连接、最近通信、最近错误、已启用通道与最小震级阈值；首页监测详情、地震详情与 EEW 详情弹层上划展开时顶部保留状态栏安全区域与 8dp 间距，不会贴住屏幕上边缘
- 提示音、震动、免打扰与预警阈值设置；每个 EEW 来源可独立配置三档阈值与“同时满足（与）/满足任一（或）”关系，且每个来源只显示并保存其实际提供的阈值项目（中国地震预警网等烈度源为震级+CSIS 烈度，日本气象厅/台湾中央气象署为震级+JMA 震度，福建省地震局/ShakeAlert/Early-est 仅震级），升级时旧配置中不适用的条件会自动清空，旧版全局阈值自动迁移为各来源初始配置
- 自定义数据源、本机归档与导出
- 调试日志：结构化展示时间、级别、模块、正文与异常堆栈，支持按级别筛选、导出 TXT 与清空；统一中文日志措辞，主动停止/切换数据源等预期关闭不再记为警告或错误
- 简体中文、English、日本語、繁體中文界面

OriousQuake 对个人用户免费提供，可在自有设备上安装并用于个人、非商业用途；本仓库用于发布正式版安装包与更新说明。

## 截图

| 首页 · 监测状态与最近地震 | 地震信息 · 多来源筛选与排序 |
| --- | --- |
| <img src="screenshots/home.png" width="320" alt="首页"> | <img src="screenshots/earthquakes.png" width="320" alt="地震信息"> |
| **EEW 履历** · 预警记录与接收时间 | **预警阈值** · 分级通知与全屏警报 |
| <img src="screenshots/eew-history.png" width="320" alt="EEW 履历"> | <img src="screenshots/thresholds.png" width="320" alt="预警阈值"> |
| **调试日志** · 结构化日志与级别筛选 | **监测详情弹层** · 顶部安全间距 |
| <img src="screenshots/logs.png" width="320" alt="调试日志"> | <img src="screenshots/monitor-details.png" width="320" alt="监测详情弹层"> |
| **地震详情弹层** · 顶部安全间距 |  |
| <img src="screenshots/quake-details.png" width="320" alt="地震详情弹层"> |  |
| **EEW 履历删除弹窗** · 深色主题 |  |
| <img src="screenshots/delete-dialog.png" width="320" alt="EEW 履历删除弹窗"> |  |
| **震中地图** · 震级填充与深度描边 | **EEW 履历筛选** · 来源、范围与日期时间 |
| <img src="screenshots/quake-map.png" width="320" alt="震中地图"> | <img src="screenshots/eew-filter.png" width="320" alt="EEW 履历筛选"> |
| **在线载入** · 进度通知 |  |
| <img src="screenshots/online-pull.png" width="320" alt="在线载入进度通知"> | <img src="screenshots/eew-multi-select-menu.png" width="320" alt="EEW 履历来源下拉多选"> |
| <img src="screenshots/eew-multi-select.png" width="320" alt="EEW 履历多选来源筛选结果"> |  |

## 下载与安装

最新版本见 [Releases](https://github.com/OfkoloBai/OriousQuake/releases/latest)：

| 文件 | 说明 |
| --- | --- |
| `OriousQuake-x.y.z-release.apk` | 正式版安装包，直接安装 |
| `OriousQuake-x.y.z-release.zip` | 互联网发布包：APK + `LICENSE` + 安装说明 |

- 系统要求：Android 8.0 及以上（minSdk 26，targetSdk 35）
- 安装方式：允许浏览器或文件管理器的“安装未知来源应用”权限后打开 APK 安装
- 升级：同一签名密钥的旧版本可直接覆盖安装，数据保留
- 本软件不内置自动更新，请回到本仓库 Releases 获取新版本

完整更新记录见 [Releases](https://github.com/OfkoloBai/OriousQuake/releases)。

## 许可协议

OriousQuake 的著作权归 Orious Studio 所有，对个人用户免费：可在自有设备上安装并用于个人、非商业用途，欢迎下载使用。

完整条款见 [LICENSE](LICENSE)，也可在应用内“设置 > 关于 > 许可协议”离线查看。商用或其他用途请以该协议为准；第三方开源组件遵循其各自许可证，可在“设置 > 关于 > 开源许可”了解。

## 数据来源

地震预警与速报信息由 [Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、经 WHEWS 获取的 [USGS](https://earthquake.usgs.gov/) 与 [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) 提供，仅作信息参考，不代表官方发布；请始终以官方发布的预警信息与避险指引为准。

---

Orious Studio
