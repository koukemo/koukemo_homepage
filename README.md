# koukemo homepage

公開プロジェクトとプロフィールを掲載する静的サイトです。

## ローカルで確認

```sh
python3 -m http.server 8000 --directory public
```

ブラウザで http://localhost:8000 を開きます。掲載内容は `public/index.html`、レイアウトと配色は `public/style.css` にあります。

## Cloudflare Pages

`main` を本番ブランチに指定します。フレームワークとビルドコマンドは空欄にし、出力先は `public` を指定します。
