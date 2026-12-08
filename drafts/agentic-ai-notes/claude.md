# Anthropic Claude 生態系完整筆記（2026 年底版）

> **最後更新：2026-12-08**  
> 本筆記彙整截至 2026 年底 Anthropic Claude 官方方案、核心代理功能、雲端整合實務，以及 Claude Code 工作資料夾與開放標準規範，提供個人與開發者評估 $20/月級距配置之參考。

---

## 一、官方網址總覽

| 項目 | 用途說明 | 官方網址 |
| :--- | :--- | :--- |
| **Claude 網頁版** | 主要對話介面、Projects、Artifacts、Research、連接器設定與用量查詢 | https://claude.ai |
| **Claude 桌面版下載** | macOS / Windows 桌面端程式，支援 **Claude Cowork** 本地資料夾存取與 MCP | https://claude.ai/download |
| **方案定價頁** | Free、Pro、Max、Ultra、Team、Enterprise 最新方案與額度說明 | https://claude.com/pricing |
| **Anthropic 官網** | 官方部落格、模型發布公告（Claude 5.5 世代等）與安全性研究 | https://www.anthropic.com |
| **Anthropic Console** | 申請 API 金鑰、帳務管理、Prompt Playground 與用量紀錄 | https://console.anthropic.com |
| **Claude Platform** | 開發者入口、API 技術文件與託管代理（Managed Agents）指南 | https://platform.claude.com |
| **Claude Code 官方文件** | 終端機與 IDE 寫程式代理安裝、`CLAUDE.md`、Rules、Skills、Hooks、Subagents 文件 | https://code.claude.com/docs |
| **Claude in Chrome** | 官方瀏覽器擴充功能（安裝前請確認發布者為 Anthropic） | https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn |
| **Claude 支援中心** | Cowork、Artifacts、Research、Google Workspace 與 Microsoft 365 整合教學 | https://support.anthropic.com |
| **Agent Skills 官網** | Anthropic 發起、跨平台通用的 `SKILL.md` 開放標準規格文件 | https://agentskills.io |
| **Anthropic Python SDK** | 在 Python 或 Google Colab 呼叫 Claude API 的官方套件（`pip install anthropic`） | https://pypi.org/project/anthropic/ |

---

## 二、方案對照：Free vs. Pro vs. 高階 Max / Ultra

### 1. 個人訂閱方案一覽（參考官方定價頁：https://claude.com/pricing ）

| 比較項目 | Free | Pro（主力 $20 級距） | Max（重度專業） | Ultra（極重度／參考） |
| :--- | :--- | :--- | :--- | :--- |
| **定價** | **$0 / 月** | **$20 / 月**（年繳 **$17 / 月**，一次預付 $200/年） | **$100 / 月**（僅月繳） | **$200 / 月**（僅月繳） |
| **可用模型** | 標準存取 Sonnet、Haiku（一般不含 Opus） | 完整存取 **Opus、Sonnet、Haiku** | 完整存取 **Opus、Sonnet、Haiku**（尖峰優先） | 完整存取全系列模型（尖峰優先） |
| **用量額度** | 5 小時與每週皆有較低上限 | 顯著高於 Free 的 5 小時與每週額度；用盡可選開超額計費（依 API 費率） | **Pro 的 5 倍用量**（5 小時滾動與每週皆為 5x） | **約 Pro 的 10 倍每週用量** |
| **內含 API 額度** | 無 | 無 | **每月 $100 API 額度**（可用於 Claude Platform） | **每月 $200 API 額度** |
| **Projects 上限** | **上限 5 個** | 擴充 Projects 上限 | 擴充 Projects 上限 | 擴充 Projects 上限 |
| **對話與基礎工具** | Web / Desktop / Mobile、網頁搜尋、檔案建立、程式碼執行、記憶、Artifacts、Slides / Docs、App 連接器 | 包含 Free 全部功能 | 包含 Pro 全部功能 | 包含 Max 全部功能 |
| **進階代理與整合** | 不含進階代理工具 | 解鎖 **Claude Code**、**Claude Cowork**、**Research**、**Claude in Chrome**、**Microsoft 365** 與 **Google Workspace** 進階整合 | 包含 Pro 全部進階工具，外加新功能搶先體驗（如 Fable 等） | 包含 Max 全部功能與最高優先權 |

