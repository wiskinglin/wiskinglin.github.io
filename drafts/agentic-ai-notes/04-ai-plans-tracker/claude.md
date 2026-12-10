# Anthropic Claude 生態系完整筆記（2026 年底版）

> **最後更新：2026-12-10**  
> 本筆記彙整截至 2026 年底 Anthropic Claude 官方方案、核心代理功能與 Google Colab 雲端整合實務，供追蹤各級訂閱權益之用。（工作資料夾規範與 Skill / Hooks / Subagents 標準已移至 [`03-agent-frameworks-and-skills/workspace-and-skills.md`](../03-agent-frameworks-and-skills/workspace-and-skills.md)）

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

## 四、適合誰與 $20 級距定位總結

> 註：Claude Code 的 `CLAUDE.md`、`.claude/rules/`、`SKILL.md`、`settings.json` Hooks 與 `.claude/agents/` Subagents 規範已統一歸檔至 [`03-agent-frameworks-and-skills/workspace-and-skills.md`](../03-agent-frameworks-and-skills/workspace-and-skills.md)。

### 1. 最適合的使用族群
- **軟體工程師與全端開發者**：需要高穩定度跨檔開發與嚴謹工程護欄（Claude Code ＋ `CLAUDE.md` ＋ Hooks ＋ Subagents ＋ `agentskills.io`）。
- **重度知識工作者與分析師**：每天需要整理大量本地 PDF / Office 檔案、做跨文件研究與互動式原型展示（Claude Cowork ＋ Research ＋ Artifacts ＋ Microsoft 365 / Google Drive 整合）。
- **重視長文品質與深度推理的使用者**：Claude 5.5 世代在長文寫作自然度、指令遵循與複雜推理上維持一線水準。

### 2. $20/月（Pro）級距的核心定位與取捨
- **定位亮點**：在 $20/月（年繳 $17/月）的單一訂閱裡，Anthropic 給出目前最完整的「**工作流代理全餐**」——涵蓋終端寫程式代理（Claude Code）、桌面本地檔案代理（Claude Cowork）、瀏覽器代理（Claude in Chrome）與跨平台標準化技能架構（Agent Skills）。
- **主要取捨與建議**：
  - **額度是最現實的瓶頸**：由於全平台共用單一額度池且受 5 小時滾動＋每週雙重上限約束，若每天高頻使用 Claude Code 搭配 Opus 5.5，Pro 方案相當容易觸頂。
  - **實務配置建議**：日常開發與一般任務預設使用 **Sonnet 5.5**（或以 **Haiku 5.5** 處理輕量 Subagent），將 **Opus 5.5** 保留給關鍵架構與困難除錯；若仍經常撞牆，可先開啟 Pro 的 API 超額計費彈性緩衝，確認重度需求穩定後再升級 **Max（$100/月，5x 用量＋$100 API 額度）**。


---

## 參考資料（官方來源）

- **[官方主站 / 定價]** Anthropic Claude — [claude.ai](https://claude.ai) ｜ [claude.com/pricing](https://claude.com/pricing) ｜ [claude.ai/download](https://claude.ai/download)
- **[官方開發者文件]** Claude Platform & Claude Code — [platform.claude.com](https://platform.claude.com) ｜ [code.claude.com/docs](https://code.claude.com/docs) ｜ [console.anthropic.com](https://console.anthropic.com)
- **[官方支援與套件]** [Anthropic 支援中心](https://support.anthropic.com) ｜ [Anthropic Python SDK（PyPI）](https://pypi.org/project/anthropic/) ｜ [Claude in Chrome](https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn)
