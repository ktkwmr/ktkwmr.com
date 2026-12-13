# ktkwmr.com（ドメイン直下）

https://ktkwmr.com/ のトップページ（アプリ一覧）と、ドメイン直下のファイル（`robots.txt`・`sitemap.xml`・ルートのアイコン・404）。アプリ本体はない。詳細は README.md。

## 共通ベースライン
- 共通項目は ktkwmr/webapp-baseline（非公開）の WEBAPP_BASELINE.md に従う（§2-15 トップページ、§2-16 アプリの追加、§5-10 sitemap）。セッションに無ければ add_repo で追加して読む。
- どのアプリにも当てはまる新しい作業・落とし穴が出てきたら、作業の最後にベースラインへの追記案を出す。

## このアプリの値
- ドメイン: `ktkwmr.com` / 言語: en（既定）+ ja（`/ja/`）
- Worker 名: `ktkwmr-home` / ルート: `ktkwmr.com/*`（各アプリの `ktkwmr.com/<slug>*` のほうが具体的なので、そちらが優先される）
- Cloudflare Web Analytics token: `5c53079cb9a64d819d1ca53e8533ca63`（全アプリ共通のサイト）
- 運営者: ktkwmr / 問い合わせ: ktkwmrdev@gmail.com（公開用）・各アプリの GitHub Issues

## ルール
- Google AdSense（パブリッシャー ID `pub-5703073140543525`）: `public/ads.txt` と、トップページの `<head>` の確認用 meta（`google-adsense-account`、`home.mjs`）。広告のコード（`adsbygoogle.js`）はここには入れない（広告はアプリの画面にだけ出す。ポリシーにはアプリ名を書かず「一部のアプリ」とする）。
- 手で編集するのは `scripts/`、`public/robots.txt`・`ads.txt`・`404.html`・`_headers`・`_redirects`・`icon.svg`・`usage-events.js`。生成ファイル（`public/index.html`・`public/ja/index.html`・`public/privacy/`・`public/about/`・`public/guides/`（それぞれ `ja/` も）・`public/sitemap.xml`）は `node scripts/build.mjs` で作り直す（`--check` で確認）。`og-image.png`・`icons/` は `node scripts/render-images.mjs`。
- `/about/`（`scripts/pages/about.mjs`）は運営者情報（AdSense の審査で運営者・作り方・問い合わせ先を示すページ）、`/guides/`（`guides.mjs`）は全アプリのガイドの一覧（`APPS` の `guides` から生成）。共通のヘッダー・フッター・文書ページの枠は `layout.mjs`。フッターには運営者情報・ガイド・ポリシー・お問い合わせ（メール）を出し、GitHub へのリンクは運営者情報の中にだけ置く。
- `/privacy/` はドメイン全体のプライバシーポリシー（`scripts/pages/privacy.mjs`）。Zaraz の同意バナーの文言からリンクしている。全アプリに共通する送信先・Cookie・GA4 の扱いを変えたら、ここと各アプリのポリシーを一緒に直す。
- 利用状況の計測（Cloudflare Zaraz → GA4、同意した人だけ。ベースライン §17）: トップページ・ポリシー・404 で `/cdn-cgi/zaraz/i.js` と `usage-events.js`（ベースラインの雛形のコピー、`PREFIX` は `home`）を読む。フッターに「Cookie の設定」。
- カードのアプリ名（`APPS` の `name`）は英単語をスペースで区切る（`Note Chain`・`Note Flash`。アプリ側の表記が `NoteChain` でも）。つないだ書き方は `build.mjs` が止める。
- アプリ名はデータ（`home.mjs` の `APPS`・`ICON`）にだけ書く。ヘッダー・説明文・OGP 画像には書かない（アプリが増えても直さずに済むように）。
- タグ（`home.mjs` の `TAGS`）は決まった語彙から、当てはまるものを全部（1 個以上、`APPS` の `tags`）。素材（楽譜・音源）と目的・対象（ハモリ・合唱・キー変更など）から選ぶ。同じものは同じタグ名にし、新しいタグは 2 つ以上のアプリに付くか、目的がはっきりしているときだけ足す。語彙に無い ID やタグなしは `build.mjs` が止める。カード見出しはアイコンとアプリ名だけ（タグと重なる一言のラベルは置かない）。
- アプリを足したら `APPS`・`ICON`・`PREVIEW`・`tags` と `robots.txt` の `Sitemap:` 行を同じ PR で足す。アプリのガイド記事・名前・説明・アイコン・画面が変わったときも直す。
- `PREVIEW`（カードの上の絵）は必須。アプリの機能が一目でわかる、主な画面を簡単にした絵にする（アイコンだけにしない。アイコンはカードの見出しにもう出ている）。実際の画面と同じ配色・同じ数（盤面のマスの数など）で描き、記号的な白黒の絵に置き換えない。無いと `build.mjs` が止まる。足したら PC 幅とスマホ幅のスクリーンショットで見た目を確かめる。
- このリポジトリはどのアプリにも依存しない（アプリのファイルを参照しない。アプリへのリンクだけ）。
- 作業はブランチ → PR → Cloudflare のプレビュービルド確認 → squash マージ。
- 本番サイト・Cloudflare 管理画面にはこの環境から届かないことが多い。確かめられなかったことは「未確認」と書き、ユーザーに確認手順を伝える。
