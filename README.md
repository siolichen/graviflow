# 引力流域設計 GraviFlow Design 官網（Vercel 版）

- 上傳：把這個資料夾裡的所有檔案和資料夾拖進 GitHub repo（siolichen/graviflow），Vercel 會自動部署。
- 本機預覽：直接雙擊 index.html。

## 頁面
index.html 首頁｜services.html 服務方案｜about.html 關於我們｜works.html 作品集｜notes.html 獲客筆記列表｜post.html 文章範本（所有文章共用，網址 /notes/文章代稱）｜privacy.html、refund.html 政策頁｜404.html

## 新增一篇獲客筆記
1. 圖片放進 assets/notes/文章代稱/（建議 webp）。
2. 新增 notes/文章代稱.js（格式照 notes/website-positioning-target-audience.js）。
3. 在 notes/posts.js 最上面加一筆資料（欄位說明在檔案開頭）。
4. 在 sitemap.xml 加上 https://www.graviflowdesign.com/notes/文章代稱。
5. 執行 `node ../preview-tool/make-note-page.js 文章代稱`，產生 notes/文章代稱.html（讓 Google 和社群分享讀到正確標題；改過 post.html 也要重跑）。
