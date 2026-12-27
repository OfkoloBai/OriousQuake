<div align="center">

<img src="icon.png" width="112" alt="OriousQuake アイコン">

# OriousQuake

地震警報（EEW）・地震速報クライアント（Android）

対応言語：[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md)

<p>
  <a href="https://kotlinlang.org/"><img src="https://img.shields.io/badge/Kotlin-2.0.21-7F52FF?logo=kotlin&logoColor=white" alt="Kotlin 2.0.21"></a>
  <a href="https://developer.android.com/"><img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white" alt="Android 8.0+"></a>
  <a href="https://developer.android.com/jetpack/compose"><img src="https://img.shields.io/badge/Jetpack%20Compose-Material%203-4285F4?logo=jetpackcompose&logoColor=white" alt="Jetpack Compose Material 3"></a>
  <a href="https://github.com/square/okhttp"><img src="https://img.shields.io/badge/OkHttp-4.12.0-00897B" alt="OkHttp 4.12.0"></a>
</p>

[最新バージョンをダウンロード](https://github.com/OfkoloBai/OriousQuake/releases/latest) · [ライセンス](LICENSE)

</div>

## 概要

OriousQuake は Android 向けの地震警報（EEW）・地震速報クライアントです。[Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、[USGS](https://earthquake.usgs.gov/)、[Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) などの公開データソースを集約し、リアルタイムの警報、地震情報、履歴をスマートフォンで提供します。

## 主な機能

- **リアルタイムの地震警報**：EEW を受信し、通常通知・バナー通知・全画面アラームで知らせます。同じ地震の改訂報は全画面アラームの表示をその場で更新し、警告音を途切れさせません。取消報を受信するとアラームを解除します。Wolfx や WHEWS など異なる API から届いた同じ EEW は自動的に重複排除・統合され、イベントには実際の API 出典が表示されます。
- **ホームと到達カウントダウン**：現在の警報、最近の地震、データソースの状態を表示します。「現在地」を設定すると、P 波・S 波の到達時刻を推定してカウントダウンできます。
- **地震情報とマップ**：複数ソースの一覧をフィルター・並び替え・検索でき、全画面の地震分布マップへワンタップで切り替えられます。震央マップと地震詳細では、マグニチュードと深さに応じた色分けを表示します。
- **地震詳細情報**：JMA の震度・長周期地震動階級、CWA の震度分布、CENC の烈度速報、JMA の津波情報と詳細電文を表示し、同じ地震の複数の報を自動的にまとめます。
- **EEW 履歴とイベントチェーン**：これまでの警報と改訂報を記録し、異なる API から届いた同じイベントの報を出典付きで一つに統合して、イベントチェーンとして振り返れます。
- **通知と警報しきい値**：通知音、振動、おやすみモード、ソース別の警報しきい値をカスタマイズできます。複数の通知音は到着順に最後まで再生されます。
- **データソースとカスタマイズ**：各データソースの接続状態を確認でき、地震一覧のオンライン取得、カスタムデータソース、端末内アーカイブ、エクスポートに対応します。
- **フィルターと履歴**：地震情報と EEW 履歴をマグニチュード・震度・カスタム日時範囲で絞り込め、EEW では出典による絞り込みにも対応します。絞り込みの適用中は、条件に一致する全結果をまとめて反転できます。EEW 履歴にはドラッグ可能なスクロールバーがあり、履歴件数とアーカイブ上限には数値を直接入力できます。
- **快適な操作感**：地震情報の長いリストのスクロールやフィルター切替を滑らかにし、画面切替時のちらつきを抑えました。
- **外観と言語**：ライト、ダーク、システム連動、ピュアブラックの各テーマと配色書の色見本を用意しています。テーマカラーは HSV / RGB のカラーピッカー、グラデーションスライダー、16 進数入力に対応します。表示言語は簡体中文、繁體中文、English、日本語に対応します。

## スクリーンショット

| ホーム · 監視状態とリアルタイム EEW カード | 地震情報 · 複数ソースの絞り込み・並び替え・マップ入口 |
| --- | --- |
| <img src="screenshots/home.png" width="320" alt="ホーム"> | <img src="screenshots/earthquakes.png" width="320" alt="地震情報"> |
| **EEW 履歴** · 複数報の記録と受信時刻 | **EEW 履歴詳細** · 複数報のチェーン、報の詳細、震央マップ |
| <img src="screenshots/eew-history.png" width="320" alt="EEW 履歴"> | <img src="screenshots/eew-detail.png" width="320" alt="EEW 履歴詳細"> |
| **EEW 通知** · 展開して震央マップを表示 | **地震詳細** · パラメータ、震央マップ、イベントチェーンへの入口 |
| <img src="screenshots/eew-notification-map.png" width="320" alt="EEW 通知マップ"> | <img src="screenshots/quake-detail.png" width="320" alt="地震詳細"> |
| **地震ページ分布地図** · 全画面マップと色分けされた震央 | **外観設定** · 地図の種類ごとに既定ズームを個別設定 |
| <img src="screenshots/quake-map.png" width="320" alt="地震ページ分布地図"> | <img src="screenshots/map-zoom-settings.png" width="320" alt="震央マップの既定ズーム設定"> |
| **JMA 地震詳細** · 震度、マップ、詳細電文 | **アプリ情報 · 配色書の色見本** · 凡例の配色と目盛り |
| <img src="screenshots/jma-detail.png" width="320" alt="JMA 地震詳細"> | <img src="screenshots/color-book.png" width="320" alt="配色書"> |

## ダウンロードとインストール

最新バージョンは [Releases](https://github.com/OfkoloBai/OriousQuake/releases/latest) をご覧ください：

| ファイル | 説明 |
| --- | --- |
| `OriousQuake-x.y.z-release.apk` | 正式版インストールパッケージ。直接インストールできます |
| `OriousQuake-x.y.z-release.zip` | 配布パッケージ：APK + `LICENSE` + インストールガイド |

- 動作環境：Android 8.0 以降（minSdk 26、targetSdk 35）
- インストール：ブラウザまたはファイルマネージャーで「提供元不明のアプリ」のインストールを許可し、APK を開いてインストールします。同じ署名鍵で署名された新しいバージョンは、データを保持したまま上書きインストールできます。
- 自動更新：正式版にはオプションの自動更新があります（既定ではオフ）。「設定 › 更新」から手動で確認するか、自動確認とダウンロードを有効にできます。デバッグ版にはこの機能はありません。

詳細な更新履歴と過去のバージョンは [Releases](https://github.com/OfkoloBai/OriousQuake/releases) をご覧ください。

## ユーザー交流グループ

地震早期警報について話したり、使い方のコツを共有したり、問題の報告や機能の提案をしたりしませんか。OriousQuake ユーザー交流 QQ グループへようこそ。

<div align="center">

<a href="https://qm.qq.com/q/4KWAQNHDiw"><img src="assets/qq-group-qr.png" width="220" alt="OriousQuake ユーザー交流 QQ グループの QR コード"></a>

**QQ グループ番号：1141953411** · [グループチャットに参加](https://qm.qq.com/q/4KWAQNHDiw)

</div>

## ライセンス

OriousQuake の著作権は [Orious Studio](https://github.com/OfkoloBai) に帰属し、個人ユーザーには無償で提供されます。ご自身の端末にインストールし、個人的・非商業目的でご利用いただけます。ダウンロードしてご利用ください。

完全な条項は [LICENSE](LICENSE) をご覧いただくか、アプリ内の「設定 > このアプリについて > ライセンス」からオフラインで確認できます。商用その他の用途は本ライセンスに従ってください。サードパーティのオープンソースコンポーネントはそれぞれのライセンスに従い、「設定 > このアプリについて > オープンソースライセンス」で確認できます。

## データソース

地震警報・速報情報は [Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、WHEWS 経由の [USGS](https://earthquake.usgs.gov/)、[Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) から提供されています。情報は参考用であり、公式発表ではありません。必ず公式の警報情報と避難の指示に従ってください。

---

[Orious Studio](https://github.com/OfkoloBai)
