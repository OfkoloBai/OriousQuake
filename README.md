<div align="center">

# OriousQuake

地震预警与地震速报客户端（Android）

[下载最新版本](https://github.com/OfkoloBai/OriousQuake/releases/latest) · [许可协议](LICENSE)

</div>

## 关于

OriousQuake 是一款 Android 平台的地震预警与地震速报客户端，聚合 Wolfx Open API、WHEWS、USGS 等公开数据源，提供实时 EEW 地震预警与地震信息列表。

主要功能：

- 实时地震预警（EEW）接收、通知与全屏预警
- 地震信息列表、按来源筛选、按时间/震级/烈度排序与本地搜索
- EEW 履历与事件链条记录
- 首页监测状态与各数据源健康状态
- 提示音、震动、免打扰与预警阈值设置
- 自定义数据源、本机归档与导出
- 简体中文、English、日本語、繁體中文界面

本仓库仅发布正式版安装包与发布说明，**不提供源代码**。

## 截图

| 首页 · 监测状态与最近地震 | 地震信息 · 多来源筛选与排序 |
| --- | --- |
| <img src="screenshots/home.png" width="320" alt="首页"> | <img src="screenshots/earthquakes.png" width="320" alt="地震信息"> |
| **筛选** · 震级/烈度范围与起止时间 | **EEW 履历** · 预警记录与接收时间 |
| <img src="screenshots/filter.png" width="320" alt="筛选"> | <img src="screenshots/eew-history.png" width="320" alt="EEW 履历"> |
| **EEW 链条** · 多报事件与报告详情 | **预警阈值** · 分级通知与全屏警报 |
| <img src="screenshots/eew-chain.png" width="320" alt="EEW 链条"> | <img src="screenshots/thresholds.png" width="320" alt="预警阈值"> |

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

## 版本 1.26.69

- 应用内“设置 > 关于 > 许可协议”新增“查看完整许可协议”，可直接阅读 EULA 全文（离线可用）
- 许可摘要与首次启动的免责声明同步指向应用内许可入口

完整版本记录见 [Releases](https://github.com/OfkoloBai/OriousQuake/releases)。

## 许可协议

OriousQuake 是**闭源专有软件**，著作权归 Orious Studio 所有。

许可协议：《OriousQuake 最终用户许可协议（EULA）》v1.0（生效日期 2026-12-16），完整条款见 [LICENSE](LICENSE)，应用内“设置 > 关于 > 许可协议”亦可查看全文。

- 可在自有设备上免费安装并用于个人、非商业用途；
- 未经 Orious Studio 事先书面许可，不得修改、翻译、反向工程、反编译、商用或再分发；
- 本软件按“现状”提供，不附带任何明示或默示担保；
- 第三方开源组件遵循其各自许可证，可在应用内“设置 > 关于 > 开源许可”查看。

## 数据来源

地震预警与速报信息由 Wolfx Open API、WHEWS 与 USGS 提供，仅作信息参考，不代表官方发布；请始终以官方发布的预警信息与避险指引为准。

---

Orious Studio
