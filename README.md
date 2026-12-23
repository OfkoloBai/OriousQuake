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

OriousQuake 是一款 Android 平台的地震预警与地震速报客户端，聚合 [Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、[USGS](https://earthquake.usgs.gov/) 与 [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) 等公开数据源，提供实时 EEW 地震预警与地震信息列表。

主要功能：

- 实时地震预警（EEW）接收、通知与全屏预警
- EEW 多事件轮播：首页同时存在多条未过期的地震预警时，以可横向滑动的轮播卡片展示，默认每 5 秒自动切换下一条；手指接触卡片或内嵌地图时暂停自动切换，松手后重新计时；长按卡片 1 秒可确认删除并忽略该事件 24 小时
- 我的位置与地震波到达倒计时（按震中距、震源深度和 JMA2001 / AK135 走时表估算 P / S 波到达时间）
- 地震信息列表、按来源筛选、按时间/震级/烈度排序与本地搜索；长地名自动左右滚动显示完整内容；仅有烈度、暂无震中的速报不会以“未知地点”占位卡片出现，待完整信息到达后合并显示，缺失地点但有有效坐标时显示坐标；支持列表与全屏地震分布地图一键切换，筛选、搜索、排序与来源条件在地图中继续生效，地图上以彩色圆点显示震中并按震级、深度与发震时间着色
- GQ 机构名称统一显示为 GQ，Pancakes 仅作为数据源与 API 名称；Pancakes API GQ 同时接入 EEW 地震预警与最近地震列表，支持最小震级接收阈值；GQ 烈度优先采用上游给出的 MMI，缺失时按 GlobalQuake 的 PGA→MMI 阈值表（0.5–1972 Gal 对应 I–XII 度）换算；EEW 履历与事件详情显示 GQ 质量、定位台站与定位误差；同一地震被上游以不同事件编号重复发布时按同震规则（发震时刻、地点/震中距、震级）合并为一条，事件详情链条聚合同一震动的规范事件与旧别名下的全部 EEW 报文及通知；地震信息详情 EEW 链条条目的机构徽章位于容器右上角，与震中标题同行，震级、深度、烈度标签另起一行；首页最近地震与地震信息卡片的机构徽章位于卡片右上角、数据源名称标签位于右下角，地震信息卡片的深度与烈度/震度标签紧贴地名下方
- GQ（Pancakes）连接稳定性：独立 WebSocket / HTTP 客户端，20 秒握手超时，2–60 秒指数退避，60 秒内最多 10 次握手；断网立即取消旧连接并等待网络，恢复后立即重连；最小震级调整只刷新列表不重建 WebSocket
- 震中地图：首页 EEW 卡片、强震警报页、EEW 履历详情、地震详情、CENC 烈度等值线图与地震页全屏分布图均使用在线栅格地图；支持自动选择最快图块源，也可固定为高德、Esri World Street Map 或 OpenStreetMap，并分别按 GCJ-02 / WGS-84 换算；震中叉号实心填充遵循震级配色书、描边遵循震源深度配色书；支持单指拖动、双指缩放，点击“震中位置”复位，坐标缺失或无效时不显示地图。展开的 EEW 通知与历史地震通知也会显示同一色系的震中地图快照，折叠时只显示彩色正文。设置 › 外观 › 震中地图默认缩放可按首页预警卡片、强震警报页、EEW 履历详情、地震详情、烈度等值线图、地震页分布图、EEW 通知地图与历史地震通知地图分别设置 1–17 级默认视野；各滑块互不影响，默认 9 级保持原有视野，每升一级约放大 25%，手动调整过的镜头不受影响
- EEW 履历与事件链条记录；支持按来源（带复选框的下拉多选，可同时勾选多个来源，未选时显示“全部”）、震级、烈度/震度与日期时间组合筛选，原日期时间筛选并入统一筛选弹层；删除确认弹窗跟随应用浅色/深色主题（含纯黑模式）与自定义强调色切换配色
- 在线地震载入：一键拉取所有已启用在线通道的地震列表（WHEWS/USGS、Wolfx、Pancakes GQ 与启用 HTTP 自定义地震源），去重后更新地震页与归档；拉取期间显示静音常驻进度通知
- 首页监测状态与各数据源健康状态（实时连接与心跳存活即显示正常，不再因长时间无业务消息误报降级）；点击首页监测卡片可打开“数据源连接详情”底部弹层，查看各数据源连接方式、实时连接、最近通信、最近错误、已启用通道与最小震级阈值；首页监测详情、地震详情与 EEW 详情弹层上划展开时顶部保留状态栏安全区域与 8dp 间距，不会贴住屏幕上边缘
- 提示音、震动、免打扰与预警阈值设置；每个 EEW 来源可独立配置三档阈值与“同时满足（与）/满足任一（或）”关系，且每个来源只显示并保存其实际提供的阈值项目（中国地震预警网等烈度源为震级+CSIS 烈度，日本气象厅/台湾中央气象署为震级+JMA 震度，福建省地震局/ShakeAlert/Early-est 仅震级），升级时旧配置中不适用的条件会自动清空，旧版全局阈值自动迁移为各来源初始配置
- 通知：EEW 支持一般通知、横幅通知与全屏警报，历史地震支持横幅与一般通知；重要参数按配色书着色，展开后显示震中地图；点击 EEW 或历史地震通知直接打开对应详情，原通知自动消失
- 地震专项信息：JMA 地震详情（震源候选、各产品电文、都道府县／区域／市町村／测站分级震度与长周期震度、长文段折叠）、JMA 海啸与特别地震信息；CWA 震度分布与 CENC 烈度速报；同一地震的多份报告自动聚合，可展开历史报告并查看对应详情
- 外观与设置：支持浅色、深色、跟随系统与纯黑模式，预设主题色、壁纸取色与自定义强调色；关于页提供配色书色卡，展示应用实际使用的配色书映射（含细分的海啸高度刻度）；支持地图图块源、归档条数上限、日志长按复制与恢复出厂设置
- 自定义数据源、本机归档与导出
- 近期增强：后台监测改为按事件和下次执行时间唤醒，待机时不再以 1–5 秒周期检查连接、校准或重试，无有效预警时小组件倒计时不再每秒刷新；合并来源活跃状态的写入并跳过未变化的地震归档，WHEWS 实时推送在线时 Wolfx 的重复 CWA 轮询降为每 30 秒，震波进度条将刷新限制为每秒 20 次并复用条带绘制缓存，降低后台耗电与预警卡片的绘制开销
- 自动更新提示（1.26.203）：正式版开启自动更新后，自动检查发现可用新版本时会弹出更新提示；已下载并校验通过的待安装版本也会提示，手动检查、已是最新版本或检查失败时不弹出，提示显示失败不会影响后台下载与校验
- EEW 履历事件级合并与时效过滤（1.26.204、1.26.205）：同一地震因上游事件编号变化或判重条件差异被拆开的多条修订按传递关系合并为一张卡片，同一报告序号只保留最新修订，列表统计改称“事件”；接收时间比发震时间滞后超过 1 小时的旧历史重放报文不再写入，读取时也自动隐藏
- GQ（Pancakes）连接恢复与告警降噪（1.26.206）：断网、域名解析失败时等待网络恢复后自动重连，实时推送暂不可用但近期 HTTP 列表校准仍新鲜时保持降级状态而不误报异常；断网或可恢复的网络异常只记录信息，单条详情补全失败按指数退避重试（最长 30 分钟），不影响其它事件
- 地震详情与列表体验（1.26.207–1.26.210）：GQ 列表从本机归档补回近期仍满足最小震级阈值的历史事件（上游接口只返回最近约 3 小时）；JMA、CWA、CENC 的震度／烈度分布与详细电文改为逐条懒加载，只渲染可见行，展开都道府县→区域→市町村→测站（或省→市→区县→测站）等子级时只重建可见条目并带淡入与位移过渡；详情弹层在内容未滚到顶部时下滑只滚动列表，滚到顶部后继续下拉才会收起；JMA 详情标题与地图之间恢复间距与分隔线，CWA 详情“最大烈度”改为“最大震度”，CENC 测站列表逐层按烈度从高到低排序
- EEW 履历首收时间与弹层防误触（1.26.211）：“接收于”显示该地震 EEW 第一次被客户端真实收到的时刻（卡片带秒、详情不带秒），不再随最新一报变化，列表仍按最新接收活动排序；EEW 履历详情弹层同样在内容未到顶时下滑只滚动列表、不误触关闭
- 性能与功耗优化（1.26.212）：实时推送只更新各数据源的最近通信时间，不再连带刷新整份应用状态与首页列表；首页的监测摘要、数据源健康状态与 JMA 海啸卡片仅在结论变化时刷新，“最近通信”只更新所在的那一行；EEW 履历与地震详情的事件链条改为在报告或通知写入、删除后即时读取，不再每秒查询数据库，减少后台线程与界面刷新开销
- KMA 预警发震时间修正（1.26.213）：经 WHEWS 实时推送接收的韩国气象厅（KMA）地震预警，在首页预警卡片、通知与 EEW 履历中的发震时间已按官方时刻修正，不再早 9 小时；KMA 普通地震情报与其它机构来源不受影响
- 调试日志：结构化展示时间、级别、模块、正文与异常堆栈，支持按级别与关键字筛选（多个关键字需同时命中，支持双引号短语，不区分大小写）、导出 TXT 与清空；清空仅处理当前匹配的日志，导出始终包含全部日志；统一中文日志措辞，主动停止/切换数据源等预期关闭不再记为警告或错误
- 简体中文、English、日本語、繁體中文界面

OriousQuake 对个人用户免费提供，可在自有设备上安装并用于个人、非商业用途；本仓库用于发布正式版安装包与更新说明。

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
| `OriousQuake-x.y.z-release.zip` | 互联网发布包：APK + `LICENSE` + 安装说明 |

- 系统要求：Android 8.0 及以上（minSdk 26，targetSdk 35）
- 安装方式：允许浏览器或文件管理器的“安装未知来源应用”权限后打开 APK 安装
- 升级：同一签名密钥的旧版本可直接覆盖安装，数据保留
- 正式版内置可选自动更新（默认关闭）：可在“设置 › 更新”中手动检查新版本，或开启“自动检查并下载更新”；下载完成后校验 APK 的 SHA-256、包名、版本与发布签名一致，再交由系统安装器完成升级；调试版不包含此功能

完整更新记录见 [Releases](https://github.com/OfkoloBai/OriousQuake/releases)。

## 许可协议

OriousQuake 的著作权归 [Orious Studio](https://github.com/OfkoloBai) 所有，对个人用户免费：可在自有设备上安装并用于个人、非商业用途，欢迎下载使用。

完整条款见 [LICENSE](LICENSE)，也可在应用内“设置 > 关于 > 许可协议”离线查看。商用或其他用途请以该协议为准；第三方开源组件遵循其各自许可证，可在“设置 > 关于 > 开源许可”了解。

## 数据来源

地震预警与速报信息由 [Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、经 WHEWS 获取的 [USGS](https://earthquake.usgs.gov/) 与 [Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) 提供，仅作信息参考，不代表官方发布；请始终以官方发布的预警信息与避险指引为准。

---

[Orious Studio](https://github.com/OfkoloBai)