> **備註**：企業與團隊另有 Team 與 Enterprise 方案，提供集中帳務、管理員權限控管與 OpenTelemetry 稽核日誌。

### 2. Claude 5.5 模型家族定位（2026 年底主力陣容）

| 模型 | 發布時間 | 角色定位 | 建議使用情境 |
| :--- | :--- | :--- | :--- |
| **Claude Opus 5.5** | 2026 年 9 月 | 旗艦最高智能 | 複雜多步驟代理編排、困難架構設計、深度研究與高難度推理（支援微調推理 effort 強度） |
| **Claude Sonnet 5.5** | 2026 年 9 月 | 日常主力平衡款 | 日常軟體開發、除錯、文件撰寫、介面設計與結構化代理工作流，速度與成本效益最佳 |
| **Claude Haiku 5.5** | 2026 年 10 月 | 極速低成本小模型 | 即時分類、摘要、資料路由，或作為輕量級 Subagent 執行大量重複子任務（首代支援 effort 控制的 Haiku） |

### 3. 重要機制提醒：單一共用額度池與雙重時鐘

在評估 Pro 或 Max 方案時，務必理解 Anthropic 的額度計算邏輯：

1. **單一共用額度池（One Shared Pool）**  
   無論你從 **Claude 網頁／桌面／手機版對話**、**Claude Code（終端機 / IDE）**、**Claude Cowork** 還是 **Claude in Chrome** 操作，**全部共享同一個帳號額度池**。若在 Claude Code 連續跑大型重構，會同步耗盡網頁版與 Cowork 的可用額度。
2. **雙重時鐘限流（5 小時滾動 ＋ 每週總量）**  
   - **5 小時滾動視窗**：從該視窗第一則訊息起算，滿 5 小時重置。並非固定則數，消耗量取決於**模型選擇（Opus 消耗遠高於 Sonnet/Haiku）**、對話上下文長度、附件大小、工具呼叫次數與推理強度（effort）。
   - **每週總額度（7 天上限）**：於帳號指定的每週固定時間重置。重度使用者即使 5 小時視窗剛重置，仍可能因為累積用量觸及每週天花板而暫時受限。
3. **即時監控用量**  
   - 網頁版：前往 `https://claude.ai` → **Settings > Usage** 查看 5 小時與每週消耗百分比及精確重置時間。
   - 終端機：在 Claude Code 內輸入 `/usage` 指令即可即時查詢。

---

## 三、核心應用功能詳解

### 1. Claude Code（終端機與 IDE 寫程式代理）
- **官方文件**：https://code.claude.com/docs
- **定位**：直接駐紮在本地終端機與 IDE 的自主寫程式代理，包含於 Pro 及以上訂閱方案（亦可透過 API 計費使用）。
- **核心能力**：直接讀取整個專案程式碼庫、跨檔案規劃與修改程式碼、執行終端機指令與單元測試、處理 Git 分支與 PR 流程，並完整支援 `CLAUDE.md`、`.claude/rules/`、Skills、Hooks、Subagents 與 MCP（Model Context Protocol）伺服器。

### 2. Claude Cowork（桌面自主知識工作代理）
- **官方入口**：透過 Claude 桌面版（https://claude.ai/download ）與網頁主介面（https://claude.ai ）使用；說明文件見 https://support.anthropic.com
- **定位**：將 Claude Code 的自主執行能力延伸到**非工程師的日常知識工作**（行銷、營運、財務、法務、行政等），從「只會回文字的聊天機器人」升級為「能直接整理電腦檔案與產出成品的桌面代理」。
- **核心運作方式**：
  - **指定工作資料夾授權**：使用者僅需授權電腦上的特定資料夾（而非整顆硬碟），降低權限風險。
  - **自主規劃與跨檔執行**：下達自然語言目標（例如「整理這個資料夾的報價單 PDF、抽出金額統整成 Excel、順便寫一份摘要 Word」），Cowork 會先列出執行計畫，再自主遍歷子目錄、讀取與建立/修改 Word、Excel、PDF、CSV 等檔案。
  - **人機協作安全護欄（Human-in-the-Loop）**：涉及刪除檔案或對外送出成品等高風險操作前，會暫停並要求使用者明確核准。

### 3. Research（多步驟深度研究）
- **官方入口**：https://claude.ai （功能說明見 https://support.anthropic.com ）
- **核心能力**：針對複雜主題自動拆解子問題，反覆執行多輪網路搜尋，並可結合已授權的 Google Workspace、Microsoft 365 或其他連接器資料交叉比對，最後產出結構完整且附帶來源連結的研究報告。

