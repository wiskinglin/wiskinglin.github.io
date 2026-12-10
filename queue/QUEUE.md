# 待發布儲備庫（Publishing Queue）

> **分支策略**：本分支僅供寫作與囤稿，不會觸發 GitHub Pages 發布；正式對外以 **`main`** 分支為準。
> **發布節奏**：每 2～3 天發布一篇（或整套系列一次上線），由 Agent 依本清單**挑出合併回 `main`**（避免把未完成的 `drafts/` 或其他待發稿一併推上線）。
> **流向**：工作分支 `drafts/`（進行中） → 工作分支 `queue/`（已完稿） → 合併進 `main` 的 `reports/` 與根目錄 `index.html`（自動上線） → 完稿文字歸檔至 `drafts/_archived/`
> **本機預覽**：在開發分支啟動本機伺服器後開啟 `index.html?previewQueue=1`，可即時切換預覽 1 篇（12/12）→ 2 篇（12/15）→ 3 篇（12/17）→ 4 篇全開（12/20）的首頁頂部多比例海報版型。

---

## 待發布清單

| 順序 | 預計發布日 | 目標電子書入口 | 專題（series） | 首頁頂部比例 / 專屬海報底圖 | 狀態 |
| :---: | :---: | :--- | :--- | :--- | :---: |
| 1 | 2026-12-12 | `tools/ebook/#08-hardware-devices`（第 08 章：本機 AI 硬體盤點與經濟算帳） | `ai-dev` | 12 欄大寬海報卡 · `assets/images/ebook-covers/ch08-hardware-devices.webp` | 已完稿待發（下次發布） |
| 2 | 2026-12-15 | `tools/ebook/#14-plans-overview`（第 14 章：五大 AI 訂閱方案總覽與預算混搭建議） | `ai-dev` | 7 欄寬海報卡 · `assets/images/ebook-covers/ch14-plans-overview.webp` | 已完稿待發 |
| 3 | 2026-12-17 | `tools/ebook/#01-spacex-grok-bot`（第 01 章：SpaceX 與 xAI 工程護欄） | `ai-dev` | 5 欄直式高海報卡 · `assets/images/ebook-covers/ch01-spacex-grok-bot.webp` | 已完稿待發 |
| 4 | 2026-12-20 | `tools/ebook/#12-workspace-and-skills`（第 12 章：工作資料夾規範與 Skill 標準） | `ai-dev` | 12 欄橫幅精巧海報卡 · `assets/images/ebook-covers/ch12-workspace-and-skills.webp` | 已完稿待發 |

### 電子書首頁入口選篇與版型演進說明

- **對應資料檔**：`queue/ebook-entries.json`（4 筆皆已填好 `KLIO_REPORTS` 可直接貼入的 JSON 物件）。
- **接續節奏**：`2026-12-10` 剛發布《在輕薄與算力之間擺盪》筆電紀錄（結尾帶到 MacBook Air M2 跑本機 AI），因此隔 2 天於 `2026-12-12` 先發第 08 章〈本機 AI 硬體盤點與經濟算帳〉無縫接軌，之後依 3 天 / 2 天 / 3 天節奏依序釋出。
- **頂部多比例動態成局**（位於 Laptop 主打卡之上，隨著釋出篇數自動變化，不留空格）：
  - **1 篇（12/12）**：12 欄大寬海報卡（`#08`）
  - **2 篇（12/15）**：7 欄寬卡（`#08`）＋ 5 欄側卡（`#14`）
  - **3 篇（12/17）**：12 欄大寬卡（`#08`）＋ 下排 7:5 不對稱雙欄（`#14` ＋ `#01` 直式構圖）
  - **4 篇（12/20）**：12 欄大寬卡（`#08`）＋ 7:5 不對稱雙欄（`#14` ＋ `#01`）＋ 12 欄橫幅精巧卡（`#12`）
- **首頁版型前置**：首次發布第 1 篇（`2026-12-12`）時，須同步將本分支升級後的根目錄 `index.html`（頂部多比例電子書精選區＋下方 12 欄雜誌式多比例文章牆）與對應底圖 `assets/images/ebook-covers/` 帶進 `main`。

