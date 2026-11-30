# wiskinglin.github.io
Think Smart, Looks Amazing !

## 觀察筆記專題策展備忘錄（Series Dossiers）

為了維持每週 1～2 篇的穩定產出並累積長期主題脈絡，全站觀察筆記在不更動三大主分類（科技與 AI、商業與市場、生活與設計）的前提下，以 `series` 欄位收斂為 4 條常駐專題線：

### 1. `ai-dev`｜AI實戰與開發（基底 14 篇）
* **描述**：看 AI 怎麼接手寫程式、做簡報、跑測試，以及本機工作流與算力應用的實戰紀錄。

### 2. `business-solo`｜商業與一人公司（基底 22 篇）
* **描述**：聊商業模式、產品定價、團隊管理，以及小團隊與一人公司如何打造護城河。

### 3. `tech-garage`｜科技玩物與車庫（基底 6 篇）
* **描述**：手機、筆電、電視、遊戲機到汽機車，寫每天摸得到、開出門的硬體與移動觀察。

### 4. `life-design`｜思考生活與設計（基底 7 篇）
* **描述**：整理閱讀筆記、投資防呆、日常習慣實驗，以及視覺排版與生活設計的心得。

---

### 草稿、待發布與選題庫（工作分支 → `main` 單篇發布流）
本站由 `main` 分支自動部署至 GitHub Pages；平時在工作分支（如 `feat/*`、`dev`）囤稿，維持 **每週 2～3 篇** 的節奏單篇合併回 `main`：
1. **`drafts/`（工作分支・進行中）**：大綱、素材原圖、撰寫中的草稿（選題庫見 [drafts/IDEAS.md](./drafts/IDEAS.md)；原始素材 `drafts/**/assets/` 由 `.gitignore` 排除，僅留存於本機）。已完稿／已發佈系列的文字草稿與紀錄歸檔至 **`drafts/_archived/`**（範例見 [十七支手機，二十年手感](./drafts/_archived/phone-history/PLAN.md)）。
2. **`queue/`（工作分支・已完稿待發布）**：已定稿的最終 HTML 與排程／檔案清單 [queue/QUEUE.md](./queue/QUEUE.md)。與 `reports/` 同屬第一層目錄，所有樣式與文章圖片統一引用 `../assets/`，確保單篇帶進 `main` 時零路徑修改。
3. **`reports/`（`main` 分支・已正式發布）**：對外公開的正式報告 HTML，檔名統一加 `YYYYMMDD_` 日期前綴。

### 發新文章備忘流程
1. **完稿進 `queue/`（工作分支）**：將定稿 HTML 放進 `queue/<slug>.html`（文章圖片統一放 `assets/images/<專題或月份>/`），並在 `queue/QUEUE.md` 登記 Release Bundle（需一併帶入的圖檔／CSS）與預填的 `klio-reports-data.js` JSON。
2. **單篇合併進 `main`**：僅將該篇 HTML 放進 `main` 的 `reports/YYYYMMDD_<slug>.html`，並一併帶入對應的圖檔與共用樣式。
3. **串接首頁索引**：在 `main` 的 `assets/js/klio-reports-data.js` 的 `KLIO_REPORTS` 陣列最前方加入該篇資料，並加上 `"series": "<專題ID>"`（跨專題單篇可額外加 `"relatedFiles": ["檔案1.html", "檔案2.html"]`）。
4. 推送 `main` 後由 GitHub Pages 自動發布；首頁專題篩選、文章頂部專題膠囊、側欄推薦與文末閱讀路徑皆會由 `assets/js/klio-shell.js` 自動串接完成。
