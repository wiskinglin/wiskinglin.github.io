# OpenAI / ChatGPT 生態系總覽

> 最後更新：2026-12-08

OpenAI 以 **ChatGPT** 為核心入口，將一般對話、深度推理、多步驟網頁研究（Deep Research）、視覺創作、日常排程任務，以及跨終端機、編輯器、雲端與行動端的軟體工程代理 **Codex** 整合成單一訂閱生態系。截至 2026 年底，OpenAI 已將模型演進至 **GPT-6 系列**，並將進階推理、Deep Research 與 Codex 整合為「統一 Token 額度池（Shared Usage Allowance）」計量。

---

## 1. 官方網址總覽

| 項目 | 官方網址 | 說明 |
| --- | --- | --- |
| ChatGPT 主站 | https://chatgpt.com/ | 網頁版主入口（含對話、Projects、Deep Research、Scheduled Tasks） |
| ChatGPT 方案與定價頁 | https://chatgpt.com/pricing | 個人方案（Free / Go / Plus / Pro）最新價格與權益對照 |
| OpenAI 方案介紹頁 | https://openai.com/chatgpt/pricing/ | 個人、Business 與 Enterprise 方案總覽 |
| OpenAI 官網 | https://openai.com/ | 官方產品公告、研究部落格與模型發佈紀錄 |
| Codex 產品介紹頁 | https://openai.com/codex/ | OpenAI 軟體工程代理產品總覽 |
| Codex Web / Cloud 入口 | https://chatgpt.com/codex | 雲端非同步開發環境與任務管理介面 |
| Codex 開發者文件中心 | https://developers.openai.com/codex | Codex 完整技術文件（涵蓋 CLI、IDE、Cloud、安全與擴充） |
| Codex CLI 官方文件 | https://developers.openai.com/codex/cli | 本地終端機代理安裝與操作指南 |
| Codex IDE 擴充文件 | https://developers.openai.com/codex/ide | VS Code、Cursor、JetBrains 編輯器整合指南 |
| Codex Cloud 官方文件 | https://developers.openai.com/codex/cloud | 雲端沙盒環境建置與長期背景任務指南 |
| AGENTS.md 官方指南（Codex） | https://developers.openai.com/codex/guides/agents-md | Codex 讀取與繼承 `AGENTS.md` / `AGENTS.override.md` 規則 |
| Codex Skills 官方文件 | https://developers.openai.com/codex/skills | `SKILL.md`、`$skill-installer` 與 `$skill-creator` 說明 |
| Codex 安全與沙盒文件 | https://developers.openai.com/codex/security | OS 沙盒隔離、審批策略與 Codex Security 審查說明 |
| Codex 開源程式碼（GitHub） | https://github.com/openai/codex | Rust 編寫的開源 Codex CLI 儲存庫 |
| OpenAI 官方 Skills 目錄 | https://github.com/openai/skills | 官方精選可安裝的 Agent Skills 儲存庫 |
| AGENTS.md 開放規範官網 | https://agents.md/ | 跨工具 AI 代理專案指引檔開放格式 |
| Agent Skills 開放標準官網 | https://agentskills.io/ | `SKILL.md` 跨平台技能封裝開放標準 |
| Deep Research 官方介紹 | https://openai.com/index/introducing-deep-research/ | 多步驟線上自主研究代理介紹 |
| Sora 停用與資料匯出頁 | https://sora.chatgpt.com/sunset | Sora 服務下線公告與歷史資料匯出入口 |
| OpenAI API 開發者文件 | https://platform.openai.com/docs | API 端點、模型規格與 SDK 文件 |
| API 模型淘汰追蹤頁 | https://platform.openai.com/docs/deprecations | 舊版模型（含 o3、早期 GPT-5 快照）退役時程 |
| OpenAI 幫助中心 | https://help.openai.com/ | 方案額度、功能操作、Sora 下線等官方常見問題 |

---

## 2. 方案對照：Free vs. Plus vs. 高階 Pro