---

## 已發布歸檔紀錄

| 發布日期 | 正式檔案（`main`） | 專題（series） | 主題 | 草稿歸檔 |
| :---: | :--- | :--- | :--- | :--- |
| 2026-12-10 | `reports/20261210_laptop_history.html` | `tech-garage` | 在輕薄與算力之間擺盪：2010–2026 十六年筆電演進紀錄 | — |
| 2026-12-07 | `reports/20261207_mobility_garage.html` | `tech-garage` | 十二台車的移動車庫：2000–2026 二十五年移動紀錄 | — |
| 2026-11-30 | `index.html` ＋ `assets/js/klio-featured-topic.js` | 站台架構 | 首頁主打專題改版與期號方章卡片 | `drafts/_archived/home-kobo-mockup/` |
| 2026-11-30 | `reports/20261130_phone_history_part1.html` | `tech-garage` | 《十七支手機，二十年手感》第 1 篇：在黑色玻璃之前 | `drafts/_archived/phone-history/` |
| 2026-11-30 | `reports/20261130_phone_history_part2.html` | `tech-garage` | 《十七支手機，二十年手感》第 2 篇：拿掉實體鍵盤之後 | `drafts/_archived/phone-history/` |
| 2026-11-30 | `reports/20261130_phone_history_part3.html` | `tech-garage` | 《十七支手機，二十年手感》第 3 篇：直板手機最狂的十年 | `drafts/_archived/phone-history/` |
| 2026-11-30 | `reports/20261130_phone_history_part4.html` | `tech-garage` | 《十七支手機，二十年手感》第 4 篇：直板走完之後 | `drafts/_archived/phone-history/` |

---

## Agent 發布至 `main` 標準步驟

### A. 一般專題文章（`queue/<slug>.html`）

1. **切換／同步 `main`**：確保 `main` 為最新狀態（建議以獨立 `git worktree` 操作，避免切動主工作區）。
2. **單篇取檔進 `main`**：從工作分支取出該篇「發布檔案清單（Release Bundle）」中的所有檔案：
   - 將 `queue/<slug>.html` 放到 `main` 的 `reports/YYYYMMDD_<slug>.html`（路徑皆為 `../assets/...`，已移除 `noindex`，**無需修改內容**）。
   - 一併帶入該篇對應的圖檔資料夾 `assets/images/<專題或月份>/`。
3. **登錄首頁資料**：將預填好的 JSON 貼進 `main` 的 `assets/js/klio-reports-data.js` 最上方，補上實際 `file` 與 `date`。
4. **提交並推送 `main`**：壓縮成單一 `publish:` commit 並推送 `origin main`，最後回到工作分支清理 `queue/` 中的已發佈 HTML、更新本表歸檔紀錄，並將草稿文字移入 `drafts/_archived/`。

### B. 電子書首頁入口（`queue/ebook-entries.json`）

1. **前置確認**：確認 `main` 的 `index.html` 已包含頂部多比例電子書入口區與下方 12 欄多比例網格（第 1 篇 `2026-12-12` 發布時一併同步）。
2. **帶入封面底圖**：從工作分支取出該篇對應的 `assets/images/ebook-covers/<slug>.webp` 至 `main`。
3. **登錄首頁資料**：從工作分支的 `queue/ebook-entries.json` 取出該次排程對應的一筆物件，貼到 `main` 的 `assets/js/klio-reports-data.js` 最上方（確認 `date` 為實際發布日，更新 `index.html` 引用 `klio-reports-data.js?v=...` 版本號）。
4. **驗證連結與雙視窗**：確認 `href`（如 `./tools/ebook/#08-hardware-devices`）可正確開啟並跳轉至目標章節，檢查桌機與手機寬度（390px）排版無誤。
5. **提交並推送 `main`**：以單一 `publish:` commit 推送 `origin main`；回到工作分支從 `queue/ebook-entries.json` 移除已上線該筆並將紀錄移至本表「已發布歸檔紀錄」。
