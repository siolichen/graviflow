/* 獲客筆記｜文章清單（像資料庫一樣：新增文章 = 在最上面加一筆 + 新增一個 notes/<slug>.js 內文檔）
   slug      文章網址代稱，例如 /notes/website-positioning-target-audience
   title     文章標題（H1）
   seoTitle  搜尋結果標題（<title>）
   desc      Meta description，也當列表摘要
   date      發布日期 YYYY-MM-DD
   category  分類（目前只顯示用）
   cover     列表封面圖；ogImage 分享圖
   minutes   閱讀時間（分鐘）
   related   文末按鈕：label 按鈕文字、title/text 說明、work 作品集案例 id
*/
window.GF_POSTS = [
  {
    slug: 'website-positioning-target-audience',
    title: '網站定位怎麼做？先找出現在就可能來詢問的客人',
    seoTitle: '網站定位怎麼做？找出最可能買單的目標客群｜引力流域設計',
    desc: '網站定位怎麼做？從購買時機、比較條件與商機價值，找出現在最可能買單的目標客群。用阿布拉包車網站兩版文案與截圖，拆解如何調整首頁主打，讓準備購買的人有理由來詢問。',
    excerpt: '網站上線後最想收到能進一步報價的詢問？先想清楚：哪一群人近期就準備購買，而他們挑選業者時在意的事，正好是你的優勢。用阿布拉包車網站的兩版文案，拆解首頁主打怎麼調整。',
    date: '2026-12-06',
    category: '網站策略',
    keywords: '網站定位, 目標客群, 網站文案, 網站獲客',
    cover: 'assets/notes/website-positioning-target-audience/hero-v2.webp',
    ogImage: 'assets/notes/website-positioning-target-audience/cover.jpg',
    minutes: 7,
    related: { label: '觀看這個案例', title: '阿布拉包車接送官網', text: '想看第二版文案實際放在網站上的樣子？到作品集看完整案例與網站錄影。', work: 'abula' }
  }
];