OpenAI 目前的個人訂閱除了主流的 **Free（$0）**、**Plus（$20/月）** 與 **Pro（$100 / $200 / $500 / 月）** 之外，在部分地區另設有輕量付費的 **Go（約 $8/月）**，以及團隊用的 **Business（Standard 年繳 $20/月、月繳 $25/月；Premium 年繳 $100/月、月繳 $125/月）** 與客製報價的 **Enterprise**。詳情以 [ChatGPT 官方定價頁](https://chatgpt.com/pricing) 為準（透過台灣 App Store / Google Play 內購時，價格會受匯率與營業稅影響）。

### 個人主力方案核心差異

| 比較項目 | Free（$0 / 月） | Plus（$20 / 月） | Pro（$100–$200 / 月，另有 $500 級距） |
| --- | --- | --- | --- |
| **定位** | 日常體驗、輕量問答 | 個人主力工作、學習、日常寫程式 | 重度研究者、全天候 Codex 開發者、高併發多工 |
| **主力模型** | 基礎輕量模型（如 GPT-6 Luna）與有限度存取進階模型 | 平衡主力模型（如 GPT-6 Sol / GPT-6.2 Sol）＋ 進階推理模式 | 完整旗艦與 Pro 專屬高難度推理模型（如 GPT-6 Astra / Pro 變體） |
| **推理模式與速度** | 僅限基礎快速回應與極有限推理額度 | 支援 Instant 快速對話與 Thinking 深度推理 | 最高深度推理算力；高階級距（如 Pro 500）另提供 Ultrafast 極速模式 |
| **上下文視窗（Context Window）** | 較短（依基礎模型限制） | Instant 約 **54K tokens**；Thinking 最高 **256K tokens** | Instant 最高 **128K tokens**；Thinking 最高 **400K tokens** |
| **計量與額度機制** | 嚴格每日／時段次數上限 | **統一 Token 額度池**，受 **5 小時滾動上限** 與每週上限約束 | **統一 Token 額度池**，**無 5 小時滾動上限**，改採大額度每週配額（Pro 100 約為 Plus 的 **10x**、Pro 200 約 **20x**、Pro 500 約 **50x**） |
| **Instant 快速對話扣額度嗎？** | 受免費版次數限制 | **不扣除**共用 Token 額度池 | **不扣除**共用 Token 額度池 |
| **檔案上傳與資料分析** | 嚴格上限 | 擴充檔案上傳與程式碼直譯分析 | 最高上傳與長文件處理額度 |
| **Deep Research** | 極有限體驗額度 | 標準／擴充額度（共用額度池） | 最高研究深度與資源配額 |
| **Codex（Web / CLI / IDE / iOS）** | 不含完整配額 | 含標準 Codex 與 ChatGPT Work 配額（與推理共用額度池） | 高倍率全天候 Codex 與多代理平行任務配額（部分級距另附 API Credits） |
| **圖片生成（GPT Image）** | 嚴格每日上限 | 高額度生成與多輪局部編輯 | 幾近無限制（受防濫用機制規範） |
| **Projects / Custom GPTs / 排程任務** | 基礎檢視或受限 | 完整支援 Projects、排程任務與可用 Custom GPTs | 完整支援並享有最高執行上限 |

> **額度管理提醒（Shared Usage Allowance）**：OpenAI 已將 Plus、Pro 與 Business 的進階推理（Thinking）、Deep Research、ChatGPT Work 與 Codex 整併為**共用 Token 額度池**。日常使用「Instant 快速對話」不會消耗此額度池；使用者可隨時在 ChatGPT 介面的 **Settings → Usage** 查看剩餘百分比與重置時間（參考 [OpenAI 幫助中心](https://help.openai.com/)）。

---

## 3. 核心應用功能詳解

### 3.1 ChatGPT 旗艦與推理模型

OpenAI 在 2025–2026 年間完成了「快速對話」與「深度推理（o 系列）」的架構融合：

- **演進脈絡**：2025 年 4 月推出具備代理式工具呼叫能力的 **o3** 與 **o4-mini**，同年 8 月推出將快速回覆與思考路徑整合的 **GPT-5** 系列；2026 年 3 月推出的 **GPT-5.4** 成為首款內建原生電腦操作（Computer Use）且 API 支援最高 1M tokens 上下文的通用旗艦（並衍生出 `GPT-5.3-Codex` 等程式專用版本）。目前 o3、o4-mini 與早期 GPT-5 版本已逐步自 ChatGPT 介面退場或排入 [API 淘汰時程](https://platform.openai.com/docs/deprecations)。
- **2026 年底主力（GPT-6 系列）**：ChatGPT 與開發者平台已推進至 **GPT-6 系列**（含後續迭代 **GPT-6.2**），依需求切分為三個清晰層級：
  - **GPT-6 Astra**：旗艦高難度推理與端到端代理模型，擅長複雜多步驟規劃、電腦操作與專業文件／試算表產出。
  - **GPT-6 Sol**：速度與品質均衡的主力模型，負責 Plus 使用者的日常高效工作與寫程式協作。
  - **GPT-6 Luna**：面向 Free 免費版使用者的輕量日常模型。
- **模式切換**：使用者不需手動在數十個模型間猜測，只要在「Instant（快速回應、不扣額度池）」與「Thinking / Pro 推理（深度思考與工具鏈執行）」間切換即可。

### 3.2 Codex：跨介面的軟體工程代理

[OpenAI Codex](https://openai.com/codex/) 已從早期的單一補全模型演進為涵蓋四種端點與團隊工具的完整 Coding Agent 生態（技術細節見 [Codex 開發者文件](https://developers.openai.com/codex)）：

- **Codex Web / Cloud（[chatgpt.com/codex](https://chatgpt.com/codex)｜[官方文件](https://developers.openai.com/codex/cloud)）**：
  - 在 OpenAI 託管的隔離雲端容器沙盒中執行任務，可建立並發布可重複使用的專案環境。
  - 適合長時間重構、批次修 Bug 或平行啟動多個獨立任務；即使關閉本地電腦，雲端任務仍會持續執行。
- **Codex CLI（[官方文件](https://developers.openai.com/codex/cli)｜[GitHub 開源](https://github.com/openai/codex)）**：
  - 以 Rust 編寫的輕量開源終端機代理，直接在本地 repo 執行 `codex` 進入互動式迴圈。
  - 支援 Git Checkpoints、在本地 OS 沙盒內執行建置與測試指令，並可檢視精細的 diff 變更。
- **Codex IDE 擴充套件（[官方文件](https://developers.openai.com/codex/ide)）**：
  - 支援 **VS Code、Cursor、JetBrains** 等主流編輯器。
  - 自動帶入目前開啟的檔案與選取片段，支援就地審閱（In-place Review）diff，遇到大型任務時也能一鍵委派至 Codex Cloud 背景執行。
- **ChatGPT iOS App 整合**：
  - 可在 iPhone / iPad 的 ChatGPT App 內進入 **Codex → Cloud**，選擇已發布的雲端環境下達開發或修 Bug 指令，即時追蹤執行進度、檢視 diff 與測試結果，並在手機上直接決定是否提交或開立 PR。
- **GitHub 自動 Review 與 CI 整合**：
  - 在 Pull Request 留言 `@codex review` 或設定自動化規則，即可讓 Codex 對照 diff 與專案的 `AGENTS.md` 規範產出標準審查意見，並支援進階安全性審查（Security Review）。
  - 亦可透過 GitHub Actions（`openai/codex-action`）嵌入 CI/CD 流程，自動檢查或套用修補。
- **Slack 非同步協作**：
  - 在團隊 Slack 頻道或討論串中直接 `@Codex`（或 `@ChatGPT`）指派功能需求、回報 Bug 或詢問程式碼架構，Codex 會自動擷取討論串上下文並在背景執行任務，無需切換開發工具。

### 3.3 Deep Research（深度研究）

[Deep Research](https://openai.com/index/introducing-deep-research/) 是內建於 ChatGPT 的多步驟自主研究代理：

- **運作方式**：在對話中啟用或輸入 `/deepresearch` 後，系統會先產生一份**研究計畫**供使用者確認；執行期間會自主規劃檢索方向、瀏覽數百個網頁或使用者上傳的文件，並支援在過程中**即時中斷、補充方向或調整來源範圍**。
- **輸出品質**：最終產出結構化的長篇研究報告，每個論點皆附具體來源引用，特別適合競品分析、技術選型評估、法規或市場調查。

### 3.4 圖片生成與 Sora 影片生成（2026 年現況）

- **圖片生成（GPT Image 1.5 / 2.5）**：
  - ChatGPT 內建的原生圖片模型已演進至 **GPT Image 1.5** 與 **GPT Image 2.5**（API 另提供 *Flare*、*Sunburst* 等變體，詳見 [OpenAI 開發者文件](https://platform.openai.com/docs)）。
  - 相較舊版生成速度大幅提升（最高可達 4 倍），並大幅強化**多輪連續編輯的角色與光影一致性**、精準局部增刪物件，以及海報／圖表中的**密集文字渲染能力**。
- **Sora 影片生成（已全面停用）**：
  - 根據 OpenAI 官方公告，**Sora 網頁版與行動 App 已於 2026 年 4 月 26 日停用**，**Sora 2 與 Videos API 亦於 2026 年 9 月 24 日正式下線**。
  - 過往創作者可透過 [Sora 停用與資料匯出頁](https://sora.chatgpt.com/sunset)（或查閱 [OpenAI 幫助中心](https://help.openai.com/) 的 *What to know about the Sora discontinuation* 說明）了解資料封存與匯出政策。
  - 因此截至 2026 年底，**ChatGPT 原生方案已不再包含 Sora 文字轉影片功能**；視覺創作以靜態圖片生成／精細修圖與基礎動態 GIF 為主，若有 AI 影片生成需求需搭配其他平台工具。

### 3.5 Custom GPTs、Projects 與排程任務（Scheduled Tasks）

- **Projects（專案工作區）**：
  - 將同一個主題的對話、參考檔案與專屬系統指令集中管理，讓 ChatGPT 在同一專案內維持持久上下文與記憶，非常適合長期追蹤課程筆記、產品規格書或特定客戶專案。
- **Custom GPTs（自訂 GPT）**：
  - 可將固定提示詞、知識庫檔案與工具權限（網頁搜尋、程式碼執行、GPT Image 圖片生成）封裝成單一機器人。需留意 OpenAI 於 2026 年針對部分個人與企業受控工作區調整了 Custom GPTs 的建立與維護政策，並逐步引導進階工作流轉向 Projects、Skills 或外掛整合（最新規範以 [OpenAI 幫助中心](https://help.openai.com/) 為準）。
- **排程任務（Scheduled Tasks）**：
  - 可直接用自然語言請 ChatGPT 設定一次性提醒或週期性任務（例如每天早上整理特定領域新聞、每小時追蹤狀態），並在側邊欄的 **Scheduled** 區域集中管理、暫停或刪除。
  - **實務限制**：在 Project 內建立的排程任務預設為獨立執行，**無法直接讀取該 Project 內上傳的檔案**。

---

## 4. 工作資料夾規範與 Skill 標準

OpenAI Codex 積極擁抱跨工具開放標準，將「專案常駐規範」與「按需任務流程」清楚分離，並以作業系統級沙盒確保代理安全執行：

### 4.1 `AGENTS.md` 分層繼承與 `AGENTS.override.md`

- **官方規範**：[agents.md](https://agents.md/) ｜ [Codex AGENTS.md 指南](https://developers.openai.com/codex/guides/agents-md)
- **定位**：給 AI 寫程式代理看的專案 `README`，用來記錄專案架構、建置與測試指令、程式碼風格與不可觸碰的敏感區。
- **分層繼承機制**：Codex 啟動時會自動由上而下逐層讀取並合併指引：
  1. 全域個人預設：`~/.codex/AGENTS.md`
  2. 專案根目錄：`AGENTS.md`
  3. 當前工作子目錄：各層子資料夾底下的 `AGENTS.md`（越靠近工作目錄的規則優先度越高）
- **`AGENTS.override.md`**：若開發者有僅限本機的個人偏好（如特定本機路徑、除錯習慣）且不想提交到團隊 Git 儲存庫，可建立 `AGENTS.override.md` 進行本地覆寫與補充。

### 4.2 `SKILL.md` 開放標準與漸進式披露

- **官方規範**：[agentskills.io](https://agentskills.io/) ｜ [Codex Skills 文件](https://developers.openai.com/codex/skills)
- **結構設計**：每個 Skill 是一個獨立資料夾，核心為帶有 YAML frontmatter（定義 `name` 與 `description`）的 `SKILL.md`，並可搭配輔助腳本與參考文件。
- **漸進式披露（Progressive Disclosure）**：為了避免大量 SOP 塞爆上下文視窗，Codex 平時僅載入所有 Skill 的名稱與簡短描述；只有在任務語意符合描述（隱式觸發）或使用者透過 `$`、`/skills` 明確呼叫（顯式觸發）時，才會完整讀取該 `SKILL.md` 與相關腳本。
- **掃描路徑**：Codex 會從目前工作目錄一路向上掃描至專案根目錄的 `.agents/skills/`，同時載入個人級目錄（`$HOME/.agents/skills/`）與系統內建技能。

### 4.3 `$skill-installer` 與 `$skill-creator`

- **`$skill-installer`**：Codex 內建的技能安裝工具，可直接從官方精選儲存庫（[github.com/openai/skills](https://github.com/openai/skills)）或指定來源一鍵安裝、管理與更新現成技能（如 GitHub CI 除錯、Issue 管理、文件產生等）。
- **`$skill-creator`**：內建的互動式技能建立器，能透過對話把你日常重複的操作步驟自動起草並封裝為符合標準的資料夾與 `SKILL.md`。

> **分工口訣**：`AGENTS.md` 定義「**這個專案**是什麼、有哪些長期規矩」；`SKILL.md` 定義「執行**某項特定任務**時的標準作業步驟（SOP）」。

### 4.4 無網路沙盒與安全防呆機制

- **官方文件**：[Codex Security 文件](https://developers.openai.com/codex/security)
- **OS 原生層級隔離**：本地執行的 Codex CLI / IDE 會在作業系統原生沙盒中運行（macOS 採用 **Seatbelt**、Linux 採用 **`bubblewrap`**）；雲端任務則執行於隔離容器。
- **預設無網路與工作區寫入邊界**：沙盒預設**關閉對外網路存取**，並將檔案修改權限嚴格限制在當前工作區內，防止代理誤刪系統檔案或意外外洩機密。
- **審批策略（Approval Policy）與 Auto-review**：在安全邊界內讀取檔案、跑單元測試可自主執行以減少打斷；一旦涉及跨出沙盒邊界或高風險操作，系統會依 `on-request` 等策略暫停詢問使用者，亦可啟用 **Auto-review** 由審查子代理協助把關常規跨越請求，降低審批疲勞。
- **Codex Security**：針對應用安全需求，提供獨立的威脅建模、隔離環境漏洞驗證與自動修補建議，並可串接 CI/CD 管線。

---

## 5. 適合誰與 $20 級距定位總結

### 最適合 OpenAI / ChatGPT 生態的使用者

1. **追求「單一訂閱搞定日常＋深度研究＋寫程式」的全能型使用者**：一個 ChatGPT Plus（$20/月）即可同時享有 GPT-6 Sol 主力模型、Deep Research、GPT Image 2.5 修圖生圖、Projects、排程任務，以及跨 Web / CLI / IDE / iOS 的 Codex 代理。
2. **需要跨裝置與團隊非同步寫程式的工程師**：Codex Cloud 的獨立雲端容器、iOS App 遠端控管、GitHub `@codex review` 與 Slack `@Codex` 整合，讓寫程式不再綁死在本機終端機前。
3. **重視開放標準與跨工具相容性的開發團隊**：`AGENTS.md` 與 `SKILL.md` 皆為跨平台開放格式，投資整理好的專案規範與技能庫可無痛跨工具複用。

### $20 級距（ChatGPT Plus）的定位與取捨

- **核心優勢**：在 $20/月 級距中，ChatGPT Plus 是**產品成熟度最高、日常體驗最全面**的「全能型主力入口」——尤其 **Instant 快速對話不扣除共用 Token 額度池** 的設計，讓日常問答、翻譯、寫信幾乎沒有焦慮感；再加上業界最完整的 Codex 多端點（特別是雲端沙盒與手機端監控）與高品質原生生圖，綜合性價比極高。
- **需要注意的短板與邊界**：
  - **無原生影片生成**：隨著 Sora 於 2026 年全面下線，若工作流高度依賴 AI 影片生成，需另尋其他生態（例如 Google Veo 等）。
  - **重度 Codex／深度研究易撞到 5 小時上限**：Plus 受限於統一 Token 額度池與 5 小時滾動上限，若每天長時間跑 Codex 重構加上多份 Deep Research，容易提前耗盡額度；此時需評估升級至 **Pro（$100 / $200 / 月）** 以解除 5 小時限制並取得 10x–20x 倍數配額，或搭配其他 $20 級距工具分工使用。
