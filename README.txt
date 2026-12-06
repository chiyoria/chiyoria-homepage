CHIYORIA ホームページ（更新しやすい版）

■ ファイル構成
- index.html：ホームページのデザイン・表示部分
- data.js：プロフィール、SNS、出演予定、投稿URL、おすすめ動画の管理用
- profile-photo.jpeg：プロフィール写真

■ 更新するときに触るファイル
基本的には data.js だけ編集すればOKです。index.htmlはデザインを変更したいとき以外、触らなくて大丈夫です。

■ 出演予定を追加する方法
data.js の schedule: [] を、例えば次のように変更します。

schedule: [
  {
    date: "2027.02.22",
    event: "イベント名",
    venue: "会場名",
    time: "出演時間 〇〇:〇〇〜",
    url: "https://x.com/告知投稿URL"
  }
],

複数の出演予定がある場合は、項目をカンマで区切って追加します。
未確定の出演情報は掲載せず、決定してから追加してください。
告知URLがまだない場合は url: "" でも表示できます。

■ おすすめ動画を変更する方法
- TikTok：tiktokVideos の title と url を変更
- YouTube：youtubeVideos の title と url を変更
YouTubeはURLから動画IDを読み取り、サムネイル画像を自動表示します。
TikTokはリンクカードとして表示します。必要に応じて thumbnail: "画像URL" を追加するとサムネイルを表示できます。

■ PICK UP POST の変更
pickupPostUrl のURLを差し替えます。

■ プロフィールやSNSの変更
profile と socials の該当箇所を変更します。

■ 公開・更新方法（GitHub Pages）
1. GitHubのホームページ用リポジトリを開く
2. data.js を開いて鉛筆マーク（Edit）を押す
3. 必要な情報を変更し、Commit changes で保存する
4. 数分待つとホームページに反映されます

※ data.js を編集するだけで出演予定・動画・SNSリンクなどを更新できます。
※ index.html と data.js は同じフォルダ（リポジトリの一番上）に置いてください。
※ Xの埋め込み表示は、X側の仕様や閲覧環境によって表示されない場合があります。
※ YouTubeサムネイルの取得にはインターネット接続が必要です。

■ ローカルで確認
index.html をブラウザで開いてください。Xの埋め込み表示にはインターネット接続が必要です。


【2026年12月更新】
- TikTok動画は公式の埋め込みプレーヤーで表示するように変更しました。
- 出演予定の会場表記を「盛岡Be One Box」に変更しました。
- Xのタイムライン埋め込みURLをtwitter.com形式にし、表示件数を3件に設定しました。
