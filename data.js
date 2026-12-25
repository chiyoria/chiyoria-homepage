// =============================================
// CHIYORIA ホームページの更新用ファイル
// 変更するときは、このファイルの中身だけ編集すればOK！
// =============================================

window.siteData = {
  profile: {
    name: "ちよりあ",
    catch: "全肯定オレンジ担当！ちよりあです",
    bio: [
      "コイキング好き高身長アイドル🐟",
      "岩手のご当地アイドルグループ「じゃじゃめんこ」オレンジ担当🧡",
      "170cm",
      "岩手で踊ってみた",
      "応援してくれたら嬉しいです🧡"
    ]
  },

  socials: [
    { name: "X", symbol: "𝕏", note: "日々のつぶやき", url: "https://x.com/chiyoria_" },
    { name: "Instagram", symbol: "◎", note: "写真・お知らせ", url: "https://www.instagram.com/chiyoria_/" },
    { name: "TikTok", symbol: "♪", note: "動画・踊ってみた", url: "https://www.tiktok.com/@chiyoria_" },
    { name: "YouTube", symbol: "▶", note: "動画はこちら", url: "https://www.youtube.com/@chiyoria0x0" }
  ],

  // 出演予定を追加するときは、{ } のまとまりをコピーして増やしてください。
  // url にはイベント告知のX投稿などを入れます。未定の項目は空欄でもOK。
  schedule: [
    {
      date: "2027年1月23日（土）",
      event: "詳細は後日お知らせ"
    },
    {
      date: "2027年2月12日（金）",
      event: "じゃじゃ☆Night vol.10",
      time: "OPEN 20:00 ／ START 20:30",
      venue: "盛岡Be One Box",
      price: "1,600円（1ドリンク付き）"
    },
    {
      date: "2027年2月22日（月）",
      event: "FU×RYU – Stray Cats – at DRAGON CAFE",
      time: "20:00〜25:30",
      venue: "DRAGON CAFE（盛岡）",
      price: "2,000円（1ドリンク付き）"
    }
  ],

  // PICK UP POST に表示する投稿URL
  pickupPostUrl: "https://x.com/jajamenk0/status/2045041599751815335",

  // TikTokおすすめ動画。タイトル・URLを差し替えるだけでOK。
  // サムネイル表示には動画の通常URL（www.tiktok.com/@.../video/数字）が必要です。
  tiktokVideos: [
    { title: "じゃじゃめんこ TikTok 01", url: "https://www.tiktok.com/@jajamenk0/video/7629699002769870101" },
    { title: "じゃじゃめんこ TikTok 02", url: "https://www.tiktok.com/@jajamenk0/video/7644914223008730389" },
    { title: "じゃじゃめんこ TikTok 03", url: "https://www.tiktok.com/@jajamenk0/video/7693150499868085524" }
  ],

  // YouTubeはURLからサムネイルを自動取得します。
  youtubeVideos: [
    { title: "YouTube Shorts", url: "https://youtube.com/shorts/kAIEnmzf6Kg" }
  ]
};
