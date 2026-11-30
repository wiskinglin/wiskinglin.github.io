# 待發布儲備庫（Publishing Queue）

> **分支策略**：本分支僅供寫作與囤稿，不會觸發 GitHub Pages 發布；正式對外以 **`main`** 分支為準。
> **發布節奏**：每週 2～3 篇（或整套系列一次上線），由 Agent 依本清單**挑出合併回 `main`**（避免把未完成的 `drafts/` 或其他待發稿一併推上線）。
> **流向**：工作分支 `drafts/`（進行中） → 工作分支 `queue/`（已完稿） → 合併進 `main` 的 `reports/` 與根目錄 `index.html`（自動上線） → 完稿文字歸檔至 `drafts/_archived/`

---

## 待發布清單

| 順序 | 預計發布日 | 檔案 | 專題（series） | 分類 | 狀態 |
| :---: | :---: | :--- | :--- | :--- | :---: |
| — | — | *(目前無待發布稿件)* | — | — | — |

---

## 已發布歸檔紀錄

| 發布日期 | 正式檔案（`main`） | 專題（series） | 主題 | 草稿歸檔 |
| :---: | :--- | :--- | :--- | :--- |
| 2026-11-30 | `index.html` ＋ `assets/js/klio-featured-topic.js` | 站台架構 | 首頁主打專題改版與期號方章卡片 | `drafts/_archived/home-kobo-mockup/` |
| 2026-11-30 | `reports/20261130_phone_history_part1.html` | `tech-garage` | 《十七支手機，二十年手感》第 1 篇：在黑色玻璃之前 | `drafts/_archived/phone-history/` |
| 2026-11-30 | `reports/20261130_phone_history_part2.html` | `tech-garage` | 《十七支手機，二十年手感》第 2 篇：拿掉實體鍵盤之後 | `drafts/_archived/phone-history/` |
| 2026-11-30 | `reports/20261130_phone_history_part3.html` | `tech-garage` | 《十七支手機，二十年手感》第 3 篇：直板手機最狂的十年 | `drafts/_archived/phone-history/` |
| 2026-11-30 | `reports/20261130_phone_history_part4.html` | `tech-garage` | 《十七支手機，二十年手感》第 4 篇：直板走完之後 | `drafts/_archived/phone-history/` |

---

## Agent 發布至 `main` 標準步驟

要發布待發布清單中的稿件時，請 Agent 依下列步驟單獨帶進 `main`：

1. **切換／同步 `main`**：確保 `main` 為最新狀態。
2. **單篇取檔進 `main`**：從工作分支取出該篇「發布檔案清單（Release Bundle）」中的所有檔案：
   - 將 `queue/<slug>.html` 放到 `main` 的 `reports/YYYYMMDD_<slug>.html`（路徑皆為 `../assets/...`，已移除 `noindex`，**無需修改內容**）。
   - 一併帶入該篇對應的圖檔資料夾 `assets/images/<專題或月份>/`。
3. **登錄首頁資料**：將預填好的 JSON 貼進 `main` 的 `assets/js/klio-reports-data.js` 最上方，補上實際 `file` 與 `date`。
4. **提交並推送 `main`**：`git commit` 並 `git push origin main`，觸發 GitHub Pages 自動上線；最後回到工作分支清理 `queue/` 中的已發佈 HTML、更新本表歸檔紀錄，並將草稿文字移入 `drafts/_archived/`。
