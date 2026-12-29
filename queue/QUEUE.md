# 待發布儲備庫（Publishing Queue）

> **分支策略**：本分支僅供寫作與囤稿，不會觸發 GitHub Pages 發布；正式對外以 **`main`** 分支為準。
> **發布節奏**：每 2～3 天發布一篇，**新文永遠排在最上方**。為使 4 篇全部發布完畢後由上而下自然呈現書本「第一篇 → 第二篇 → 第三篇 → 第四篇」順序，本系列採 **4 → 3 → 2 → 1 倒序發布**。
> **流向**：工作分支 `drafts/`（進行中） → 工作分支 `queue/`（已完稿） → 合併進 `main` 的 `reports/` 與根目錄 `index.html`（自動上線） → 完稿文字歸檔至 `drafts/_archived/`
> **本機預覽**：啟動本機伺服器後開啟 `index.html?previewQueue=1`，透過底部浮動切換列檢視 12/12（1 篇）→ 12/15（2 篇）→ 12/17（3 篇）→ 12/20（4 篇成書序）的真實版型。

---

## 待發布清單

| 順序 | 預計發布日 | 目標電子書入口 | 書本篇序 | 專題（series） | 專屬海報底圖 | 狀態 |
| :---: | :---: | :--- | :---: | :--- | :--- | :---: |

### 首頁頂部多比例演進（新文永遠在最上方）

- **12/12（1 篇）**：`[第四篇]` — 12 欄大寬海報卡
- **12/15（2 篇）**：`[第三篇, 第四篇]` — 7:5 不對稱雙欄（新發第三篇居左寬位）
- **12/17（3 篇）**：`[第二篇]`（12 欄大寬）＋ `[第三篇, 第四篇]`（7:5 不對稱雙欄）
- **12/20（4 篇完稿）**：`[第一篇]`（12 欄大寬）＋ `[第二篇, 第三篇]`（7:5 不對稱雙欄）＋ `[第四篇]`（12 欄精巧橫幅）— 完整呈現書本 **1 → 2 → 3 → 4** 順序。

---

## 已發布歸檔紀錄

| 發布日期 | 正式檔案（`main`） | 專題（series） | 主題 | 草稿歸檔 |
| :---: | :--- | :--- | :--- | :--- |
| 2026-12-29 | `reports/20261229_studio_homepage_psychology.html` | `life-design` | 頂級設計工作室的門面心理學：五間日歐美官網怎麼在 10 秒內贏得信任 | `drafts/design-taste-notes/` |
| 2026-12-20 | `tools/ebook/#01-spacex-grok-bot` | `ai-dev` | SpaceX 單月萬筆 PR 的工程護欄 | `drafts/_archived/agentic-ai-notes/` |
| 2026-12-17 | `tools/ebook/#08-hardware-devices` | `ai-dev` | 本機 AI 硬體盤點與經濟算帳 | `drafts/_archived/agentic-ai-notes/` |
| 2026-12-15 | `tools/ebook/#12-workspace-and-skills` | `ai-dev` | 跨工具不漂移的 AGENTS.md 與 Skill 規範 | `drafts/_archived/agentic-ai-notes/` |
| 2026-12-12 | `tools/ebook/#14-plans-overview` | `ai-dev` | 五大 AI 訂閱方案與預算混搭 | `drafts/_archived/agentic-ai-notes/` |
| 2026-12-10 | `reports/20261210_laptop_history.html` | `tech-garage` | 在輕薄與算力之間擺盪：2010–2026 十六年筆電演進紀錄 | `drafts/_archived/laptop-history-notes/` |
| 2026-12-07 | `reports/20261207_mobility_garage.html` | `tech-garage` | 十二台車的移動車庫：2000–2026 二十五年移動紀錄 | `drafts/_archived/mobility-garage-notes/` |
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
4. **同步更新 `new.html`**：於 `main` 的 `new.html` 頂端新增一則人話更新紀錄（含發布日期、標題與文章連結，勿外洩工程術語）。
5. **提交並推送 `main`**：壓縮成單一 `publish:` commit 並推送 `origin main`，最後回到工作分支清理 `queue/` 中的已發佈 HTML、更新本表歸檔紀錄，並將草稿文字移入 `drafts/_archived/`。

### B. 電子書首頁入口（`queue/ebook-entries.json`）

1. **前置確認**：確認 `main` 的 `index.html` 已包含頂部多比例電子書入口區與下方 12 欄多比例網格（第 1 篇 `2026-12-12` 發布時一併同步）。
2. **帶入封面底圖**：從工作分支取出該篇對應的 `assets/images/ebook-covers/<slug>.webp` 至 `main`。
3. **登錄首頁資料**：從工作分支的 `queue/ebook-entries.json` 取出該次排程對應的一筆物件，貼到 `main` 的 `assets/js/klio-reports-data.js` 最上方（確認 `date` 為實際發布日，更新 `index.html` 引用 `klio-reports-data.js?v=...` 版本號）。
4. **驗證連結與雙視窗**：確認 `href`（如 `./tools/ebook/#14-plans-overview`）可正確開啟並跳轉至目標章節，檢查桌機與手機寬度（390px）排版無誤。
5. **同步更新 `new.html`**：確認 `queue/publish-due.py` 或手動發布已在 `main` 的 `new.html` 頂端補上人話更新紀錄與直達連結。
6. **提交並推送 `main`**：以單一 `publish:` commit 推送 `origin main`；回到工作分支從 `queue/ebook-entries.json` 移除已上線該筆並將紀錄移至本表「已發布歸檔紀錄」。
