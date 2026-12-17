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

OriousQuake 对个人用户免费提供，可在自有设备上安装并用于个人、非商业用途；本仓库用于发布正式版安装包与更新说明。

## 截图

| 首页 · 监测状态与最近地震 | 地震信息 · 多来源筛选与排序 |
| --- | --- |
| <img src="screenshots/home.png" width="320" alt="首页"> | <img src="screenshots/earthquakes.png" width="320" alt="地震信息"> |
| **筛选** · 震级/烈度范围与起止时间 | **EEW 履历** · 预警记录与接收时间 |
| <img src="screenshots/filter.png" width="320" alt="筛选"> | <img src="screenshots/eew-history.png" width="320" alt="EEW 履历"> |
| **EEW 链条** · 多报事件与报告详情 | **预警阈值** · 分级通知与全屏警报 |
| <img src="screenshots/eew-chain.png" width="320" alt="EEW 链条"> | <img src="screenshots/thresholds.png" width="320" alt="预警阈值"> |
| **自定义数据源** · 字段映射样例提示 | **地震信息来源** · Wolfx / WHEWS 标注 |
| <img src="screenshots/custom-source-hint.png" width="320" alt="自定义数据源字段映射样例提示"> | <img src="screenshots/quake-api-source.png" width="320" alt="地震信息来源标注"> |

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

## 版本 1.26.79

- 修复地震信息页多选模式下滚动条不可用：多选时滚动条保持显示，并为底部“全选 / 归档”操作条预留安全区域，可正常拖动滚动条快速浏览列表

## 版本 1.26.78

- 修复免打扰屏蔽普通通知时，EEW 解除报无法清除已有预警通知的问题；解除报现在始终清除对应事件的通知
- 修复阈值界面把已禁用（0）的最高级别阈值显示为“≥ 0”的文案问题：未启用项显示“无”，一般通知区间仍为 `[0.0, 5.0)` / `[0.0, 6.0)`
- 补充阈值单元测试，覆盖 EEW 三级与地震信息两级通知的边界、CSIS/JMA 来源差异、缺失数据、AND/OR 组合与 JMA isWarn 强制全屏
## 版本 1.26.77

- 预警与阈值界面移除阈值标题中的来源括号（如“最小烈度（中国地震预警网、KMA）”改为“最小烈度”），阈值判断逻辑不变，对所有数据源统一判断

## 版本 1.26.76

- 地震信息卡片上的来源机构徽章与 API 来源徽章调换位置：来源机构徽章（如 中国地震台网、USGS）在上，API 来源徽章（`Wolfx` / `WHEWS` / `Wolfx + WHEWS`）在下，仍右对齐
- 自定义数据源字段映射输入框改为每个字段的专属路径样例提示（如事件 ID `如 id`、地点 `如 data.placeName`），聚焦后以浅色占位显示
- 地震信息卡片显示实际 API 来源徽章（`Wolfx` / `WHEWS` / `Wolfx + WHEWS`），位于来源机构徽章正下方并右对齐
- 预警阈值适配缺失数据：已启用条件缺少对应数据时按不满足处理，未启用条件不参与判定
- 自定义模拟发报（调试版）来源补全为全部 EEW 与地震信息来源
- 自定义数据源输入框提示聚焦后淡化显示，不再与真实输入混淆

完整版本记录见 [Releases](https://github.com/OfkoloBai/OriousQuake/releases)。

## 许可协议

OriousQuake 的著作权归 Orious Studio 所有，对个人用户免费：可在自有设备上安装并用于个人、非商业用途，欢迎下载使用。

完整条款见 [LICENSE](LICENSE)，也可在应用内“设置 > 关于 > 许可协议”离线查看。商用或其他用途请以该协议为准；第三方开源组件遵循其各自许可证，可在“设置 > 关于 > 开源许可”了解。

## 数据来源

地震预警与速报信息由 Wolfx Open API、WHEWS 与 USGS 提供，仅作信息参考，不代表官方发布；请始终以官方发布的预警信息与避险指引为准。

---

Orious Studio
