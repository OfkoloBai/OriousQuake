<div align="center">

<img src="icon.png" width="112" alt="OriousQuake アイコン">

# OriousQuake

地震警報（EEW）・地震速報クライアント（Android）

対応言語：[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md)

<p>
  <a href="https://kotlinlang.org/"><img src="https://img.shields.io/badge/Kotlin-2.0.21-7F52FF?logo=kotlin&logoColor=white" alt="Kotlin 2.0.21"></a>
  <a href="https://developer.android.com/"><img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white" alt="Android 8.0+"></a>
  <a href="https://developer.android.com/jetpack/compose"><img src="https://img.shields.io/badge/Jetpack%20Compose-Material%203-4285F4?logo=jetpackcompose&logoColor=white" alt="Jetpack Compose Material 3"></a>
  <a href="https://square.github.io/okhttp/"><img src="https://img.shields.io/badge/OkHttp-4.12.0-00897B" alt="OkHttp 4.12.0"></a>
</p>

[最新バージョンをダウンロード](https://github.com/OfkoloBai/OriousQuake/releases/latest) · [ライセンス](LICENSE)

</div>

## 概要

OriousQuake は Android 向けの地震警報（EEW）・地震速報クライアントです。[Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、[USGS](https://earthquake.usgs.gov/)、[Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) などの公開データソースを集約し、リアルタイムの EEW 地震警報と地震情報の一覧を提供します。

主な機能：

- リアルタイム地震警報（EEW）の受信、通知、全画面警報
- EEW 複数イベントのカルーセル：ホームに未失効の警報が複数ある場合、横スワイプ可能なカルーセルカードで表示し、既定では 5 秒ごとに次の警報へ自動切替；カードまたは内蔵地図に指が触れている間は自動切替を一時停止し、離すとタイマーをリセット；カードを 1 秒長押しすると確認後にイベントを削除し、以降の速報を 24 時間無視
- 現在地と地震波到達までのカウントダウン（震央距離・震源深度・JMA2001 / AK135 走時表から P 波 / S 波の到達時刻を推定）
- 地震情報一覧、データソースによる絞り込み、時刻／マグニチュード／震度による並び替え、ローカル検索、長い地名の自動横スクロール表示；震度のみで震央が未確定の速報は「場所不明」のプレースホルダーカードとして表示せず、詳細情報の到着後に統合して表示し、場所が欠けていても有効な座標がある場合は座標を表示；リストと全画面の地震分布地図をワンタップで切り替え可能で、絞り込み・検索・並び替え・情報源条件は地図でも有効；地図では震央を大きさ・深さ・発震時刻に応じた色の円で表示
- GQ の機関・ソース名は GQ、Pancakes はデータソース/API 名として表示。Pancakes API GQ を EEW 地震警報と最近の地震一覧の両方で受信し、最小マグニチュードしきい値に対応。GQ の震度は MMI を優先し、欠損時は maxPGA から推定。EEW 履歴とイベント詳細で GQ 品質・観測点・位置誤差を表示。同じ地震が異なるイベント ID で重複配信された場合は発震時刻・地点／震央距離・マグニチュードにより 1 件に統合し、イベント詳細のイベントチェーンでは正規イベント ID と旧別名 ID にまたがる EEW 報・通知をまとめて表示。地震情報詳細の EEW チェーン各項目では機関バッジを右上隅に配置して震央タイトルと同じ行に表示し、マグニチュード・深さ・震度タグは下の行に分けて表示；ホームの最近の地震カードと地震情報カードでは機関バッジを右上、データソース名ラベルを右下に配置し、地震情報カードでは深さ・震度タグを地名のすぐ下に表示
- GQ（Pancakes）接続安定性：WebSocket と HTTP を別クライアント化し、ハンドシェイク 20 秒タイムアウト、2～60 秒の指数バックオフ、60 秒あたり最大 10 回のハンドシェイクに制限。ネットワーク切断時は旧接続を即時終了して復帰を待ち、復帰後は即時再接続。最小マグニチュード調整は WebSocket を再作成せず一覧のみ更新
- 震央マップ：ホームの EEW カード、強震警報画面、EEW 履歴詳細、地震詳細、CENC 烈度等値線図、地震ページの全画面分布地図がオンラインラスター地図を使用。タイル源は最速のものを自動選択するほか、Amap、Esri World Street Map、OpenStreetMap に固定でき、それぞれ GCJ-02 / WGS-84 を適切に変換。震央の×印は塗りつぶしをマグニチュード配色書、輪郭線を震源深度配色書に従って表示し、1 本指ドラッグ、ピンチズーム、「震央位置」タップでリセットに対応、座標が欠損・無効な場合は地図を表示しません。展開した EEW 通知と地震情報通知にも同じ配色の震央マップスナップショットを表示し、折りたたみ時は非表示。設定 › 外観 › 震央マップの既定ズームでは、ホーム警報カード、強震警報画面、EEW 履歴詳細、地震詳細、烈度等値線図、地震ページ分布地図、EEW 通知地図、地震情報通知地図ごとに 1～17 の既定ズームを個別に設定可能。各スライダーは独立し、既定の 9 は従来の表示範囲を維持、1 レベル上げるごとに約 25% 拡大、手動で調整した視点は影響を受けません
- EEW 履歴とイベントチェーンの記録；情報源（チェックボックス付きの複数選択ドロップダウン、複数の情報源を同時選択可能、未選択時は「すべて」表示）・マグニチュード・震度・日時による統合フィルターシート（従来の日時フィルターを統合）；削除確認ダイアログはアプリのライト/ダークテーマ（純黒モードを含む）とカスタムアクセントカラーに追従
- オンライン地震データ読み込み：有効な全オンラインチャンネル（WHEWS/USGS、Wolfx、Pancakes GQ、有効な HTTP カスタム地震源）の地震一覧を取得して重複排除し、地震一覧とアーカイブを更新；読み込み中はサイレントの常駐進捗通知を表示
- ホーム画面の監視状態と各データソースのヘルス状態（リアルタイム接続とハートビートが生きていれば正常とし、業務メッセージが長時間届かなくても異常扱いにしません）。ホームの監視カードをタップすると「データソース接続詳細」ボトムシートが開き、各データソースの接続方式、リアルタイム接続状態、最終通信、直近エラー、有効なチャンネル、最小マグニチュードしきい値を確認できます。ホーム監視・地震詳細・EEW 詳細のボトムシートは上へ展開しても画面上端に張り付かず、ステータスバー分の安全余白と 8dp の間隔を保持します
- 通知音、振動、おやすみモード、警報しきい値の設定。EEW の各情報源ごとに 3 段階のしきい値と「すべて満たす（AND）／いずれかを満たす（OR）」を個別に設定でき、各情報源のしきい値設定にはその情報源が実際に提供する項目のみを表示・保存（中国地震预警网など CSIS 烈度源はマグニチュードと CSIS 烈度、日本気象庁／台湾中央気象署はマグニチュードと JMA 震度、福建省地震局／ShakeAlert／Early-est はマグニチュードのみ）し、アップグレード時に対応しない旧設定は自動的にクリア、旧バージョンの全体しきい値は各情報源の初期値へ自動移行します
- 通知：EEW は通常通知・バナー通知・全画面警報、地震情報はバナー通知と通常通知に対応。重要な値を配色書で色分けし、展開すると震央マップを表示。EEW または地震情報の通知をタップすると対応する詳細を開き、元の通知は自動的に消えます
- 地震詳細情報：JMA 地震詳細（震源候補、各プロダクト電文、都道府県／地域／市区町村／観測点ごとの震度・長周期地震動階級、長文の折りたたみ）、JMA 津波・特別地震情報、CWA 震度分布、CENC 烈度速報。同一地震の複数報を自動で集約し、履歴報を展開して各報の詳細を確認可能
- 外観と設定：ライト、ダーク、システム追従、純黒モード、プリセットテーマカラー、壁紙からの色取得、カスタムアクセントカラー。アプリ情報ページの配色見本ではアプリが実際に使う配色書マッピング（細分化した津波高さ目盛りを含む）を表示。地図タイル源の選択、保存件数上限、ログの長押しコピー、工場出荷状態へのリセット
- カスタムデータソース、端末内アーカイブ、エクスポート
- デバッグログ：時刻・レベル・モジュール・本文・例外スタックを構造化して表示し、レベル絞り込み、TXT エクスポート、クリアに対応。中国語のログ表現を統一し、監視停止やデータソース切替などの正常終了は警告・エラーとして記録しない
- 簡体字中国語、English、日本語、繁体字中国語の UI

OriousQuake は個人ユーザーに無償で提供されます。ご自身の端末にインストールし、個人的・非商業目的でご利用いただけます。本リポジトリでは正式版のインストールパッケージと更新情報を公開しています。

## スクリーンショット

| ホーム · 監視状態と最新の EEW | 地震情報 · 複数ソースの絞り込み・並び替え・マップ入口 |
| --- | --- |
| <img src="screenshots/home.png" width="320" alt="ホーム"> | <img src="screenshots/earthquakes.png" width="320" alt="地震情報"> |
| **EEW 履歴** · 複数報の記録と受信時刻 | **ホームの EEW カルーセル** · 複数警報の切り替えと震央マップ |
| <img src="screenshots/eew-history.png" width="320" alt="EEW 履歴"> | <img src="screenshots/eew-carousel.png" width="320" alt="ホームの EEW カルーセル"> |
| **EEW 通知** · 展開して震央マップを表示 | **地震情報通知** · 展開して震央マップを表示 |
| <img src="screenshots/eew-notification-map.png" width="320" alt="EEW 通知マップ"> | <img src="screenshots/history-notification-map.png" width="320" alt="地震情報通知マップ"> |
| **ホームの EEW カード** · ドラッグとピンチ操作に対応した震央マップ | **EEW 履歴詳細** · 震央マップと報告情報 |
| <img src="screenshots/home-eew-map.png" width="320" alt="ホームの EEW 震央マップ"> | <img src="screenshots/eew-detail.png" width="320" alt="EEW 履歴詳細"> |
| **地震ページの分布マップ** · 全画面マップと色分けされた震央ドット | **外観設定** · 地図の種類ごとに独立した既定ズーム |
| <img src="screenshots/quake-map.png" width="320" alt="地震ページの分布マップ"> | <img src="screenshots/map-zoom-settings.png" width="320" alt="震央マップの既定ズーム設定"> |
| **JMA 地震詳細** · 震度と各種電文 | **地震詳細** · 複数ソースの履歴報告を集約 |
| <img src="screenshots/jma-detail.png" width="320" alt="JMA 地震詳細"> | <img src="screenshots/quake-reports.png" width="320" alt="地震詳細の履歴報告"> |
| **CENC 震度速報** · 等値線マップと観測点の震度分布 | **情報 · 配色ブック** · 凡例の配色と目盛り |
| <img src="screenshots/cenc-contours.png" width="320" alt="CENC 震度等値線マップ"> | <img src="screenshots/color-book.png" width="320" alt="配色ブック"> |

## ダウンロードとインストール

最新バージョンは [Releases](https://github.com/OfkoloBai/OriousQuake/releases/latest) をご覧ください：

| ファイル | 説明 |
| --- | --- |
| `OriousQuake-x.y.z-release.apk` | 正式版インストールパッケージ。直接インストールできます |
| `OriousQuake-x.y.z-release.zip` | 配布パッケージ：APK + `LICENSE` + インストールガイド |

- 対応環境：Android 8.0 以降（minSdk 26、targetSdk 35）
- インストール方法：ブラウザまたはファイルマネージャーで「提供元不明のアプリ」のインストールを許可し、APK を開いてインストールします
- アップグレード：同じ署名鍵の旧バージョンに上書きインストールでき、データは保持されます
- 本アプリは自動更新を内蔵していません。新しいバージョンは本リポジトリの Releases から取得してください

更新履歴の詳細は [Releases](https://github.com/OfkoloBai/OriousQuake/releases) をご覧ください。

## ライセンス

OriousQuake の著作権は Orious Studio に帰属し、個人ユーザーには無償で提供されます。ご自身の端末にインストールし、個人的・非商業目的でご利用いただけます。ダウンロードしてご利用ください。

完全な条項は [LICENSE](LICENSE) をご覧いただくか、アプリ内の「設定 > このアプリについて > ライセンス」からオフラインで確認できます。商用その他の用途は本ライセンスに従ってください。サードパーティのオープンソースコンポーネントはそれぞれのライセンスに従い、「設定 > このアプリについて > オープンソースライセンス」で確認できます。

## データソース

地震警報・速報情報は [Wolfx Open API](https://wolfx.jp/zh/docs/open-api)、[WHEWS](https://api.beecld.com/docs#overview)、WHEWS 経由の [USGS](https://earthquake.usgs.gov/)、[Pancakes API GQ](https://wiki.aloys23.link/wiki/PancakesAPI/gq) から提供されています。情報は参考用であり、公式発表ではありません。必ず公式の警報情報と避難の指示に従ってください。

---

Orious Studio
