# 主流 AI Agent 生態系全覽：開發工具、全天候個人代理與跨平台工作資料夾標準

> **最後更新：2026-12-08**
> **涵蓋範圍**：主流 AI 寫程式開發平台（Cursor、GitHub Copilot / Agent HQ）、全天候個人代理三大路線（OpenClaw、Hermes Agent、Meta Muse），以及跨平台開放標準（`AGENTS.md`、`SKILL.md`）與多工具防規則漂移實務。

---

## 一、官方網址總覽

下表彙整本文涵蓋之主流開發平台、24/7 個人代理與跨平台開放標準之官方網站、文件與程式碼庫網址：

| 類別 | 產品 / 標準 | 官方網站 / 入口 | 官方文件 / GitHub / 公告 |
| :--- | :--- | :--- | :--- |
| **開發平台** | **Cursor** | [cursor.com](https://www.cursor.com) | [官方文件](https://cursor.com/docs) · [Rules 文件](https://cursor.com/docs/context/rules) · [Cloud Agents 文件](https://cursor.com/docs/cloud-agent) · [定價與帳戶](https://cursor.com/docs/account/pricing) |
| **開發平台** | **GitHub Copilot / Agent HQ** | [github.com/features/copilot](https://github.com/features/copilot) | [Copilot 官方文件](https://docs.github.com/en/copilot) · [自訂指令文件](https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot) · [GitHub Blog](https://github.blog/) · [Awesome Copilot](https://github.com/github/awesome-copilot) |
| **自動化工作流** | **GitHub Agentic Workflows (`gh-aw`)** | [githubnext.com/projects/agentic-workflows](https://githubnext.com/projects/agentic-workflows) | [官方指南](https://github.github.com/gh-aw) · [GitHub Repo (`github/gh-aw`)](https://github.com/github/gh-aw) |
| **24/7 個人代理** | **OpenClaw** | [openclaw.ai](https://openclaw.ai) | [官方文件](https://docs.openclaw.ai) · [GitHub Repo (`openclaw/openclaw`)](https://github.com/openclaw/openclaw) |
| **24/7 個人代理** | **Hermes Agent（Nous Research）** | [hermes-agent.nousresearch.com](https://hermes-agent.nousresearch.com/) | [GitHub Repo (`NousResearch/hermes-agent`)](https://github.com/NousResearch/hermes-agent) |
| **24/7 個人代理** | **Meta Muse** | [muse.ai](https://muse.ai) | [Meta 官方新聞室](https://about.fb.com/) · [Meta 公司資訊](https://about.meta.com/) |
| **跨平台標準** | **AGENTS.md** | [agents.md](https://agents.md/) | 跨工具專案規範開放標準（給 AI 看的 `README.md`） |
| **跨平台標準** | **Agent Skills（`SKILL.md`）** | [agentskills.io](https://agentskills.io/) | 漸進式揭露（Progressive Disclosure）技能封裝開放標準 |

---

## 二、寫程式開發平台與規則標準

到了 2026 年，AI 輔助開發已從「單行補全與側邊欄聊天」全面演進為**非同步背景代理（Cloud / Background Agents）**與**版本控管化的規則系統**。其中以 Cursor 與 GitHub Copilot / Agent HQ 最具代表性。

### 1. Cursor

- **官方網站**：[cursor.com](https://www.cursor.com) ｜ **官方文件**：[cursor.com/docs](https://cursor.com/docs)
- **核心定位**：AI-native 整合開發環境（IDE），將互動式編輯代理（In-Editor Agent / Composer）與非同步雲端代理整合於同一套開發工作流中，並相容跨工具標準。

#### 方案與計費概覽（[定價與帳戶文件](https://cursor.com/docs/account/pricing)）
Cursor 採「訂閱分級＋用量額度（Credit / Token Pool）」的混合計費模式：
- **Hobby（免費）**：$0 / 月，提供基礎自動補全與有限度的代理請求試用。
- **個人進階方案（Pro / Pro+ / Ultra）**：標準個人方案約自 $20 / 月起（另有入門級或中階方案如 Pro+ 約 $30–$60 / 月），重度平行代理用戶可升級至 Ultra（約 $160–$200 / 月）以換取更高的額度倍數與雲端任務配額；使用第三方高階前沿模型（如 Claude、GPT、Gemini 等）超出基礎配額時，則自預付額度或按量計費扣除。
- **Teams & Enterprise**：面向團隊與企業（Teams 約 $40 / 人 / 月起，依企業治理需求上探），提供集中帳單、團隊共用規則（Team Rules）、SSO 單一登入、用量上限管理與安全控管。

#### 規則系統：`.cursor/rules/*.mdc` 取代舊版 `.cursorrules`（[Rules 官方文件](https://cursor.com/docs/context/rules)）
早期單一檔案的 `.cursorrules` 容易膨脹且難以針對不同模組切分。現行 Cursor 改以 `.cursor/rules/` 資料夾內的 **`.mdc`（Markdown Cursor）** 檔案作為專案規則核心，透過 YAML Frontmatter 精準控制載入時機：

```markdown
---
description: "React 元件嚴格型別與無障礙規範"
globs: "src/components/**/*.tsx"
alwaysApply: false
---
- 所有元件 props 必須定義明確 TypeScript interface，禁止使用 `any`。
- 互動元素須補齊 ARIA 屬性並提供鍵盤導覽支援。
```

- **`globs`**：依檔案路徑樣式動態載入規則，只有編輯匹配檔案時才注入上下文，大幅節省 Token。
- **`alwaysApply`**：設為 `true` 時於每次對話強制載入，等同全域專案守則。
- **`description`**：供代理判斷規則相關性，於需要時自動掛載（Agent-requested）。
- **跨工具相容**：Cursor 原生支援讀取專案根目錄或子目錄的 `AGENTS.md` 作為純 Markdown 專案規則，亦支援 `SKILL.md` 技能生態。

#### Background Agents → Cloud Agents（[Cloud Agents 官方文件](https://cursor.com/docs/cloud-agent)）
Cursor 早期推出的 **Background Agents** 現已演進並正式整合為 **Cloud Agents**：
- **獨立雲端隔離環境**：每個任務在獨立的雲端虛擬機（VM）中複製倉庫、執行終端機指令與測試，不佔用本機編輯器操作，可同時平行推進多個 Bug 修復或功能開發分支。
- **完整交付閉環**：完成多檔案修改與測試後自動產生 Diff 或開啟 Pull Request，開發者可透過桌機 UI 或行動裝置審閱。
- **安全與自架選項**：官方提供獨立的[網路安全設定指南](https://cursor.com/docs/cloud-agent/security)與[自架選項文件](https://cursor.com/docs/cloud-agent/self-hosted)，並搭配額度上限（Spend Limits）避免背景任務失控耗費。

---

### 2. GitHub Copilot / Agent HQ

- **官方入口**：[github.com/features/copilot](https://github.com/features/copilot) ｜ **官方文件**：[docs.github.com/en/copilot](https://docs.github.com/en/copilot)
- **核心定位**：將 AI 開發代理直接深植於程式碼託管平台、Issue 追蹤系統與 CI/CD 管線中，讓開發團隊從「寫腳本」走向「意圖導向的多代理協作」。

#### Agent HQ：跨介面多代理控制中心（[GitHub Blog](https://github.blog/)）
- **多代理統一調度**：Agent HQ 橫跨 GitHub.com、VS Code、行動裝置與 CLI，讓團隊能在單一管理、計費與企業治理框架下，調度多種 AI 模型與編碼代理（涵蓋 GitHub Copilot、Anthropic Claude、OpenAI Codex 等）。
- **Issue 指派與非同步協作**：開發者可直接將 GitHub Issue 指派給編碼代理（Copilot Coding Agent 或其他接入代理），由代理在背景讀懂專案脈絡、撰寫程式碼與測試、提交 Commit 並發起 Draft Pull Request，交由人類工程師 Review。

#### Actions 雲端沙盒與安全護欄
- **短暫隔離容器（Ephemeral Sandbox）**：Copilot Coding Agent 與自動化代理皆執行於受防火牆保護的 GitHub Actions 隔離容器內，預設僅授予最小權限 Token。
- **Human-in-the-Loop 強制把關**：代理**無法自行核准或合併（Merge）PR**，所有程式碼變更都必須經過既有 CI 測試、安全掃描與人類審核簽核才能併入主線。

#### 專案規則檔：`.github/copilot-instructions.md` 與 `AGENTS.md`（[自訂指令官方文件](https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot)）
GitHub 支援多層級指令設定，確保本機 Copilot 與雲端 Coding Agent 行為一致：
- **倉庫全域指令**：置於 `.github/copilot-instructions.md`，定義技術棧、編碼規範與測試指令。
- **路徑專屬指令**：置於 `.github/instructions/*.instructions.md`，針對特定目錄或語言套用規則。
- **組織層級指令**：於 GitHub Organization 設定全域預設守則。
- **原生相容 `AGENTS.md`**：Copilot Coding Agent 支援讀取根目錄與子目錄的 `AGENTS.md`，便於跨工具團隊維護單一規範。社群範例庫可參考官方維護的 [github/awesome-copilot](https://github.com/github/awesome-copilot)。

#### GitHub Agentic Workflows（[官方指南](https://github.github.com/gh-aw) · [`github/gh-aw`](https://github.com/github/gh-aw) · [GitHub Next](https://githubnext.com/projects/agentic-workflows)）
傳統 GitHub Actions YAML 僅適合確定性流程；**GitHub Agentic Workflows** 透過 `gh aw` CLI，讓開發者直接用 **YAML Frontmatter＋自然語言 Markdown** 撰寫自動化工作流，並交由推理代理在 GitHub Actions 中執行：
- **典型場景**：自動 Issue 分類與標記（Triage）、CI 失敗根因調查、相依套件稽核、定期專案摘要報告與文件同步。
- **聲明式安全輸出（`safe-outputs`）**：代理不能任意執行破壞性操作或未授權推送，所有外部寫入動作（如新增標籤、留言、開立 Draft PR）都須在 Frontmatter 中明確宣告允許範圍，並經過系統層驗證後才放行。

---

## 三、全天候個人代理（24/7 Personal Agents）路線對照

當「資料夾即大腦、Markdown 即記憶與技能」的設計走出程式開發領域，2026 年的 24/7 個人代理明顯分化為三條路線：**本機開源自架（OpenClaw）**、**輕量伺服器自我進化（Hermes Agent）**，以及**科技大廠雲端託管＋硬體生態（Meta Muse）**。

### 三大路線核心比較表

| 比較維度 | OpenClaw | Hermes Agent（Nous Research） | Meta Muse |
| :--- | :--- | :--- | :--- |
| **定位與開源屬性** | 開源、本機優先（Local-first）個人代理框架 | 開源、伺服器常駐型自我改進代理框架 | Meta 全託管消費級個人代理（由 Muse Spark 驅動） |
| **官方入口** | [openclaw.ai](https://openclaw.ai) / [GitHub](https://github.com/openclaw/openclaw) | [hermes-agent.nousresearch.com](https://hermes-agent.nousresearch.com/) / [GitHub](https://github.com/NousResearch/hermes-agent) | [muse.ai](https://muse.ai) / [Meta 新聞室](https://about.fb.com/) |
| **典型部署環境** | 本機常開主機（以 **Mac mini** 最熱門）或本機 Docker | 輕量 **$5 Linux VPS**、本機、Docker / SSH / Modal / Daytona | 雲端 **Muse Secure VM**（每位用戶一台隔離 Linux VM） |
| **記憶與人格架構** | `~/.openclaw/workspace/`：`SOUL.md`、`USER.md`、`MEMORY.md`、每日日誌 `memory/YYYY-MM-DD.md`、`HEARTBEAT.md` | `MEMORY.md`（有容量上限約 ~2,200 字元、自動濃縮）＋ `USER.md`＋閉環自寫 `skills/` | 雲端封裝管理，一般用戶無需手動維護檔案系統 |
| **互動與硬體入口** | WhatsApp、Telegram、Discord、Slack 等通訊軟體閘道 | Telegram、Discord、Slack、WhatsApp、CLI、Hermes Desktop | iOS/Android/Mac App、Web、WhatsApp、IG、Messenger、**Ray-Ban Meta 智慧眼鏡** |
| **安全隔離策略** | 預設直接存取本機權限，需用戶自行做容器隔離、白名單與審批加固 | 支援多種沙盒執行後端（Docker / Modal / Daytona 等）與權限配置 | 內建 **Muse Secure VM** 硬隔離＋**Sentinel** 安全層攔截敏感動作並強制人工確認 |
| **成本與門檻** | 軟體免費，需自備硬體與 LLM API 費用；技術門檻中高 | 軟體免費，僅需約 $5/月 VPS 與自選模型 API；技術門檻中 | Freemium：Free（$0）、Power（$20/月）、Maximum（$100/月）；技術門檻極低 |
| **最適合族群** | 重視資料主權、高度客製化與本機檔案整合的進階玩家 | 希望低成本 24/7 雲端長駐、重視自動累積技能的開發者 | 追求零維運、日常跨 App 與穿戴裝置隨呼隨用的大眾用戶 |

---

### 1. OpenClaw：本機優先、純文字人格與 Mac mini 自架潮

- **官方資源**：[官網](https://openclaw.ai) · [官方文件](https://docs.openclaw.ai) · [GitHub (`openclaw/openclaw`)](https://github.com/openclaw/openclaw)
- **純文字工作區設計（`~/.openclaw/workspace/`）**：
  OpenClaw 拒絕黑箱向量資料庫，主張將代理的完整人格與記憶以人類可讀、可版本控管的 Markdown 檔案保存，並在對話或背景排程時動態注入系統提示詞：
  - **`SOUL.md`**：定義代理的性格、語氣、價值觀與互動邊界（每輪載入），避免制式客服腔調。
  - **`USER.md`**：記錄使用者的身分、時區、偏好稱呼、溝通習慣與進行中專案。
  - **`MEMORY.md`**：精選長期記憶（重要決策、長期偏好），並搭配 `memory/YYYY-MM-DD.md` 每日滾動日誌記錄短期觀察。
  - **輔助檔案**：另可配置 `IDENTITY.md`、`AGENTS.md`、`TOOLS.md` 與負責週期性主動巡檢（如查信、看行事曆）的 `HEARTBEAT.md`。
- **通訊軟體入口與 Mac mini 自架熱潮**：
  透過將 OpenClaw 橋接至 **WhatsApp、Telegram、Discord** 等日常通訊軟體，許多玩家將其部署在低功耗、安靜且具備 Apple Silicon 效能的 **Mac mini** 上當作 24 小時待命的私人中樞。
- **資安取捨與必做加固清單**：
  本機自架帶來極高自由度，但「爆炸半徑（Blast Radius）」也涵蓋整台電腦的個人檔案、瀏覽器登入狀態與明文 API 金鑰（`~/.openclaw/`）。實務上最致命的威脅包括：
  1. **直接與間接 Prompt Injection**：外部陌生人私訊、群組訊息，或代理瀏覽網頁／讀取 PDF 時夾帶隱藏惡意指令，誘使代理呼叫終端機執行惡意腳本或外洩金鑰。
  2. **第三方 Skill 供應鏈風險**：未經審查即安裝社群技能包可能引入惡意程式碼。
  3. **Gateway 暴露風險**：若將閘道誤綁定於 `0.0.0.0` 並暴露於公網，恐導致未授權遠端執行（RCE）。
  - **實務加固建議**：強制私訊配對白名單（`dmPolicy: pairing`）與群組 `@mention` 觸發；開啟終端機指令人工審批（`exec.ask`）；改以 **Docker 容器**或獨立低權限 macOS 帳號隔離執行；Gateway 僅綁定本機 `127.0.0.1`，遠端連線一律改走 **Tailscale** 等加密內網。

---

### 2. Hermes Agent（Nous Research）：閉環自我學習與輕量 VPS 部署

- **官方資源**：[官方文件](https://hermes-agent.nousresearch.com/) · [GitHub (`NousResearch/hermes-agent`)](https://github.com/NousResearch/hermes-agent)
- **核心特色：閉環學習（Closed Learning Loop）**：
  Hermes Agent 由 Nous Research 開源，與一般被動執行指令的助理不同，它內建**從經驗中學習的閉環機制**：
  - **自動沉澱 `skills/`**：每當代理成功解決一項複雜的多步驟任務，會主動將步驟與經驗提煉為模組化技能檔（相容 `agentskills.io` 開放標準），往後遇到同類任務即可按需載入並持續優化，避免重複踩坑。
  - **有上限的精煉記憶（`MEMORY.md` & `USER.md`）**：為避免長期記憶無限膨脹破壞 Prompt Caching 效益，`MEMORY.md` 設有字元上限（約 ~2,200 字元），填滿時會自動濃縮整併；官方亦提供如 `hermes-memory-wiki` 外掛供使用者稽核與檢索歷史記憶。
- **輕量 VPS 部署與多元沙盒後端**：
  Hermes 天生為伺服器常駐設計，只需一台約 **$5 / 月的 Linux VPS** 即可 24/7 運作（亦提供一鍵安裝腳本與 Hermes Desktop 桌機版），並可透過 `hermes gateway` 串接 Telegram、Discord、Slack、WhatsApp，以及 MCP 工具伺服器。執行層支援 **Local、Docker、SSH、Modal、Daytona** 等多種後端，方便依安全等級切分沙盒環境，同時支援超過 20 種模型供應商（OpenRouter、Anthropic、OpenAI、Google、DeepSeek 與本機端點）。

---

### 3. Meta Muse：雲端 Secure VM、Sentinel 護欄與穿戴裝置生態

- **官方資源**：[muse.ai](https://muse.ai) · [Meta 官方新聞室](https://about.fb.com/) · [Meta 公司資訊](https://about.meta.com/)
- **架構設計：Muse Secure VM＋Sentinel 雙層防護**：
  Meta 選擇完全相反的「大廠全託管、零維運」路線，由旗下 *Muse Spark* 模型家族驅動：
  - **Muse Secure VM**：每位用戶皆配有一台獨立、持久化、與他人完全隔離的雲端 Linux 虛擬機，內建專屬瀏覽器與檔案系統。即使關閉 App，代理仍可在雲端持續完成資料蒐集、填表、行程安排與購物等長任務。
  - **Sentinel 安全攔截層**：獨立於代理之外的監控與代理過濾層，負責審查所有對外網路請求與高風險操作；一旦涉及**付款結帳、匯款、寄送郵件或分享個人隱私資料**，Sentinel 會強制攔截並跳出人工確認閘門，經用戶核准才放行。
- **跨平台通訊與智慧眼鏡整合**：
  除獨立 iOS / Android / Mac App 與網頁端外，Muse 深度嵌入 **WhatsApp、Instagram、Messenger**，並與 **Ray-Ban Meta 智慧眼鏡**（包含新一代顯示與相機機型）串聯，讓眼鏡成為代理的「眼睛與耳朵」，實現免手持語音（"Hey Meta"）與即時第一人稱視覺情境助理。
- **Freemium 分級定價**：
  採「功能一致、按每週運算額度分級」策略：
  - **Free（$0 / 月）**：開放核心代理能力與 Secure VM，附帶基礎每週 Token 配額。
  - **Power（$20 / 月）**：面向日常高頻使用，提供較高每週配額（約 **5 億 Muse tokens / 週**，以及每日通話任務等進階額度）。
  - **Maximum（$100 / 月）**：面向重度背景自動化與連續多步驟工作流，提供最高每週配額（約 **30 億 Muse tokens / 週**）。

---

## 四、跨平台開放標準總結與防規則漂移實務

過去每換一套 AI 工具就得重寫一次提示詞與設定檔，導致團隊協作時出現嚴重的「**規則漂移（Rule Drift）**」——A 工程師改了 `.cursorrules`，B 工程師的 Copilot 或 Claude Code 卻完全沒同步。截至 2026 年底，業界已正式收斂出兩大互補的跨平台開放標準：

### 1. `AGENTS.md`：專案規範的單一真相源（SSOT）

- **官方網站**：[agents.md](https://agents.md/)
- **定位**：給 AI 看的 `README.md`，負責描述專案目錄結構、建置／測試指令、程式碼風格與不可逾越的紅線。
- **核心機制**：純 Markdown、零專屬語法鎖定；支援**根目錄全域規範＋子目錄就近覆蓋**，越靠近當前編輯檔案的 `AGENTS.md` 優先權越高。
- **跨工具覆蓋**：OpenAI Codex、Cursor、GitHub Copilot、Claude Code、Google Antigravity、Gemini CLI、OpenClaw 等主流工具皆已原生支援或相容讀取。

### 2. `SKILL.md`（`agentskills.io`）：漸進式揭露的模組化技能包

- **官方網站**：[agentskills.io](https://agentskills.io/)
- **定位**：將重複性、多步驟的專業 SOP（如發版檢核、UX 審查、資料轉換、固定簡報產出）封裝為獨立資料夾（核心為 `SKILL.md`，可選附 `scripts/`、`references/`、`assets/`）。
- **三層漸進式揭露（Progressive Disclosure）機制**：
  為避免把所有 SOP 塞進系統提示詞導致 Token 暴增與注意力稀釋，所有相容代理統一遵循三階段按需載入：
  1. **Level 1 — 探索（Discovery）**：啟動時僅載入每個技能 `SKILL.md` YAML Frontmatter 中的 `name` 與 `description`（每個技能僅耗約 **~100 tokens**），讓代理能比對當前任務是否命中。
  2. **Level 2 — 啟用（Activation）**：確認任務匹配後，才讀取 `SKILL.md` 完整正文（官方建議控制在 **500 行 / ~5,000 tokens 以內**）。
  3. **Level 3 — 執行（Execution）**：僅在正文步驟明確指向時，才按需讀取 `references/` 參考文件或執行 `scripts/` 內附腳本與範本。

### 3. 多工具防規則漂移（Rule Drift）的 5 項實務建議

在實務團隊中，成員往往同時使用 Cursor、GitHub Copilot、Claude Code、Codex 或 Antigravity。建議採用以下架構治理專案規則：

1. **確立 `AGENTS.md` 為唯一 SSOT，其他設定檔採「薄包裝」**：
   所有共通規範（指令、架構邊界、Commit 規則）一律只寫在根目錄或子目錄的 `AGENTS.md`。工具專屬檔（如 `CLAUDE.md`、`.github/copilot-instructions.md`）僅放該工具特有的行為微調，並在首段明確指示代理優先遵循 `AGENTS.md`，絕不在多個檔案複製貼上同一段規則。
2. **用目錄作用域取代巨型單檔**：
   若規則僅適用於前端元件或特定微服務，優先使用子目錄 `AGENTS.md`、Cursor 的 `.cursor/rules/*.mdc`（搭配 `globs`）或 GitHub 的 `.github/instructions/*.instructions.md`，避免無關規則汙染上下文。
3. **把「程序性 SOP」從規則檔抽離為 `SKILL.md`**：
   `AGENTS.md` 保持精簡（建議 200 行內），只放「每次都要遵守的原則」；超過 5 步驟的特定任務流程（如寫 Release Notes、做資料庫遷移檢查）一律封裝成遵循 `agentskills.io` 規格的 `SKILL.md`，靠漸進式揭露按需載入。
4. **紅線規則交給確定性護欄，不靠純文字祈禱**：
   格式排版、型別檢查、敏感檔案保護、禁止直接推送 `main` 等硬性規定，應落實為 **Linter、Git Hooks、CI 檢查、Agent Hooks 或 GitHub `safe-outputs`**；Markdown 規則僅用來說明「為什麼與怎麼修」，確保零幻覺執行。
5. **將規則與技能納入 Code Review 與 CI 稽核**：
   把 `AGENTS.md`、`.cursor/rules/`、`.github/instructions/` 與 `skills/` 視為正式程式碼資產，隨 PR 一起審查與更新；當 CI 或審查發現代理反覆犯錯時，直接修訂對應的規則或技能，形成團隊級的持續改進閉環。


---

## 參考資料（官方來源）

- **[官方文件]** Cursor — [cursor.com/docs](https://cursor.com/docs) ｜ [Rules 文件](https://cursor.com/docs/context/rules) ｜ [Cloud Agents](https://cursor.com/docs/cloud-agent)
- **[官方部落格 / 影片]** GitHub Agent HQ — [Welcome home, agents](https://blog.github.com/news-insights/company-news/welcome-home-agents/) ｜ [Introducing Agent HQ mission control（YouTube）](https://www.youtube.com/watch?v=KniyIrpTDE8)
- **[官方文件 / 開源]** GitHub Agentic Workflows — [About GitHub Agentic Workflows](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-github-agentic-workflows) ｜ [github.com/github/gh-aw](https://github.com/github/gh-aw)
- **[官方文件 / 開源]** OpenClaw — [openclaw.ai](https://openclaw.ai) ｜ [docs.openclaw.ai](https://docs.openclaw.ai) ｜ [github.com/openclaw/openclaw](https://github.com/openclaw/openclaw)
- **[官方文件 / 開源]** Hermes Agent（Nous Research）— [hermes-agent.nousresearch.com](https://hermes-agent.nousresearch.com/) ｜ [github.com/NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)
- **[官方網站 / 新聞室]** Meta Muse — [muse.ai](https://muse.ai) ｜ [Meta Newsroom](https://about.fb.com/)
- **[開放標準]** `AGENTS.md` — [agents.md](https://agents.md/) ｜ `SKILL.md` — [agentskills.io](https://agentskills.io/)
