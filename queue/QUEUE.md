# 待發布儲備庫（Publishing Queue）

> **分支策略**：本分支僅供寫作與囤稿，不會觸發 GitHub Pages 發布；正式對外以 **`main`** 分支為準。
> **發布節奏**：每週 2～3 篇（或整套系列一次上線），由 Agent 依本清單**挑出合併回 `main`**（避免把未完成的 `drafts/` 或其他待發稿一併推上線）。
> **流向**：工作分支 `drafts/`（進行中） → 工作分支 `queue/`（已完稿） → 合併進 `main` 的 `reports/` 與根目錄 `index.html`（自動上線）

---

## 待發布清單

| 順序 | 預計發布日 | 檔案 | 專題（series） | 分類 | 狀態 |
| :---: | :---: | :--- | :--- | :--- | :---: |
| 0 | 首篇同步 | [index.html](./index.html) ＋ [klio-featured-topic.js](./klio-featured-topic.js) | 首頁改版（主打專題＋期號方章卡片） | 站台架構 | Ready |
| 1 | 待定 | [phone_history_part1.html](./phone_history_part1.html) | `tech-garage` | 科技與 AI (`tech`) | Ready |
| 2 | 待定 | [phone_history_part2.html](./phone_history_part2.html) | `tech-garage` | 科技與 AI (`tech`) | Ready |
| 3 | 待定 | [phone_history_part3.html](./phone_history_part3.html) | `tech-garage` | 科技與 AI (`tech`) | Ready |
| 4 | 待定 | [phone_history_part4.html](./phone_history_part4.html) | `tech-garage` | 科技與 AI (`tech`) | Ready |

---

## Agent 發布至 `main` 標準步驟

要發布其中一篇（或首篇同步啟用新版首頁）時，請 Agent 依下列步驟單獨帶進 `main`：

1. **切換／同步 `main`**：確保 `main` 為最新狀態。
2. **（首篇發布時一次性帶入）新版首頁與共用資源**：
   - `queue/index.html` → 覆蓋 `main` 根目錄的 `index.html`（已為正式 `./` 路徑，**無需修改內容**；採用「文案 C 藏家敘事 × 標籤 2 期號方章」設計，會自動依 `KLIO_REPORTS` 判斷各篇是否已上線）。
   - `queue/klio-featured-topic.js` → 放到 `main` 的 `assets/js/klio-featured-topic.js`。
   - `assets/css/klio-design.css`（新版首頁與專題策展共用樣式）。
   - `assets/css/klio-phone-editorial.css`（系列共用樣式）。
   - `assets/js/klio-shell.js` 與 `assets/js/klio-reports-data.js` 中的 `KLIO_SERIES_CHAINS`（系列自動關聯、文章頂部麵包屑切換與文末延伸閱讀邏輯）。
3. **單篇取檔進 `main`**：從工作分支取出該篇「發布檔案清單（Release Bundle）」中的所有檔案：
   - 將 `queue/phone_history_partN.html` 放到 `main` 的 `reports/YYYYMMDD_phone_history_partN.html`（路徑皆為 `../assets/...`，已移除 `noindex`，**無需修改內容**）。
   - 一併帶入該篇對應的圖檔資料夾 `assets/images/phone-history/partN/`。
4. **登錄首頁資料**：將下方預填好的 JSON 貼進 `main` 的 `assets/js/klio-reports-data.js` 最上方，補上實際 `file` 與 `date`。
5. **提交並推送 `main`**：`git commit` 並 `git push origin main`，觸發 GitHub Pages 自動上線；最後回到工作分支將該篇從本表標記為已發布或移除。

---

## 各篇發布檔案清單與預填 Metadata

### 1. `phone_history_part1.html`

- **Release Bundle（合併回 `main` 時需帶入）**：
  - `queue/phone_history_part1.html` → `reports/YYYYMMDD_phone_history_part1.html`
  - `assets/images/phone-history/part1/`（`.webp` 機身與細節圖）
  - 首篇同步帶入：`queue/index.html` → `index.html`、`queue/klio-featured-topic.js` → `assets/js/klio-featured-topic.js`、`assets/css/klio-design.css`、`assets/css/klio-phone-editorial.css`、`assets/js/klio-shell.js`、`KLIO_SERIES_CHAINS`
