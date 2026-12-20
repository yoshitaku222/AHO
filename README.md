# [INFINITE CHAOS](https://infinite-chaos.yoshitaku222.moe/)

グラフの極値と変曲点に合わせてクリックするシンプルなゲーム all the codes was created by ai

## 起動と公開

ローカルでは `index.html` をブラウザで開きます。ビルドは不要です。

Windows では Git を使える状態で `main` ブランチの `update.bat` をダブルクリックします。変更一覧を確認して `Y` を押すと、`index.html`、`art/`、`update.bat` の変更（追加・削除を含む）をコミットし、未送信のコミットと一緒に GitHub に送ります。`N` で中止できます。

`yoshitaku222/AHO` の `main` に変更を送ると、GitHub Actions が Cloudflare Pages のビルドを要求します。公開対象は `index.html` と `art/` です。
再実行する場合は [Actions](https://github.com/yoshitaku222/AHO/actions/workflows/static.yml) から `main` を選んで「Run workflow」を実行します。公開結果は Cloudflare Pages の `infinite-chaos-git` で確認できます。
