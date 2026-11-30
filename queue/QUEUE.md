# 待發布儲備庫（Publishing Queue）

> **分支策略**：本分支僅供寫作與囤稿，不會觸發 GitHub Pages 發布；正式對外以 **`main`** 分支為準。
> **發布節奏**：每週 2～3 篇，由 Agent 依本清單**單篇挑出合併回 `main`**（避免把未完成的 `drafts/` 或其他待發稿一併推上線）。
> **流向**：工作分支 `drafts/`（進行中） → 工作分支 `queue/`（已完稿） → 單篇合併進 `main` 的 `reports/`（自動上線）

---

## 待發布清單

| 順序 | 預計發布日 | 檔案 | 專題（series） | 分類 | 狀態 |
| :---: | :---: | :--- | :--- | :--- | :---: |
| 1 | 待定 | [phone_history_part1.html](./phone_history_part1.html) | `tech-garage` | 科技與 AI (`tech`) | Ready |

---

## Agent 單篇發布至 `main` 標準步驟

要發布其中一篇時，請 Agent 依下列步驟單獨帶進 `main`：

1. **切換／同步 `main`**：確保 `main` 為最新狀態。
2. **單篇取檔進 `main`**：從工作分支取出該篇「發布檔案清單（Release Bundle）」中的所有檔案：
   - 將 `queue/<slug>.html` 放到 `main` 的 `reports/YYYYMMDD_<slug>.html`（路徑皆為 `../assets/...`，**無需修改內容**）。
   - 一併帶入該篇所需的圖檔資料夾與專用樣式／腳本（若 `main` 尚未有）。
3. **登錄首頁資料**：將下方預填好的 JSON 貼進 `main` 的 `assets/js/klio-reports-data.js` 最上方，補上實際 `file` 與 `date`。
4. **提交並推送 `main`**：`git commit` 並 `git push origin main`，觸發 GitHub Pages 自動上線；最後回到工作分支將該篇從本表標記為已發布或移除。

---

## 各篇發布檔案清單與預填 Metadata

### 1. `phone_history_part1.html`

- **Release Bundle（合併回 `main` 時需帶入）**：
  - `queue/phone_history_part1.html` → `reports/YYYYMMDD_phone_history_part1.html`
  - `assets/images/phone-history/part1/`（5 張 `.webp`）
  - `assets/css/klio-phone-editorial.css`（系列共用樣式，首篇發布時一併帶入 `main`）
  - `assets/js/klio-shell.js` 與 `assets/js/klio-reports-data.js` 中的 `KLIO_SERIES_CHAINS`（系列自動關聯邏輯，首篇發布時一併帶入 `main`；之後發佈第 2～4 篇只需把該篇登錄進 `KLIO_REPORTS`，檔名含 `phone_history_partN` 即可讓前一篇右下角自動變成可點擊連結）
- **`assets/js/klio-reports-data.js` 預填資料**：
```json
  {
    "file": "YYYYMMDD_phone_history_part1.html",
    "date": "YYYY-MM-DD",
    "title": "在黑色玻璃之前：高中第一支 8310 與夏普工程師的秘密（2001–2009）",
    "summary": "從一萬五的 Nokia 8310 滑雪與三塊錢簡訊，到台灣 SHARP 測試工程師親手驗證的 WX-T923 與 WX-T930：功能機黃金年代的真實記憶。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "assets/images/phone-history/part1/sharp-t923-white-hq.webp",
    "series": "tech-garage"
  },
```
