# 🦫 Bebras 國際運算思維大冒險 (2014–2025 歷屆精選互動網頁)

專為訓練**運算思維 (Computational Thinking)** 與資訊科學素養設計的純前端互動式闖關網頁。收錄 2014 至 2025 年 Bebras 國際運算思維挑戰賽經典題目，採用四檔案分離架構，無須任何後端或建置工具，即可直接推送至 GitHub Pages 或 Netlify 部署。

## 📁 專案檔案結構

```text
bebras-ct-adventure/
├── index.html     # 主網頁 HTML 骨架與四大互動模式視圖
├── style.css      # 響應式介面設計、3D 翻轉卡片動畫與配色系統
├── app.js         # 測驗計分、連擊系統、配對邏輯、篩選與 localStorage 存檔
├── questions.js   # 歷屆題庫資料庫（含題幹、SVG 圖解、選項、詳解與資訊科學原理）
└── README.md      # 專案說明與擴充教學
```

## ➕ 如何在 GitHub 上擴充新題目？

只需在 GitHub 網頁版直接點擊編輯 **`questions.js`**，在 `window.BEBRAS_QUESTIONS = [ ... ]` 陣列末端複製以下物件格式並貼上即可：

```javascript
{
  "id": "2026-01",
  "year": "2026",
  "title": "1. 新題目名稱",
  "category": "演算法與排序",
  "level": "Junior/Senior・中",
  "story": "這裡填寫題目的生活情境故事...",
  "diagram": "",
  "prompt": "這裡填寫最終提問問題？",
  "options": ["A) 選項一", "B) 選項二", "C) 選項三", "D) 選項四"],
  "answerIndex": 0,
  "explanation": "這裡填寫詳細解題步驟與說明。",
  "csMeaning": "這裡填寫本題背後的資訊科學上的意義（需包含下方 blankKeyword 才能自動生成填空題）。",
  "blankKeyword": "核心概念關鍵字",
  "keywords": ["關鍵字1", "關鍵字2"]
}
```