### 4. Artifacts（即時互動產出視窗）
- **官方入口**：https://claude.ai （功能說明見 https://support.anthropic.com ）
- **核心能力**：在對話右側開啟獨立視窗，即時渲染與預覽程式碼、HTML/React 互動小工具、SVG 流程圖、長篇文件與簡報（Slides）。支援版本回溯與直接迭代修改，不必在長篇對話紀錄中來回複製貼上。

### 5. Claude in Chrome（瀏覽器側邊欄與網頁代理）
- **官方擴充功能**：https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn
- **核心能力**：需搭配付費方案使用。能在 Chrome 瀏覽器中直接讀取當前頁面脈絡、摘要長文、協助填寫表單與執行多步驟網頁操作。安裝時請務必確認擴充功能發布者為 **Anthropic**。

### 6. Microsoft 365 與 Google Drive 整合（含 Google Colab 兩種實務串接）

#### A. Microsoft 365 整合
- Pro 及以上方案支援 Microsoft 365 連接器與增益集，讓 Claude 能在授權範圍內檢索與運用 Outlook、OneDrive、SharePoint 與 Office 文件內容，加速簡報、試算表與商務郵件處理（設定與安全指南見 https://support.anthropic.com ）。

#### B. Google Drive / Google Workspace 整合
- 在 Claude 設定中啟用 Google Workspace 連接器後，即可直接搜尋並讀取 Google Drive 中的文件與檔案，將雲端資料納入對話、Projects 或 Research 的參考上下文（設定教學見 https://support.anthropic.com ）。

#### C. 與 Google Colab 串接的兩種實務做法

針對資料科學、機器學習或習慣在 Google Colab 寫 Python 的使用者，與 Claude 配合有兩種主流路線：

| 實務路線 | 運作方式 | 計費來源 | 適用情境 |
| :--- | :--- | :--- | :--- |
| **方式一：Colab Python 呼叫 Anthropic API** | 在 Colab Notebook 安裝官方 Python SDK（`pip install anthropic`），透過 Colab Secrets 載入 API Key 程式化呼叫 Claude | **Anthropic Console API 獨立計費**（不扣 Pro 月費額度） | 需要對資料集批次跑推論、自動化資料清洗、建立實驗管線或呼叫指定模型參數 |
| **方式二：Claude 網頁版透過 Google Drive 直接讀 `.ipynb`** | 啟用 Google Drive 連接器，直接在 `claude.ai` 選取 Drive 內 `Colab Notebooks/` 的 `.ipynb` 檔案（本質為 JSON 純文字） | **使用 Claude 訂閱方案額度**（免另付 API 費用） | 需要 Claude 幫忙看懂整份 Notebook、找 Bug、重構程式碼、補寫註解或產出分析報告 |

**方式一：Colab 呼叫 Anthropic API 最小範例**（API Key 申請：https://console.anthropic.com ；SDK 套件：https://pypi.org/project/anthropic/ ）

```python
# Cell 1: 安裝官方 Python SDK
!pip install -q anthropic
```

```python
# Cell 2: 從 Colab Secrets 讀取金鑰並呼叫 Claude
from google.colab import userdata
from anthropic import Anthropic

client = Anthropic(api_key=userdata.get("ANTHROPIC_API_KEY"))

response = client.messages.create(
    model="claude-sonnet-5-5",  # 請依 Anthropic Console 最新可用模型 ID 調整
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "請幫我檢查這段 pandas 資料前處理邏輯有無記憶體漏失。"}
    ],
)

print(response.content[0].text)
```

> **進階補充**：若同時使用 Claude Desktop 或 Claude Code，Google 亦提供官方 Colab MCP Server，可讓本地代理直接連接 Colab Runtime 執行儲存格並回傳執行結果。

---

## 四、工作資料夾規範與 Skill / Hooks / Subagents 標準

Claude Code 的設計核心是將代理控制機制明確拆分為兩類：**非決定性指令（Non-deterministic，由模型閱讀並遵循，可能偶有遺漏）** 與 **決定性護欄（Deterministic，由底層 Harness 硬性攔截執行，零例外）**。完整官方文件見 https://code.claude.com/docs 。

### 1. 標準專案目錄結構