- **`assets/js/klio-reports-data.js` 預填資料**：
```json
  {
    "file": "YYYYMMDD_phone_history_part1.html",
    "date": "YYYY-MM-DD",
    "title": "在黑色玻璃之前：還能換殼與轉螢幕的年代",
    "summary": "NT$ 14,800 的 8310 滑雪與三塊錢簡訊，到夏普測試線上的雙軸旋轉與 800 萬畫素 CCD。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "assets/images/phone-history/part1/sharp-t923-white-hq.webp",
    "series": "tech-garage",
    "collection": "phone-history",
    "collectionTitle": "十七支手機，二十年手感",
    "part": 1,
    "totalParts": 4,
    "era": "2001–2009",
    "isEditorial": true
  },
```

### 2. `phone_history_part2.html`

- **Release Bundle（合併回 `main` 時需帶入）**：
  - `queue/phone_history_part2.html` → `reports/YYYYMMDD_phone_history_part2.html`
  - `assets/images/phone-history/part2/`（`.webp` 機身與細節圖）
- **`assets/js/klio-reports-data.js` 預填資料**：
```json
  {
    "file": "YYYYMMDD_phone_history_part2.html",
    "date": "YYYY-MM-DD",
    "title": "拿掉實體鍵盤之後：從觸控筆到防水黑曜石",
    "summary": "四支風格迥異的早期觸控機，陪著手掌重新學會怎麼跟一塊玻璃相處。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "assets/images/phone-history/part2/xperia-z1-hq.webp",
    "series": "tech-garage",
    "collection": "phone-history",
    "collectionTitle": "十七支手機，二十年手感",
    "part": 2,
    "totalParts": 4,
    "era": "2008–2014",
    "isEditorial": true
  },
```

### 3. `phone_history_part3.html`

- **Release Bundle（合併回 `main` 時需帶入）**：
  - `queue/phone_history_part3.html` → `reports/YYYYMMDD_phone_history_part3.html`
  - `assets/images/phone-history/part3/`（`.webp` 機身與細節圖）
- **`assets/js/klio-reports-data.js` 預填資料**：
```json
  {
    "file": "YYYYMMDD_phone_history_part3.html",
    "date": "YYYY-MM-DD",
    "title": "從蘋果神話到電競行李箱",
    "summary": "十年間換過七支直板機，親眼看主流陣營定型、也摸過廠商最不計成本的硬體實驗。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "assets/images/phone-history/part3/rog-phone-1-hq.webp",
    "series": "tech-garage",
    "collection": "phone-history",
    "collectionTitle": "十七支手機，二十年手感",
    "part": 3,
    "totalParts": 4,
    "era": "2014–2023",
    "isEditorial": true
  },
```

### 4. `phone_history_part4.html`

- **Release Bundle（合併回 `main` 時需帶入）**：
  - `queue/phone_history_part4.html` → `reports/YYYYMMDD_phone_history_part4.html`
  - `assets/images/phone-history/part4/`（含 `flip-era/` 與 `samples/` 所有 `.webp` 圖檔）
- **`assets/js/klio-reports-data.js` 預填資料**：
```json
  {
    "file": "YYYYMMDD_phone_history_part4.html",
    "date": "YYYY-MM-DD",
    "title": "小摺疊、大眼蔡司與回到夏普",
    "summary": "走過一輪直板極限後，最後停在滿版小摺疊的機構樂趣、蔡司與徠卡之爭，與方正夏普。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "assets/images/phone-history/part4/moto-razr-50-ultra-hq.webp",
    "series": "tech-garage",
    "collection": "phone-history",
    "collectionTitle": "十七支手機，二十年手感",
    "part": 4,
    "totalParts": 4,
    "era": "2024–2025",
    "isEditorial": true
  },
```
