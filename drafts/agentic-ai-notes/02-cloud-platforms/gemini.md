# Google Gemini 生態系完整筆記

> 最後更新：2026-12-08

2026 年底的 Google Gemini 已不再只是單一聊天機器人，而是整合了 **Gemini 4 世代模型**、**Google One 雲端儲存**、**Workspace 辦公 AI**、**Gemini Notebook（原 NotebookLM）**、**Google Flow / Veo 影音工作室**、**Google Colab GPU 算力**與 **Google Antigravity 代理開發平台**的全方位生態系。

---

## 1. 官方網址總覽

| 產品／資源 | 說明 | 官方網址 |
| :--- | :--- | :--- |
| **Google Gemini（網頁版）** | 對話、Deep Research、圖片／影片生成與日常工作入口 | [gemini.google.com](https://gemini.google.com) |
| **Google AI 訂閱方案頁** | 查看與比較 Free、AI Plus、AI Pro、AI Ultra 方案內容 | [gemini.google/subscriptions/](https://gemini.google/subscriptions/) |
| **Google One AI 方案管理** | 訂閱、升級與管理雲端空間及家庭共享權益 | [one.google.com/about/google-ai-plans/](https://one.google.com/about/google-ai-plans/) |
| **Google Antigravity 平台** | AI-First 開發與代理編排平台（含 Antigravity 2.0、IDE、CLI） | [antigravity.google](https://antigravity.google) |
| **Antigravity 官方文件** | 快速上手、Rules、Skills、Plugins、Hooks 與 MCP 完整指南 | [antigravity.google/docs/getting-started](https://antigravity.google/docs/getting-started) |
| **Antigravity 官方更新日誌（Changelog）** | 追蹤 Antigravity 2.0、IDE、擴充套件與 CLI 最新版本功能與修復（CLI 內亦可用 `/changelog` 查看） | [antigravity.google/docs/changelog/](https://antigravity.google/docs/changelog/) |
| **Antigravity CLI（GitHub）** | Go 語言打造的終端代理工具 `agy`（承接原 Gemini CLI 體驗） | [github.com/google-antigravity/antigravity-cli](https://github.com/google-antigravity/antigravity-cli) |
| **Antigravity Python SDK** | 程式化編排代理與自訂工具暴露的官方 Python SDK | [github.com/google-antigravity/antigravity-sdk-python](https://github.com/google-antigravity/antigravity-sdk-python) |
| **Gemini CLI（GitHub）** | 傳統開源終端 CLI（持續維護供舊版與企業工作流參考） | [github.com/google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) |
| **Gemini Notebook** | 原 NotebookLM，以來源為本的 AI 研究與多媒體筆記工作區 | [notebook.google](https://notebook.google) |
| **Google Colab** | 雲端 Jupyter Notebook，內建 Gemini Data Science Agent 與 GPU/TPU | [colab.research.google.com](https://colab.research.google.com) |
| **Google Colab CLI（GitHub）** | 官方開源 CLI，讓終端機與 AI Agent 直接呼叫 Colab GPU 算力 | [github.com/googlecolab/google-colab-cli](https://github.com/googlecolab/google-colab-cli) |
| **Google Flow** | 整合 Veo 與 Imagen 的 AI 電影製作與影音創作工作室 | [flow.google](https://flow.google) |
| **Google AI Studio** | 瀏覽器端模型原型測試、提示詞實驗與 API Key 申請介面 | [aistudio.google.com](https://aistudio.google.com) |
| **Gemini API 開發者文件** | Gemini 模型規格、Interactions API、Deep Research API 與 SDK 文件 | [ai.google.dev](https://ai.google.dev) |

---

## 2. 訂閱方案對照（Free vs. Google AI Pro vs. Ultra）

Google 已於 2026 年全面整併舊有的「Gemini Advanced」與「Google One AI Premium」名稱，改為統一的 **Google AI 訂閱分級**。台灣地區 **Google AI Pro** 定價為 **NT$650／月**（美國為 $19.99／月，年繳 $199.99 約省 16%）；另提供輕量級的 **Google AI Plus**（$4.99／月）與兩檔旗艦級 **Google AI Ultra**。

| 比較項目 | Free（免費版） | Google AI Plus（參考） | Google AI Pro（$20 級距主力） | Google AI Ultra（高階參考） |
| :--- | :--- | :--- | :--- | :--- |
| **定價（美金／台幣）** | $0 | $4.99／月 | **$19.99／月**（年繳 $199.99）<br>**台灣 NT$650／月** | **5x 檔**：$99.99／月（NT$3,300）<br>**20x 檔**：$199.99／月（NT$6,500） |
| **主力模型存取** | 自動路由（以 Flash-Lite 為主） | Gemini 4 Hydrogen / Flash | **Gemini 4 Neon + Hydrogen** | **Gemini 4 Carbon（最高額度）** + Neon |
| **上下文視窗** | 32K tokens | 128K tokens（約 190 頁） | **100 萬 tokens**（約 1,500 頁或 3 萬行程式碼） | **100 萬 tokens** |
| **用量倍數與計量機制** | 標準算力額度 | 免費版 **2x** | 免費版 **4x** | Pro 版的 **5x** 或 **20x** |
| **Google One 雲端空間** | 15 GB | 400 GB | **5 TB**（可家庭共享） | **20 TB**（5x 檔）／**30 TB**（20x 檔） |
| **Workspace AI 整合** | 無 | 基礎整合 | 內嵌 **Gmail、Docs、Vids** 等個人版應用 | 完整內嵌個人版 Workspace AI |
| **Colab 運算單元（CU）** | 無（僅免費 T4 浮動資源） | 無 | **每月 200 個 CU**（免另購 Colab Pro） | **每月 2,000 個 CU** |
| **Flow / Veo 創作點數** | 有限體驗 | 200 點／月 | **1,000 點／月** | **10,000–25,000 點／月**（最高畫質與優先權） |
| **Gemini Notebook 額度** | 基礎免費額度 | 擴充額度 | 進階筆記本上限、來源數與 Deep Research 額度 | 最高等級上限與進階模型能力 |
| **Google Antigravity** | 基礎可用 | 基礎額度 | 入門優先額度與 AI Studio 推廣額度 | 最高速率上限與進階代理執行權限 |
| **加值合作福利** | 無 | 無 | **YouTube Premium Lite**（依地區而異） | **YouTube Premium 家庭方案** |

### 額度計算與企業版補充說明

* **算力制滾動刷新（Compute-Based Usage）**：Google 已捨棄死板的「每日固定訊息數」，改採**每 5 小時滾動刷新＋每週總量上限**的算力計量。執行 Deep Research、塞入 100 萬 token 長文件、啟動 Deep Think 深度推理或生成影音會消耗較多額度；用完高階模型配額時，系統通常會自動降級至輕量模型（如 Flash-Lite）讓對話不中斷。
* **個人版 vs. 企業版 Workspace AI**：個人訂戶透過 Google AI Pro 即可在 Gmail、Docs、Vids 中直接使用 Gemini；若為公司或組織，則需透過 **Gemini for Google Workspace** 企業附加元件管理，其優勢在於擁有獨立的組織配額（如 Google Meet 翻譯逐字稿、Sheets 公式輔助、Vids 影片生成）以及**保證企業資料絕不用於訓練基礎模型**的隱私條款。

---

## 3. 核心應用功能詳解

### 3.1 Gemini 4 系列模型（與 Gemini 3 世代分工）

2026 年底推出的 **Gemini 4** 家族打破過往 Pro／Flash 命名，改以化學元素區分定位，全面強化深度推理、長程代理執行與程式開發能力；而 **Gemini 3**（如 Gemini 3.8 Flash）則維持為高性價比的日常與即時生產主力，舊世代 Gemini 2.5 已逐步淘汰並自動遷移。

* **Gemini 4 Carbon**：最高階旗艦前沿模型，專攻極高難度推理、複雜系統設計與深度思考（Deep Think），主要配給 Ultra 訂戶。
* **Gemini 4 Neon**：主力進階前沿模型，針對複雜推理、程式架構、自主工作流與資安分析最佳化，為 Google AI Pro 訂戶的核心高階模型。
* **Gemini 4 Hydrogen**：高速且穩定的日常開發與代理模型，適合日常寫程式與背景自動化任務（例如驅動「Tasks in Gemini」背景排程任務）。
* **Gemini 4 Argon**：輕量高效的企業與開發橋接模型，在速度與推論深度間取得平衡。
* **規格亮點**：標準支援 **100 萬 tokens 上下文視窗**，預設輸出上限為 64K tokens，開啟長輸出模式（Long Decode）最高可達 100 萬 tokens。

### 3.2 Deep Research（自主深度研究）

整合於 [gemini.google.com](https://gemini.google.com) 與 [Gemini Notebook](https://notebook.google) 的代理式研究功能，適合需要跨數十至數百份網頁進行市場調查、技術評估或文獻整理的情境：

* **協作式研究規劃（Collaborative Planning）**：下達複雜問題後，系統會先擬定多步驟研究計畫，使用者可在執行前直接修改重點、限定時間範圍或比較維度。
* **多輪自主檢索與交叉驗證**：背景自動執行數十至數百次搜尋，動態調整查詢關鍵字並比對矛盾資訊。
* **跨來源整合**：除了公開 Google 搜尋，亦可依帳戶權限串接個人上傳檔案、Google Drive 文件與 Gmail 信件。
* **結構化報告與匯出**：產出附帶行內引用連結的多頁研究報告，進階版本可自動內嵌數據圖表，並支援一鍵匯出至 Google Docs。
* **開發者 API**：可透過 [ai.google.dev](https://ai.google.dev) 的 **Interactions API** 直接在自家應用中呼叫 Deep Research 代理。

### 3.3 Gemini Notebook（原 NotebookLM）

原名 NotebookLM，現已正式更名為 **Gemini Notebook**，官方網址移至 [notebook.google](https://notebook.google)（舊網址 `notebooklm.google.com` 會自動永久轉址）：

* **Fast Research 與 Deep Research 雙模式**：快速研究適合即時抓資料或從 Drive 找檔案；深度研究則可直接將**整份研究報告與所有底層引用來源**一鍵匯入筆記本，瞬間建立有憑有據的專屬知識庫。
* **廣泛的來源格式**：除 PDF 與純文字外，完整支援 Word（`.docx`）、Google Sheets（結構化數據分析）、Google Drive 連結與圖片上傳。
* **Studio 多媒體轉換**：可將筆記本內容一鍵轉換為 **Audio Overviews（Podcast 雙人對談音訊）**、**Video Overviews（影片導覽）**、心智圖、簡報（Slide Decks）、資訊圖表、測驗題與學習閃卡。

### 3.4 圖片與 Veo 影片生成（Google Flow）

Google 將影音創作能力整合至專屬 AI 電影創作工作室 **Google Flow**（[flow.google](https://flow.google)，原位於 Google Labs 實驗室），同時也於 Gemini 網頁版與 AI Studio 提供對應生成能力：

* **Veo 影片生成（Veo 3 / Veo 3.1）**：支援高畫質影片生成與圖片轉影片，具備**原生音訊同步生成**（直接產出對白、音效與環境音）、角色外觀一致性維持與電影級運鏡控制。
* **Imagen 圖像生成（Imagen 4）**：主打高解析度擬真細節（光影、毛髮、布料質感）與精準的圖內文字排版能力。
* **Gemini 腳本與互動剪輯**：由 Gemini 負責分鏡腳本規劃與自然語言互動修改，搭配 Google AI Pro 每月附贈的 1,000 點 Flow 創作點數即可進行日常影音製作。

### 3.5 Google Colab（Gemini 除錯、A100 算力與 Colab CLI）

[colab.research.google.com](https://colab.research.google.com) 已從單純的雲端筆記本進化為 AI-First 資料科學與 GPU 算力工作區：

* **內建 Gemini Data Science Agent 與智慧除錯**：上傳 CSV／Excel／JSON 後，以白話文描述分析目標，Agent 會先擬定步驟計畫，接著**自動新增並執行程式格**（自動載入 Pandas、Scikit-learn、Matplotlib 等套件完成 EDA、資料清洗與視覺化）。當執行拋出錯誤（如 `KeyError`、`TypeError` 或維度不符）時，Gemini 會直接讀取 Runtime 錯誤訊息，提供 **Diff 檢視畫面**讓開發者一鍵審核並套用修復。
* **每月 200 個運算單元與 A100 GPU**：訂閱 Google AI Pro 即自動享有每月 **200 CU**（Ultra 為 2,000 CU），可驅動資料中心級 **NVIDIA A100（含 80GB HBM 版本）**、L4、H100 或 TPU 加速器。依實測動態費率估算，200 CU 約可支援 A100 80GB 運算約 30 小時，足以應付開源模型微調（如 Gemma）或 ComfyUI 批次生圖。
* **Google Colab CLI（`google-colab-cli`）**：官方開源的終端機工具（[github.com/googlecolab/google-colab-cli](https://github.com/googlecolab/google-colab-cli)），支援以 `uv tool install google-colab-cli` 或 `pip` 安裝。開發者或本機 AI Agent（如 Antigravity、Claude Code、Codex）可直接從終端機執行 `colab run --gpu A100 train.py`，自動建立雲端 GPU 環境、上傳腳本、跑完實驗、下載成果並自動釋放主機以節省 CU，並內建專屬 Skill 定義方便 Agent 自主呼叫與除錯。

### 3.6 Google Antigravity 平台

[antigravity.google](https://antigravity.google) 是 Google 推出的 AI-First 軟體開發與代理編排平台，涵蓋四個互相協作的介面層：

* **Antigravity 2.0（獨立桌機應用）**：脫離單一編輯器的平行代理指揮中心，具備左側邊欄（專案切換、排程任務 Cron／計時器、Skills 與外掛管理）、支援 `/` 斜線指令與 `@` 上下文提及的對話畫布，以及可即時檢視子代理、背景任務、Artifacts、檔案異動與終端機的輔助面板（Auxiliary Pane）。
* **Antigravity IDE（獨立 AI 編輯器）**：基於 VS Code 打造的整合開發環境，提供三種互動層級——被動預測（Antigravity Tab 自動補全、Supercomplete 區塊 Diff、Tab to Jump / Import）、行內指令（`Ctrl+I` / `⌘+I` 局部重構與補文件）以及側邊欄協作代理（支援 Planning Mode 先審計畫再動手、行內 Code Lenses 與報錯自動修復）。
* **Antigravity CLI（`agy`）**：以 Go 語言重寫的現代化終端代理工具（[github.com/google-antigravity/antigravity-cli](https://github.com/google-antigravity/antigravity-cli)），承接原開源 Gemini CLI 的終端體驗，適合無頭自動化、CI/CD 與純終端工作流。
* **Antigravity Python SDK**：透過 [antigravity-sdk-python](https://github.com/google-antigravity/antigravity-sdk-python) 讓開發者以程式碼編排代理、租用代理工作階段與暴露自訂工具。
* **安全與權限控管**：提供全域與專案覆寫兩層設定，包含終端機沙盒（Terminal Sandbox）、工具執行策略（`always-proceed`、`request-review`、`strict`、`proceed-in-sandbox`）、工作區外檔案存取控制、網路存取白名單與指令允許／禁止清單。

---

## 4. 工作資料夾規範與 Skill / Plugin 標準

Google Antigravity 與 Gemini 開發工具全面擁抱開放標準，同時提供細緻的階層式客製化架構（詳見 [antigravity.google/docs/rules](https://antigravity.google/docs/rules)、[skills](https://antigravity.google/docs/skills)、[plugins](https://antigravity.google/docs/plugins)、[hooks](https://antigravity.google/docs/hooks) 與 [mcp](https://antigravity.google/docs/mcp)）：

| 客製化類型 | 設定檔案／資料夾路徑 | 載入範圍與機制 | 適用情境 |
| :--- | :--- | :--- | :--- |
| **Rules（規則）** | `AGENTS.md`、`GEMINI.md`、`.agents/rules/*.md` | 階層式自動發現（由 CWD 向上遍歷至 Repo 根目錄），依路徑自動去重 | 專案編碼規範、API 限制、語系與團隊協作準則（支援 `always_on` 與 `model_decision` 觸發） |
| **Skills（技能）** | `.agents/skills/<name>/SKILL.md` | **漸進式揭露（Progressive Disclosure）**，按需載入 | 多步驟 SOP、發布流程、除錯手冊與特定工具工作流 |
| **Plugins（外掛）** | `plugins/<name>/plugin.json` | 單一套件封裝（可統一安裝／啟用／停用） | 將一組相關的 Skills、Rules、Hooks、Agents 與 MCP 打包分享或上架市集 |
| **Hooks（生命週期掛鉤）** | `hooks.json` | 事件驅動（如工具執行前後） | 自動化防呆檢查、格式驗證或強制觸發本地腳本 |
| **MCP Servers** | `mcp_config.json` | 外部工具協定整合 | 串接資料庫、瀏覽器自動化、內部 API 或第三方雲端服務 |

### 關鍵設計與實務重點

1. **相容 `AGENTS.md` 與 `GEMINI.md`**：專案根目錄與子目錄皆可放置跨平台標準的 `AGENTS.md` 或 Google 專屬的 `GEMINI.md`；團隊共享設定建議統一放在版控下的 `.agents/`（亦相容 `.agent/`）資料夾。
2. **漸進式揭露省 Token**：`SKILL.md` 預設只將名稱與簡短描述注入系統提示，不會一次把所有手冊塞進上下文視窗；唯有當模型判斷任務相關或使用者明確觸發時，才會讀取完整內容，大幅降低 Context 汙染。
3. **明確的載入優先序（由高至低）**：
   1. 專案工作區階層自動發現（由當前工作目錄向上至 `.git` 根目錄）
   2. 專案內明確宣告的 `skills.json` / `plugins.json`
   3. 本機全域設定（`~/.gemini/config/`，跨專案通用）
   4. 平台內建（Built-in）技能
   5. 全域 JSON 宣告設定
4. **子代理（Subagents）與多代理協作**：Antigravity 原生支援將獨立子任務委派給子代理（Subagents），或在複雜多檔作業中透過 Swarm 共享看板進行分工與獨立審查（Verifier），並可為不同角色設定獨立工作副本與權限邊界。

---

## 5. 適合誰與 $20 級距定位總結

在各家 AI 平台都將主力消費方案定在 $20／月（約 NT$650）的戰場中，**Google AI Pro** 扮演的是**「跨場景全能整合王（生態系性價比最高）」**的角色：

* **最強護城河——打包價值遠超單買**：$19.99／NT$650 不只買到 Gemini 4 Neon／Hydrogen 與 100 萬 token 上下文，還直接打包了 **5 TB Google One 雲端空間（可家庭共享）**、**每月 200 個 Colab 運算單元（可開 A100 GPU）**、**Workspace 個人版 AI**、**1,000 點 Flow／Veo 影音生成點數**與 **YouTube Premium Lite**。對原本就有付費買 Google Drive 空間或 Colab 算力的人來說，AI 功能幾乎等於「免費附贈」。
* **最適合的族群**：
  * **Google 生態重度使用者**：日常仰賴 Gmail、Google Drive、Docs、Photos 且需要大容量雲端備份的個人或家庭。
  * **資料科學家、研究生與 AI 開發者**：需要用 Gemini Notebook 消化大量論文與多媒體簡報，同時搭配 Colab 每月 200 CU 與 Colab CLI 跑 GPU 實驗、並以 Antigravity 進行代理式開發。
  * **自媒體與內容創作者**：想在單一訂閱內同時搞定 Deep Research 找題材、Imagen 4 生圖與 Flow / Veo 3 產出含原生音效的短影音。
* **定位取捨與搭配建議**：
  * 若你需要最高階的 **Gemini 4 Carbon** 長程推理或極大量 Veo 影片與 Colab 算力（2,000 CU），才需要考慮升級至 $99.99–$199.99 的 **Google AI Ultra**。
  * 在 $20 級距中，Google AI Pro 的強項在於「**超長上下文＋雲端空間＋GPU 算力＋多媒體影音＋Workspace 整合**」的廣度；若你的日常工作高度偏重特定高強度軟體工程代理體驗，許多進階開發者會將 Google AI Pro 作為基礎設施底座（吃 5 TB、Colab A100、Notebook 與 Deep Research），再視需求搭配其他 $20 級距工具互補。
