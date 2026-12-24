# 🚃 JRE BANK グリーン券 旅プラン

JRE BANK の「普通列車グリーン券（有効期限3ヶ月）」を無駄なく消費するための、
日帰り・半日旅プラン集です。東京・品川・新宿・上野・横浜の各駅発。

🌐 **公開サイト**: <https://jre-green.maeda.coffee/>

> 参考用の非公式サイトです。JR東日本とは関係ありません。
> 実際に行く際はご自身で最新情報をお調べください。

## サイトの特徴

4つのページで構成された Vanilla JS（フレームワーク不使用）の静的サイトです。

| ページ | 内容 |
|--------|------|
| 行き先を探す | プランカード一覧。発駅 / 月別 / 休暇タイプ（全休・午後休）/ 目的別の特集でフィルタ可能 |
| 運行マップ・時間 | 6路線の普通列車グリーン車で行ける範囲と所要時間（東京発・新宿発を切替） |
| 乗り方ガイド | 席の選び方・海が見える側・コンセントの有無・混み具合の調べ方 |
| 利用ルール | グリーン券の乗り継ぎルール・注意点 |

追加機能:

- **期限アラートバナー** — 現在日付から最も近い季節ブロックの有効期限（月末）までの日数を表示
- **Googleカレンダー登録** — 期限をワンクリックでカレンダーに追加
- **クイックフィルタ** — 「今月の午後休プラン」「今月・来月の全休プラン」

## 対応路線（普通列車グリーン車）

東海道線・伊東線（熱海・伊東）、常磐線（水戸・高萩）、高崎線（前橋）、
宇都宮線（宇都宮）、総武快速線・房総（成田・君津・成東）、中央線快速・青梅線（大月・青梅）

## ディレクトリ構成

```
jre-green-trip/
├── docs/                     # GitHub Pages で公開されるサイト本体
│   ├── index.html            # 4ページ構成のエントリポイント
│   ├── CNAME                 # カスタムドメイン (jre-green.maeda.coffee)
│   ├── css/style.css
│   └── js/
│       ├── data.js           # PLANS（旅プラン）+ SEASON_BLOCKS ★編集対象
│       ├── features.js       # FEATURES（目的別の特集）★編集対象
│       ├── info.js           # 利用ルールとガイドで共用する描画関数
│       ├── map.js            # ROUTE_LINES（路線・所要時間）・ルール本文
│       ├── guide.js          # 乗り方ガイドの本文
│       ├── recommend.js      # プラン推薦ロジック（純粋関数）
│       └── app/              # フィルタ・カード描画・期限アラート（機能別に分割）
│           ├── state.js      # 共通状態 (state)・ユーティリティ ($, $$)
│           ├── filters.js    # フィルタUI描画・プラン絞り込み
│           ├── deadlines.js  # 期限アラート・カレンダーモーダル
│           ├── cards.js      # プランカード・おすすめ表示
│           └── main.js       # 初期化・イベント・ページ切替
├── scripts/
│   └── validate-plans.js     # PLANS / SEASON_BLOCKS の検証スクリプト
├── .github/workflows/pages.yml  # docs/ → GitHub Pages 自動デプロイ
└── README.md
```

## プランの追加方法

`docs/js/data.js` の `PLANS` 配列にオブジェクトを追加します。

```js
{
  id: "tokyo-narita-06",            // 一意ID（発駅-目的地-月）
  baseStations: ["東京"],            // 発駅の配列（複数発駅は ["東京", "品川"]）
  destinationStation: "成田",        // 目的地の代表駅
  oneWayMinutes: 75,                 // グリーン車区間の片道所要時間（分）。所要時間順の並べ替えに使用
  greenCarSection: {                 // 普通列車グリーン券の利用区間
    from: "東京",
    to: "成田",
    line: "成田線"
  },
  greenCarNote: "…",                 // 任意。直通の時間帯が限られるときの注意。カードの「グリーン車に乗る区間」に表示
  additionalTransport: [],           // グリーン券対象外の追加移動。{ mode, section, note } の配列
  targetMonth: [6],                  // 対象月の配列
  seasonBlock: "5-7月期（5月進呈分）", // 季節ブロック（SEASON_BLOCKS に対応）。対象月が2つにまたがるときは配列
  title: "成田山新勝寺のうなぎ夕食プラン",
  type: "午後休",                    // "全休" or "午後休"
  route: "成田線（快速・普通列車のグリーン車）",
  duration: "片道：約1時間15分",      // 表示用文字列（oneWayMinutes と整合させる）
  budget: "現地予算：3,000〜4,000円（うなぎ代含む）",
  description: "…",
  spots: ["成田山新勝寺", "表参道（うなぎ屋）", "成田山公園"],
  scheduleSample: "15:00 東京駅発 → 16:15 成田駅着 → …",
  region: "千葉"                     // 任意。地域タグ
}
```