```text
your-project/
├── CLAUDE.md                        # 專案常駐記憶（精簡、每次對話必載入）
└── .claude/
    ├── rules/                       # 模組化規則（可依檔案路徑 glob 延遲載入）
    │   ├── api-guidelines.md
    │   └── frontend-style.md
    ├── skills/                      # 可重複使用的程序手冊（遵循 agentskills.io 開放標準）
    │   └── release-checklist/
    │       ├── SKILL.md             # 必備：YAML frontmatter + 執行步驟
    │       ├── scripts/             # 選用：輔助腳本
    │       ├── references/          # 選用：參考文件或 Schema
    │       └── assets/              # 選用：範本或靜態資源
    ├── settings.json                # 專案設定與 Hooks 生命週期防呆
    └── agents/                      # 隔離上下文的子代理定義（可進版控供團隊共用）
        └── code-reviewer.md
```

### 2. 五大機制詳解

#### ① `CLAUDE.md`（全域／專案常駐記憶）
- **載入方式**：每次會話啟動時自動載入，並在上下文壓縮後重新注入。
- **最佳實務**：官方建議保持精簡（**控制在 200 行以內**），因為每一輪對話都會計入上下文成本。只放高階專案架構、常用建置／測試指令與全專案通用的核心慣例，細節應拆分至 `.claude/rules/` 或 `skills/`。

#### ② `.claude/rules/`（模組化與路徑限定規則）
- 用於取代把所有規範塞進單一肥大 `CLAUDE.md` 的做法。
- 支援在 Markdown 頂部透過 YAML frontmatter 的 `paths` 欄位指定 glob 範圍，實現**延遲載入（Lazy Loading）**——只有當 Claude 讀取或修改符合路徑的檔案時才會載入該規則，大幅節省 Token：

```markdown
---
paths:
  - "src/api/**/*.ts"
---

# API 開發規範
- 所有端點必須使用 Zod 驗證輸入參數。
- 禁止在錯誤回應中回傳內部堆疊追蹤。
```

#### ③ `.claude/skills/<name>/SKILL.md`（Agent Skills 開放標準）
- **官方標準網址**：https://agentskills.io （由 Anthropic 發起，現已移交 Linux Foundation 旗下 Agentic AI Foundation 治理，跨 Claude Code、OpenAI Codex、Cursor、Gemini CLI、GitHub Copilot 通用）。
- **三層漸進式揭露（Progressive Disclosure）**：
  1. **啟動探索（Discovery）**：僅載入每個 Skill 的 `name` 與 `description`（每個約數十至百個 Token），不佔用大量上下文。
  2. **按需啟動（Activation）**：當使用者意圖符合 `description` 或以斜線指令（如 `/release-checklist`）呼叫時，才載入 `SKILL.md` 完整內文。
  3. **執行呼叫（Execution）**：依步驟按需讀取 `references/`、`assets/` 或執行 `scripts/` 中的腳本。
- **`SKILL.md` Frontmatter 欄位**：
  - `name`（**必填**，限小寫英數字與連字號 `-`，最長 64 字元）
  - `description`（**必填**，最長 1024 字元，寫清楚「做什麼」與「何時觸發」）
  - `license`、`compatibility`、`metadata`、`allowed-tools`（皆為選填）

