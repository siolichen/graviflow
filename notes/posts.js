/* 獲客筆記｜文章清單（像資料庫一樣：新增文章 = 在最上面加一筆 + 新增一個 notes/<slug>.js 內文檔）
   slug      文章網址代稱，例如 /notes/website-positioning-target-audience
   title     文章標題（H1）
   seoTitle  搜尋結果標題（<title>）
   desc      Meta description，也當列表摘要
   date      發布日期 YYYY-MM-DD
   category  分類標籤（只顯示用）
   industry  行業代號，可放不只一個；列表頁的行業按鈕用它篩選，代號見檔案最下面的 GF_NOTE_CATS
   cover     列表封面圖；ogImage 分享圖
   minutes   閱讀時間（分鐘）
   notFirst  設成 true，這篇在任何分類都不會排在第一篇（排到第二篇）
   related   文末按鈕：label 按鈕文字、title/text 說明、work 作品集案例 id
*/
window.GF_POSTS = [
  {
    slug: 'one-page-or-brand-website',
    title: '一頁式網站和形象網站怎麼選？先看客人要做幾個決定',
    seoTitle: '一頁式網站和形象網站怎麼選？差別、內容與適合的人｜引力流域設計',
    desc: '一頁式網站像一封信，形象網站像一間工作室。用四個問題看你的課程或服務適合哪一種，再看兩種網站各要放什麼，還有什麼時候可以先不用做網站。',
    excerpt: '有人說一頁就夠了，有人說要做就做完整一點。先別管要做幾頁，看看客人讀完以後，要做一個決定，還是好幾個決定。',
    date: '2027-01-02',
    category: '網站策略',
    industry: ['edu', 'mind', 'craft', 'fit'],
    notFirst: true,
    keywords: '一頁式網站, 形象網站, 形象網站設計, 個人網站, 課程網站',
    cover: 'assets/notes/one-page-or-brand-website/cover.webp',
    ogImage: 'assets/notes/one-page-or-brand-website/cover.jpg',
    minutes: 5,
    related: { kicker: '延伸閱讀', label: '閱讀這一篇', title: '網站定位怎麼做？', text: '選好要做哪一種以後，再來想想：這個網站，要先寫給誰看？', href: 'notes/website-positioning-target-audience' }
  },
  {
    slug: 'freelance-coach-small-group',
    title: '自由教練的時段排滿了，下一步怎麼走？',
    seoTitle: '自由教練時段滿了怎麼辦？小班課的定位、招生與網站｜引力流域設計',
    desc: '自由教練一對一排滿了，想開小班卻招不滿？用想爬第一座百岳、打羽球十年、六十歲想自己旅行的人三個例子，示範小班怎麼定位，再用網頁回答「顧得到我嗎」。',
    excerpt: '一對一的時段都排滿了，想開六個人的小班，原本的學員卻擔心：「這樣還顧得到我嗎？」小班要招得穩，先讓人看到這一班是為了什麼事開的。',
    date: '2027-01-02',
    category: '網站策略',
    industry: ['fit'],
    keywords: '自由教練, 健身教練, 小班課, 課程招生, 品牌定位',
    cover: 'assets/notes/freelance-coach-small-group/cover.webp',
    ogImage: 'assets/notes/freelance-coach-small-group/cover.jpg',
    minutes: 4,
    related: { kicker: '延伸閱讀', label: '閱讀這一篇', title: '瑜珈老師如何推出進階課程？', text: '平常的課穩了，想開師資班或一日研習。看看怎麼用同一個定位，把三種課接在一起。', href: 'notes/yoga-teacher-advanced-course' }
  },
  {
    slug: 'yoga-teacher-advanced-course',
    title: '瑜珈老師如何穩定地招生，並推出叫好叫座的進階課程？',
    seoTitle: '瑜珈老師如何穩定招生？師資班、一日研習的定位與網站｜引力流域設計',
    desc: '瑜珈老師想開師資班或一日研習，第一期額滿，第二期卻慢下來？用產後媽媽、受過腰傷、夜跑的人三個例子，示範怎麼找定位、安排課程，再用網頁增加信任。',
    excerpt: '第一期師資班，老學生很捧場，很快就額滿。第二期的貼文發出去，報名卻慢了下來。想招得穩，先看看別人知不知道你最會幫哪一種人。',
    date: '2027-01-02',
    category: '網站策略',
    industry: ['fit'],
    keywords: '瑜珈老師, 瑜珈招生, 瑜珈師資班, 瑜珈研習, 品牌定位',
    cover: 'assets/notes/yoga-teacher-advanced-course/cover.webp',
    ogImage: 'assets/notes/yoga-teacher-advanced-course/cover.jpg',
    minutes: 4,
    related: { kicker: '延伸閱讀', label: '閱讀這一篇', title: '網站定位怎麼做？', text: '同一個服務，說給不同的人聽，寫法就不一樣。看看怎麼先找出現在就可能來詢問的客人。', href: 'notes/website-positioning-target-audience' }
  },
  {
    slug: 'craft-teacher-business-course',
    title: '手作老師的體驗課穩了，創業課怎麼開才招得到人？',
    seoTitle: '手作創業課怎麼招生？手作老師的定位、課程安排與網站｜引力流域設計',
    desc: '體驗課常常坐滿，手作創業課卻只有一兩個人報名？用羊毛氈、香氛蠟燭、手工皮件示範手作老師怎麼定位，把體驗課、接單班、帶課班接起來，再用網頁讓人相信自己做得到。',
    excerpt: '體驗課常常坐滿，創業課貼文發出去，愛心很多，報名的人卻只有一兩個。想招得到人，先讓他看到，學完以後他能做什麼。',
    date: '2027-01-02',
    category: '網站策略',
    industry: ['craft'],
    keywords: '手作創業, 手作老師, 課程招生, 品牌定位, 課程網站',
    cover: 'assets/notes/craft-teacher-business-course/cover.webp',
    ogImage: 'assets/notes/craft-teacher-business-course/cover.jpg',
    minutes: 4,
    related: { kicker: '延伸閱讀', label: '閱讀這一篇', title: '網站定位怎麼做？', text: '同一個服務，說給不同的人聽，寫法就不一樣。看看怎麼先找出現在就可能來詢問的客人。', href: 'notes/website-positioning-target-audience' }
  },
  {
    slug: 'spiritual-teacher-website',
    title: '身心靈老師的網站要放什麼？服務很抽象，也能讓人看懂',
    seoTitle: '身心靈老師的網站要放什麼？6 個內容讓人看懂你｜引力流域設計',
    desc: '身心靈服務看不到、摸不到，網站內容怎麼寫別人才看得懂？用塔羅、頌缽示範文案改寫，整理身心靈老師和身心靈工作者的網站該放的 6 個內容，還有要小心的療效用字。',
    excerpt: '半夜一點，她點進一位老師的頁面，句子很美，可是看不懂，就關掉了。身心靈的服務很抽象，網站要放哪些內容，才能讓第一次來的人看懂、相信你？',
    date: '2027-01-02',
    category: '網站內容',
    industry: ['mind'],
    keywords: '身心靈老師, 身心靈工作者, 網站內容, 網站架構, 網站文案',
    cover: 'assets/notes/spiritual-teacher-website/cover.webp',
    ogImage: 'assets/notes/spiritual-teacher-website/cover.jpg',
    minutes: 7,
    related: { kicker: '延伸閱讀', label: '閱讀這一篇', title: '身心靈服務的價格要不要寫出來？', text: '想把價格放上網站，又怕把人嚇跑？看看價格旁邊要寫哪五件事。', href: 'notes/spiritual-service-pricing' }
  },
  {
    slug: 'spiritual-service-pricing',
    title: '身心靈服務的價格要不要寫出來？怎麼寫，才不會把人嚇跑？',
    seoTitle: '身心靈創業，服務價格要寫出來嗎？怎麼寫才不會把人嚇跑｜引力流域設計',
    desc: '剛開始身心靈創業，價格要公開還是請人私訊？用頌缽示範價格旁邊要放的 5 件事、價格不固定怎麼寫、有人問費用怎麼回，還有退費規則要注意什麼。',
    excerpt: '「請問費用怎麼算？」你打了一大段，他已讀，然後就沒有了。價格要不要放在網站上？旁邊寫哪五件事，別人看到數字時，心裡才有底？',
    date: '2027-01-02',
    category: '網站內容',
    industry: ['mind'],
    keywords: '身心靈創業, 身心靈老師, 身心靈工作者, 網站內容, 網站文案',
    cover: 'assets/notes/spiritual-service-pricing/cover.webp',
    ogImage: 'assets/notes/spiritual-service-pricing/cover.jpg',
    minutes: 7
  },
  {
    slug: 'personal-brand-website-lead-generation',
    title: '有流量，為什麼還需要網站？用國考學姐的網站，看怎麼接住看過你的人',
    seoTitle: '有流量，為什麼還需要個人品牌網站？國考學姐實際案例｜引力流域設計',
    desc: '貼文有人看，為什麼沒有人來問？用國考學姐的網站，拆解個人品牌網站如何讓看過的人記得你、相信你，最後找得到你。',
    excerpt: '貼文很多人看，然後呢？這些人看完，去哪裡了？用國考學姐的網站，拆解「看完」到「來找你」中間那段路怎麼鋪。',
    date: '2026-12-28',
    category: '網站策略',
    industry: ['edu'],
    keywords: '個人品牌網站, 有社群還需要網站嗎, 網站獲客, 網站文案, 銷售漏斗',
    cover: 'assets/notes/personal-brand-website-lead-generation/cover.webp',
    ogImage: 'assets/notes/personal-brand-website-lead-generation/cover.jpg',
    minutes: 6,
    related: { label: '觀看這個案例', title: '國考學姐官網', text: '想看這條路實際放在網站上的樣子？到案例頁看完整介紹與網站錄影。', work: 'guokao' }
  },
  {
    slug: 'website-positioning-target-audience',
    title: '網站定位怎麼做？先找出現在就可能來詢問的客人',
    seoTitle: '網站定位怎麼做？找出最可能買單的目標客群｜引力流域設計',
    desc: '網站定位怎麼做？先決定你的網站要對誰說話。用阿布拉包車網站的兩版文案和截圖，看我們怎麼找出現在最可能買單的目標客群，又改了首頁哪四個地方。',
    excerpt: '「想在車上休息一下。」開車的人和坐在後座的人都會這樣說，想聽的答案卻不一樣。用阿布拉包車網站的兩版文案，聊聊你的網站到底要先寫給誰看。',
    date: '2026-12-06',
    category: '網站策略',
    industry: ['life'],
    keywords: '網站定位, 目標客群, 網站文案, 網站獲客',
    cover: 'assets/notes/website-positioning-target-audience/hero-v2.webp',
    ogImage: 'assets/notes/website-positioning-target-audience/cover.jpg',
    minutes: 7,
    related: { label: '觀看這個案例', title: '阿布拉包車接送官網', text: '想看第二版文案實際放在網站上的樣子？到案例頁看完整介紹與網站錄影。', work: 'abula' }
  }
];

/* 列表頁的行業按鈕（跟案例頁同一組名稱，另外多一個手作）；沒有文章的行業不會顯示。直接打開某一類：/notes#mind */
window.GF_NOTE_CATS = [['edu', '教育職涯'], ['mind', '身心靈'], ['craft', '手作'], ['fit', '健康健身'], ['biz', '商業法律'], ['design', '設計'], ['life', '生活服務']];
