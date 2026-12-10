# 四大廠官方 AI / Agent 線上課程與認證盤點：他們到底在考什麼技能？

> **最後更新**：2026-12-10
> **涵蓋廠商**：Google（Cloud Skills Boost / Grow with Google）、Anthropic（Claude Academy / 正式認證）、OpenAI（OpenAI Academy）、GitHub（Microsoft Learn / GH-300）
> **研究目的**：從各家官方設計的課程大綱與認證考綱，反推 2026 年業界認定「用好 Agentic AI」真正需要具備的**標準技能清單**。

---

## 一、四大廠官方課程與認證總覽

| 廠商 | 免費官方學習平台 | 正式監考認證（Proctored Exam） | 代表性 Agent / 實戰課程 | 考試費用參考 |
| :--- | :--- | :--- | :--- | :--- |
| **Google** | [Google Cloud Skills Boost](https://www.cloudskillsboost.google/) / [Grow with Google](https://grow.google/)（Coursera） | • **Generative AI Leader**（商務／PM）<br>• **Professional ML Engineer**（工程師） | Google AI Professional Certificate、Vertex AI & Agent Platform 實作路徑、MLOps 管線實驗室 | Generative AI Leader：$99 USD<br>Professional ML Engineer：$200 USD |
| **Anthropic (Claude)** | [Anthropic Academy](https://academy.claude.com/)（Skilljar，`anthropic.com/learn`） | Pearson VUE 五級認證：<br>• **CCAO-F**（商務應用）<br>• **CCDV-F / P**（API 開發）<br>• **CCAR-F / P**（**Agent 架構師**） | AI Fluency（4D 框架）、Claude Cowork、**Claude Code 101 & In Action**、**Introduction to MCP**、**Agent Skills & Subagents** | CCAO-F：$99<br>CCDV-F / CCAR-F：$125<br>CCDV-P / CCAR-P：$175 |
| **OpenAI** | [OpenAI Academy](https://academy.openai.com/)（登入 ChatGPT 帳號即免費） | 目前公開免費版僅發放 **Academy Badge / 結業證書**（測驗 ≥ 80%）；正式認證多屬企業／教育試點 | **Agents and Workflows**、**Codex / SDLC**、Scope AI Solutions、**Evaluate AI Applications** | 課程與測驗免費（非正式監考執照） |
| **GitHub** | [Microsoft Learn](https://learn.microsoft.com/)（`GH-300T00-A`） / [GitHub Skills](https://skills.github.com/) | Pearson VUE 正式認證：<br>• **GH-300（GitHub Copilot Certification）** | GH-300 官方自學指南、Copilot Agent Mode / 多檔編輯 / CLI / MCP 整合實戰 | 約 $99 USD（依地區與考試券而異） |

---

## 二、各家課程與認證深度拆解

### 1. Google（商務決策 × 雲端工程雙軌）
- **Generative AI Leader（非程式／PM／決策者）**：
  - 核心考點：基礎模型原理、**RAG 與 Grounding（讓回答有憑有據）**、Google Cloud GenAI 生態（Vertex AI、Gemini Enterprise、Agent Platform）、輸出品質改善與風險控管、商業場景 ROI 與 Responsible AI。
- **Professional Machine Learning Engineer（實戰工程師）**：
  - 核心考點：低碼＋客製 AI 系統架構、資料管線與規模化、**MLOps 自動化編排**、模型部署監控調校，以及將負責任 AI 與資料治理內建到架構中。
- **Google AI Professional Certificate（一般職場）**：
  - 核心考點：Gemini ＋ Workspace ＋ AI Studio 日常整合、**Context Engineering**、資料分析與微工作流（Micro-workflows）自動化。

### 2. Anthropic / Claude（最完整把 Agent 工程標準化進考綱）
- **免費 Academy 課程（Skilljar，完成發數位徽章）**：
  - **AI Fluency 4D 框架**：**Delegation（委派判斷）、Description（清楚描述）、Discernment（辨別真偽品質）、Diligence（盡職查核）**。
  - **開發者實戰三件套**：**Claude Code**（CLI 除錯迴圈、`CLAUDE.md` 記憶、Hooks、Git/CI）、**MCP（Model Context Protocol）**（打造與串接外部工具伺服器）、**Agent Skills & Subagents**（寫可重用 Markdown 技能與多代理分工）。
- **Pearson VUE 正式認證（面向 Claude Partner Network 與專業人員）**：
  - **CCAO-F**（Associate）：治理與日常工作流。
  - **CCDV-F / P**（Developer）：API 開發、Prompt Caching、Tool Use、進階版專考**生產可靠度、評估（Evals）與成本控管**。
  - **CCAR-F / P**（Architect）：專為 **Agentic 系統架構師**設計，直接考 **MCP、Claude Code 與企業級 Agent 生命週期部署**。

### 3. OpenAI（從個人提示詞過渡到多步驟 Agent 與評估管線）
- **Apply AI at Work（一般與進階工作流）**：
  - 從 *AI Foundations* → *Applied AI Foundations*（可重複多步驟工作流）→ **Agents and Workflows**（如何指揮代理、設定上下文與權限邊界、安插 **Human-in-the-Loop 檢查點**與審查產出）。
- **Build with AI（開發者）**：
  - **Codex / SDLC**：把代理整合進軟體開發生命週期（檔案操作、指令執行、自動化流程）。
  - **Scope AI Solutions & Evaluate AI Applications**：強調「先界定問題與架構，再建立自動化評估（Evals）管線」，而非盲目上線。

### 4. GitHub（最貼近日常寫扣與企業合規的 GH-300 考綱）
- **GH-300 六大官方考區配重**：
  1. **Copilot 核心功能（25–30%）**：Inline 補全、Copilot Chat、多檔編輯、**Agent Mode** 與 CLI 工作流。
  2. **負責任 AI（15–20%）**：幻覺、偏見、限制認知與治理。
  3. **資料流與架構（10–15%）**：理解上下文如何被擷取、不同授權（Individual / Business / Enterprise）下的資料處理邊界。
  4. **Prompt 與 Context Crafting（10–15%）**：善用 **Custom Instructions**、範圍運算子（`@workspace`、`@vscode`）管理專案脈絡。
  5. **開發者生產力（10–15%）**：**TDD（測試驅動開發）**、單元測試生成（`/tests`）、除錯、Code Review 與文件。
  6. **隱私、內容排除與安全護欄（10–15%）**：組織政策、公開程式碼比對過濾（IP 保護）、敏感檔案排除設定。

---

## 三、跨四家深度分析：這些課程真正要求的是哪 5 大核心技能？

把四家的課綱與考綱攤開比對，可以發現一個極為一致的訊號：**「單純背 Prompt 模板」已經完全退居配角，四大廠全面收斂到以下五大 Agentic 核心能力**：

| 技能維度 | Google | Anthropic (Claude) | OpenAI | GitHub (GH-300) | 白話翻譯（你該練什麼） |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **1. 上下文工程（Context Engineering）** | RAG / Grounding / Context Engineering | `CLAUDE.md` / Prompt Caching | 上下文邊界管理 | Custom Instructions / `@workspace` | 懂得精準餵資料、寫活規則檔，而不是寫長篇廢話 |
| **2. 工具串接與技能封裝（MCP / Skills）** | Vertex AI Agent Platform | **MCP + Agent Skills + Subagents** | Agents & Workflows / Codex | Agent Mode / CLI / MCP | 把重複流程寫成 `SKILL.md`，讓代理能安全呼叫外部工具 |
| **3. 驗證、測試與評估（Evals / TDD）** | 模型評估與監控 | CCDV-P 生產級 Evals | **Evaluate AI Applications** / HITL | **TDD / `/tests` / Code Review** | 會寫測試與自動化評估標準，不靠感覺驗收 AI 產出 |
| **4. 安全護欄與資料治理（Guardrails）** | Responsible AI / 資料治理 | Hooks 決定性攔截 / 4D Diligence | 權限邊界與人工核准點 | 隱私設定 / 內容排除 / IP 保護 | 知道哪些資料不能上雲、哪些動作必須設硬性防呆與人工確認 |
| **5. 成本與生產維運（Ops & Cost）** | MLOps 管線自動化 | Token 成本控管 / 模型分級 | SDLC 整合與專案界定 | 企業授權與組織政策管理 | 懂得依任務難度切模型、控管額度，並把代理接進 CI/CD |

---

## 四、給個人學習者的實戰建議

1. **免費先刷完兩套最扎實的實戰課**：
   - 想練 **Agent 工作夾、Skills、MCP 與實戰開發**：直接從 **Anthropic Academy**（`Claude Code in Action` + `MCP` + `Agent Skills`）下手，免費且跟開源標準（`agentskills.io`）完全接軌。
   - 想補 **工作流設計與評估思維**：搭配 **OpenAI Academy** 的 `Agents and Workflows` 與 `Evaluate AI Applications`。
2. **如果要考一張對履歷有加分、門檻合理的認證**：
   - 工程師首選 **GitHub GH-300**（考綱最貼近日常 IDE 與企業合規）或 **Anthropic CCAR-F / CCDV-F**；
   - PM／商務與管理者首選 **Google Generative AI Leader**（$99、不考寫扣、系統化建立 AI 策略與治理語言）。


---

## 參考資料（官方來源）

- **[官方學習平台 / 認證]** Google Cloud — [Google Cloud Skills Boost](https://www.cloudskillsboost.google/) ｜ [Google Cloud Certifications](https://cloud.google.com/learn/certification) ｜ [Grow with Google](https://grow.google/)
- **[官方學習平台 / 認證]** Anthropic — [Anthropic Academy（Claude Academy）](https://academy.claude.com/) ｜ [Anthropic Learn](https://www.anthropic.com/learn)
- **[官方學習平台]** OpenAI — [OpenAI Academy](https://academy.openai.com/)
- **[官方認證 / 學習路徑]** GitHub × Microsoft Learn — [GitHub Certifications](https://resources.github.com/learn/certifications/) ｜ [Microsoft Learn GH-300 Study Guide](https://learn.microsoft.com/en-us/credentials/certifications/github-copilot/) ｜ [GitHub Skills](https://skills.github.com/)
