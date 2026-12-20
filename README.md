# [INFINITE CHAOS](https://infinite-chaos.yoshitaku222.moe/)

グラフの極値と変曲点に合わせてクリックするシンプルなゲーム all the codes was created by ai

## 起動と公開

ローカルでは `index.html` をブラウザで開きます。ビルドは不要です。

Windows では Git を使える状態で `main` ブランチの `update.bat` をダブルクリックします。変更一覧を確認して `Y` を押すと、`index.html`、`art/`、`update.bat` の変更（追加・削除を含む）をコミットし、未送信のコミットと一緒に GitHub に送ります。`N` で中止できます。

`yoshitaku222/AHO` の `main` が公開元です。Cloudflare Pages の Git 連携に加えて、Worker `infinite-chaos-sync` が2分ごとに GitHub と [公開中のコミット](https://infinite-chaos.yoshitaku222.moe/revision.txt) を比較します。通知が届かなくても差分があれば自動で最新版をビルドします。GitHub Actions は手動再実行用です。

Pages は `index.html` と `art/` を `dist/` にコピーし、`CF_PAGES_COMMIT_SHA` を `dist/revision.txt` に書き出します。Worker のソースは [ops/sync.mjs](ops/sync.mjs) です。Worker 自体を変更した場合は別途 Cloudflare に反映します。Cron は `*/2 * * * *`、KV バインディングは `STATE`、main 用のデプロイフックのシークレットは `DEPLOY_HOOK` です。同じコミットへの要求は10分以上間隔を空けて最大3回です。

再実行する場合は [Actions](https://github.com/yoshitaku222/AHO/actions/workflows/static.yml) から `main` を選んで「Run workflow」を実行します。公開結果は Cloudflare Pages の `infinite-chaos-git` で確認できます。
