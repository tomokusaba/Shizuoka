# 静岡ガイド（PyCon mini Shizuoka 2027 参加者向け・非公式）

静岡市の観光案内サイトです。PyCon mini Shizuoka 2027（2027年2月27日、ペガサート7階）に参加する人に向けて、静岡市内のグルメ、観光、歴史、文化、行き方を、静岡市・静岡県・国、各施設や交通事業者などの公式サイトを根拠にまとめています。日本語（`/`）と英語（`/en/`）があります。

Azure Static Web Apps で配信する静的サイトです。ルートにあるファイルがそのまま配信物になります（アプリの場所は `/`、ビルドコマンドは不要、出力の場所は `.`）。デプロイ用のワークフロー（`.github/workflows/`）は Azure が生成して追加したもので、このリポジトリでは CD を作っていません。

## 構成

| 場所 | 内容 |
| --- | --- |
| `index.html`, `eat/`, `see/`, `history/`, `culture/`, `plan/`, `access/`, `about/` | 日本語の8シート（生成物） |
| `en/` | 英語版（生成物） |
| `404.html`, `robots.txt`, `staticwebapp.config.json` | Static Web Apps の設定と補助ファイル |
| `assets/` | CSS、JS、favicon。外部フォントや外部通信はなし |
| `tools/` | 生成スクリプトと内容データ（配信しない。`/tools/*` は 404） |

## 内容を直すとき

HTML は `tools/` から生成しているので、生成物を直接編集せず、内容データを直してから再生成します。Node.js 18 以上が必要で、依存パッケージはありません。

```powershell
node tools\build.mjs
```

| 直したいもの | 編集するファイル |
| --- | --- |
| 食べる（おでん、会場周辺、名物、おみやげ） | `tools/content/eat.mjs` |
| 観る（富士山の見える場所、日本平、三保・清水、街なか） | `tools/content/see.mjs` |
| 歴史（年表、駿府、東海道、清水港） | `tools/content/history.mjs` |
| 文化（模型、手しごと、お茶、清水） | `tools/content/culture.mjs` |
| プラン | `tools/content/plan.mjs` |
| 行き方 | `tools/content/access.mjs` |
| ホームと出典の説明 | `tools/content/home.mjs`, `about.mjs` |
| 出典のURLの組み立て・取得日 | `tools/content/src.mjs`（`RETRIEVED`） |
| 会期3日間の定休日の計算 | `tools/lib.mjs`（`DAYS`, `openStatus`） |
| 見た目 | `assets/css/site.css`（設計の考え方は `DESIGN.md`） |
| 図（地図、断面図など） | `tools/figures.mjs` |
| 写真の追加時のルール | `.github/skills/preserve-photo-aspect-ratio/SKILL.md` |

日本語と英語は、各項目の `L('日本語', 'English')` に並べて書きます。出典は `src: [S(...), CITY(...), PREF(...)]` のように `tools/content/src.mjs` のヘルパーで項目に付けると、各項目の下と「出典」シートの一覧に自動で出ます。項目の `sched` に定休日のルールを書くと、2月26日〜28日の ○△× が計算されます。

営業時間、料金、定休日、バスのダイヤは変わります。取得日は `RETRIEVED`（現在 2026-12-14）で、2027年2月に近づいたら各項目の公式の出典で確かめ直してください。懇親会の会場は未発表のため、発表されたら `home.mjs` と `access.mjs` の該当行を直してください。

## 情報の扱い

- 事実には出典のリンクを付け、確認できなかったものは「要確認」と書いています。筆者の見積りは「推測」の印で分けています。
- 食べログは、筆者の選「戸隠」だけに使っています。点数、口コミ件数、予算帯、住所、支払い方法などの事実だけを短く使い、店のページへリンクしています。口コミは本文を引用せず、傾向だけを要約しています。食べログの利用規約は転載や自動収集を制限しているため、公開前に利用規約を確かめてください。
- 写真は掲載していません。図はすべてこのサイト用に描いた模式図で、Fig.1 の海岸線・川・線路は OpenStreetMap のデータ（© OpenStreetMap contributors、ODbL）を簡略化しています。
- 計測や外部への通信はありません（`default-src 'self'` の CSP）。