#### ④ `.claude/settings.json`（Hooks 生命週期決定性防呆）
- **核心價值**：`CLAUDE.md` 與 Rules 屬於軟性提醒，模型在長對話中偶爾可能忽略；**Hooks 則是硬性決定性執行**，直接由 Claude Code Harness 在特定生命週期事件（`SessionStart`、`PreToolUse`、`PostToolUse`、`Stop` 等）觸發本機 Shell 指令，**不消耗任何模型 Token**。
- **關鍵事件與防呆規則**：
  - `PreToolUse`：在工具執行**前**觸發。若腳本回傳 **Exit Code `2`**，Harness 會**硬性阻擋**該次工具呼叫，並把錯誤訊息回傳給 Claude 修正（適合阻擋危險指令、禁止改動敏感檔、強制安全掃描）；回傳 `0` 則放行。
  - `PostToolUse`：在工具執行**後**觸發（無法阻擋），適合在寫檔或編輯後自動執行 `prettier`、Linter 或測試。
  - 可用環境變數包含 `$CLAUDE_PROJECT_DIR`、`$TOOL_NAME`、`$TOOL_INPUT`、`$FILEPATH`，且完整 JSON 資訊會透過 `stdin` 傳入腳本。

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "python3 $CLAUDE_PROJECT_DIR/.claude/hooks/block-dangerous-cmd.py"
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "npx prettier --write \"$FILEPATH\""
          }
        ]
      }
    ]
  }
}
```

#### ⑤ `.claude/agents/*.md`（Subagents 隔離子代理）
- **存放位置**：專案級 `.claude/agents/<name>.md`（隨 Git 共享）或個人全域級 `~/.claude/agents/<name>.md`。
- **核心價值**：每個 Subagent 擁有**獨立的上下文視窗**、專屬系統提示詞與最小權限的工具清單（`tools`），執行完大量檔案搜尋或重度審查後，只回傳精簡摘要給主對話，避免主視窗上下文被雜訊淹沒。

```markdown
---
name: "code-reviewer"
description: "在程式碼修改後執行獨立安全與品質審查，檢查邊界條件與資安漏洞。"
tools:
  - Read
  - Grep
  - Glob
  - Bash
model: inherit
---

你是嚴謹的程式碼審查員。被呼叫時請執行 `git diff` 檢視最新變更，並依「嚴重錯誤 / 警告 / 建議」分級回報。
```

### 3. 五大機制選用決策矩陣

| 機制 | 載入／觸發時機 | 上下文 Token 成本 | 執行強制力 | 最佳適用場景 |
| :--- | :--- | :--- | :--- | :--- |
| **`CLAUDE.md`** | 每輪對話常駐載入 | 高（持續計費） | 非決定性（模型遵循） | 全域架構事實、常用指令、高階規範（< 200 行） |
| **`.claude/rules/`** | 檔案路徑符合 `paths` 時延遲載入 | 中（按需載入） | 非決定性（模型遵循） | 特定目錄或副檔名專屬規則（如 API vs. UI） |
| **`.claude/skills/`** | 意圖匹配或斜線指令觸發 | 極低（啟動僅讀摘要，觸發才載全文） | 非決定性（模型遵循） | 多步驟重複工作流、發布檢查清單、跨工具標準 SOP |
| **Hooks（`settings.json`）** | 生命週期事件自動觸發 | **零（由 Harness 執行）** | **決定性（硬性攔截）** | 不可破例的資安檢查、提交前自動格式化與測試防呆 |
| **Subagents（`.claude/agents/`）** | 任務委派時動態生成 | 獨立視窗（僅回傳摘要至主對話） | 非決定性（受限於工具白名單） | 大規模程式碼探索、平行子任務、獨立審查 |

---

## 五、適合誰與 $20 級距定位總結

### 1. 最適合的使用族群
- **軟體工程師與全端開發者**：需要高穩定度跨檔開發與嚴謹工程護欄（Claude Code ＋ `CLAUDE.md` ＋ Hooks ＋ Subagents ＋ `agentskills.io`）。
- **重度知識工作者與分析師**：每天需要整理大量本地 PDF / Office 檔案、做跨文件研究與互動式原型展示（Claude Cowork ＋ Research ＋ Artifacts ＋ Microsoft 365 / Google Drive 整合）。
- **重視長文品質與深度推理的使用者**：Claude 5.5 世代在長文寫作自然度、指令遵循與複雜推理上維持一線水準。

### 2. $20/月（Pro）級距的核心定位與取捨
- **定位亮點**：在 $20/月（年繳 $17/月）的單一訂閱裡，Anthropic 給出目前最完整的「**工作流代理全餐**」——涵蓋終端寫程式代理（Claude Code）、桌面本地檔案代理（Claude Cowork）、瀏覽器代理（Claude in Chrome）與跨平台標準化技能架構（Agent Skills）。
- **主要取捨與建議**：
  - **額度是最現實的瓶頸**：由於全平台共用單一額度池且受 5 小時滾動＋每週雙重上限約束，若每天高頻使用 Claude Code 搭配 Opus 5.5，Pro 方案相當容易觸頂。
  - **實務配置建議**：日常開發與一般任務預設使用 **Sonnet 5.5**（或以 **Haiku 5.5** 處理輕量 Subagent），將 **Opus 5.5** 保留給關鍵架構與困難除錯；若仍經常撞牆，可先開啟 Pro 的 API 超額計費彈性緩衝，確認重度需求穩定後再升級 **Max（$100/月，5x 用量＋$100 API 額度）**。