> `baseStation`（文字列）は `baseStations`（配列）へ移行済み。所要時間順の並べ替えには `oneWayMinutes`、グリーン車区間の取得には `greenCarSection` を使用します。

プランは日帰りが前提です。往復の移動も含めて、全休（1日）か午後休（12時半ごろ以降の出発）に収まる行程にします。グリーン車に乗る区間が移動の中心になる行き先を選び、モデルの時刻にグリーン車付きの列車が走っているかを時刻表で確認してください。

開催日が毎年変わるイベントは、特定の年の日付ではなく「例年10月2〜3週目ごろ」のように例年の時期で書きます。

### 目的別の特集（`FEATURES`）

`docs/js/features.js` の `picks` に、プランの `id` とその特集でのおすすめポイントを書きます。並び順がそのまま表示順です。プランの予算を変えたときは「現地予算3,000円まで」の特集も見直します（テストで検出）。

### 季節ブロック（`SEASON_BLOCKS`）

グリーン券は判定月（3・6・9・12月）の翌々月1日以降に進呈され、進呈日から約3か月間有効（[公式の特典ページ](https://www.rakuten-bank.co.jp/jrebank/campaign/jreg-tokuten/)、2026-12-24 確認）。進呈月と利用可能期間・有効期限（月末）の対応:

| ブロック | 進呈月 | 利用可能期間 | 有効期限（月末） |
|----------|--------|--------------|------------------|
| 2-4月期 | 2月進呈分 | 2月〜4月 | 4月 |
| 5-7月期 | 5月進呈分 | 5月〜7月 | 7月 |
| 8-10月期 | 8月進呈分 | 8月〜10月 | 10月 |
| 11-1月期 | 11月進呈分 | 11月〜1月 | 1月 |

> 例: 5月進呈分は5月〜7月末まで。6月・7月に使えるのは「5-7月期（5月進呈分）」の券。
>
> 特典のグリーン券はJR東日本の区間のみ有効です。函南・三島・沼津を `greenCarSection` に入れないでください。

## 開発・デプロイ

```bash
# ローカル確認（docs/ をブラウザで直接開く、または任意のライブサーバー）
open docs/index.html

# PLANS / SEASON_BLOCKS の検証（ID重複・季節ブロック不整合・必須項目不足などを検出）
node scripts/validate-plans.js

# デプロイは main ブランチへの push で自動（pages.yml が docs/ を Pages へ公開）
git push origin main
```

ビルドステップはありません。`docs/` がそのまま公開されます。

### データ検証（`scripts/validate-plans.js`）

外部ライブラリ不要（Node.js 標準のみ）。`docs/js/data.js` を読み込み、次を検証します。

- **エラー（終了コード1）**: ID重複・ID命名規則（`発駅-目的地-月`）・`baseStations` が許可発駅のみ・`targetMonth` が1〜12の整数で季節ブロックに含まれる・`seasonBlock` が `SEASON_BLOCKS` に存在・`type`（全休/午後休）・`oneWayMinutes` が正の整数・`spots` 1件以上・`scheduleSample` が空でない・`greenCarSection` 設定済み
- **警告（終了コード0）**: `lastVerified`（最終確認日。カードに表示）未設定・公式リンクが非HTTPS・カバレッジ不足（発駅×季節ブロック、月×休暇タイプ、発駅×休暇タイプ の未カバー組み合わせ）

CI 等で `node scripts/validate-plans.js` を実行し、エラーを検出できます。

## 補足: セキュリティ設定ファイルについて

本リポジトリは [security-base](https://github.com/y-maeda1116/security-base) 由来のファイルを継承しており、
以下は旅プランサイト本体ではなくセキュリティCI設定として含まれています。

- `.github/workflows/ci.yml` の Go Security・Secret Scan・JS Security（security-base の共通ワークフローを v1.0.0 などのタグの SHA で固定して呼ぶ。新しい版は Dependabot の PR で届く）
- `.github/dependabot.yml`
- `configs/`（golangci-lint / ESLint 共通設定。ESLint はリポ直下の `eslint.config.mjs` から読み込む）
- `tools/sync/`（他リポジトリへセキュリティ設定を同期する Go ツール）

サイト本体に変更を加える場合は `docs/` 配下のみで完結します。

> Python セキュリティテンプレート（`src/` / `tests/` / `pyproject.toml` / Python CI）は
> テンプレ残骸として削除済みです（issue #47）。
