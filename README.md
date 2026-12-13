# Rail Watch

大阪環状線（全周）、阪和線（天王寺〜和歌山、羽衣支線の鳳〜東羽衣）、関西空港線（日根野〜関西空港）の非公式の駅案内です。

掲載路線の駅を駅名・よみがなで検索できます。駅を選ぶと、主な乗り換えと公式駅情報へのリンクが表示されます。列車の走行位置と遅れはJR西日本の列車走行位置で、時刻表上の到着時刻はJRおでかけネットで確認できます。

## ローカルで開く

`index.html` をブラウザーで開きます。依存パッケージ、ビルド、APIキーは不要です。

## GitHub Pages

1. 公開先のGitHubリポジトリを用意し、このフォルダー内のファイルをまとめて `main` ブランチのルートに置きます。
2. リポジトリの **Settings → Pages** を開き、**Deploy from a branch** を選びます。
3. **main** と **/ (root)** を選んで保存します。公開URLは同じ画面に表示されます。

公開元の設定にはリポジトリの管理者またはメンテナー権限が必要です。利用できるリポジトリの公開範囲はGitHubのプランに依存します。[GitHub Pagesの公式手順](https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## データ

駅名・駅順・主な乗り換えは `railway-data.js` に収録しています。リアルタイムの列車位置・各駅への到着予測は未連携です。出典と利用規約は [データと利用条件](./data-sources.html) を参照してください。
