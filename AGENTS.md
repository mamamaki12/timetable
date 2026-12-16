# AGENTS.md

## アプリの概要
鹿児島大学の学生のための時間割アプリ（鹿大じかんわり）。シラバスのページから授業を時間割に入れられる。アカウントもサーバーも要らず、データは端末のブラウザの中だけに保存する（PWA）。

## 技術構成と Node のバージョン
- 素の HTML／JavaScript（外部の依存ライブラリなし）。公開は GitHub Pages（`.github/workflows/pages.yml`）。シラバスのデータは `syllabus.yml` が更新する
- Node は今 22（CI は 22）。規格は Node 24（`.nvmrc` に `24`）。切り替えは、古いライブラリが 24 で動くかを確かめてから別の作業で行う。

## セットアップ・テスト・ビルド
```sh
python3 -m http.server 4173   # = npm run serve。http://localhost:4173 で開く
npm test                      # node --test 'tests/*.test.js'
```
- テストは実行された件数が 0 でないことも見る（Windows で引用符が効かず 0 件で成功した前例がある）。

## PRの作り方
- Anthropic 公式の `commit-commands` プラグインの `/commit-push-pr`（コミット・push・PR 作成を一度に行う）で作る。使うには `gh` の認証済みと、`git remote origin` の設定が必要。
- ブランチ名は「種類/短い説明」（`feat/` `fix/` `docs/` `chore/`）。AI が作る `claude/` と `codex/` もそのまま使ってよい。
- コミット文は日本語で、先頭に種類を付ける（例：`feat: ○○を追加`、`fix: ○○を直す`）。種類のあとのコロンは半角 `:`。
- コミット文と PR のタイトル・本文は、出す前に yomiyasu で推敲する（ https://github.com/nanaism/yomiyasu ・MIT）。スキルが無ければ `npx skills add nanaism/yomiyasu` で入れる。入れられない環境は https://github.com/nanaism/yomiyasu-pocket の短い指示文を使う。直すのは文章だけで、コマンド・数値・エラー文・見出しは変えない。

## ローカルで確かめてから push する
- 変更は、まず上の手順でローカルで動かして確かめてから push する。ローカルで確かめられないときは、push の前にユーザーに伝えて、どうするか聞く。
- 本番のデータベース・本番の設定（環境変数など）・本番へのデプロイを、確かめる目的で直接さわらない。
- ローカル開発では `.env` 系のファイルを使ってよい。値は commit しない（`.env.example` にはキー名だけを書く）。本番の値は各サービスの管理画面に置く。
- 作業の終わりに、ローカルで何を確かめたか（動かしたコマンドと結果）を伝える。

## My海馬（作業の記録）

このアプリの記録は、GitHub の `mamamaki12/my-kaiba-ai`（Obsidian の保管庫）の `20_開発/進行中/timetable/` にある（アーカイブに移したら `20_開発/アーカイブ/timetable/`）。

- 作業を始める前に、そのフォルダーの `概要.md` を読む。
- 作業が一区切りしたら（push した・プルリクエストを作った）、記録を更新して my-kaiba-ai の main に push する。ユーザーに毎回頼まれなくてよい。
- 細かい手順は my-kaiba-ai の `AGENTS.md` の「アプリのリポジトリから使うとき」に従う。
