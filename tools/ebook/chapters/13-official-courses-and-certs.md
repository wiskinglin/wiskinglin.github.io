# 四大廠官方課程與認證：業界正在考哪五項基本功？

想知道代理式 AI 時代真正值錢的技能是什麼，最直接的方法不是看社群流傳的提示詞秘笈，而是攤開 Google、Anthropic、OpenAI 與 GitHub 四家原廠自己設計的課程大綱與正式認證考綱。把這四張考卷並排比對，會發現「背誦 Prompt 模板」已經完全退居配角。

| 廠商 | 免費學習平台 | 代表性正式認證 | 核心教學與考綱焦點 |
| :--- | :--- | :--- | :--- |
| Google | Cloud Skills Boost / Grow with Google | Generative AI Leader ($99)<br>Professional ML Engineer ($200) | RAG 與 Grounding、Context Engineering、商業場景 ROI、MLOps 與資料治理 |
| Anthropic | Anthropic Academy | Pearson VUE 五級認證<br>CCAO / CCDV / CCAR ($99–$175) | AI Fluency 4D 框架、Claude Code、MCP 工具串接、Agent Skills、生產級 Evals |
| OpenAI | OpenAI Academy | 免費線上結業徽章（無公開監考執照） | 多步驟 Agents & Workflows、Codex 整合 SDLC、問題界定與自動化評估管線 |
| GitHub | Microsoft Learn / GitHub Skills | GH-300 Copilot Certification (~$99) | Agent Mode、Custom Instructions、測試驅動開發（TDD）、隱私排除與 IP 保護 |

各家雖然切入點不同——Google 走商務決策與雲端工程雙軌、Anthropic 最完整把 MCP 與 Agent 架構寫進五級認證、OpenAI 強調多步驟工作流與評估、GitHub 緊扣日常寫程式與企業合規——但往深處拆解，四家原廠考的其實高度收斂成五項共通核心能力。

第一項是**上下文工程（Context Engineering）**。無論叫 Grounding、`CLAUDE.md` 還是 Custom Instructions，考驗的都是你能不能精準篩選並組織專案脈絡，讓模型在乾淨的資訊邊界裡做判斷，而不是把整座倉庫塞進去碰運氣。

第二項是**工具串接與技能封裝**。從 Anthropic 的 MCP 與 Agent Skills，到 OpenAI 的 Workflows 與 GitHub 的 Agent Mode，業界期待開發者能把重複流程模組化，並讓代理透過標準協定安全地存取外部系統。

第三項是**測試、驗證與評測（Evals & TDD）**。幾乎所有進階課程都把「建立自動化評估集」與「測試驅動開發」列為核心考點——因為沒有客觀驗收標準，就無從判斷模型升級或改動提示詞後究竟是變好還是退步。

第四項是**安全護欄與資料治理**。涵蓋 Anthropic 強調的盡職查核與 Hooks 決定性攔截、OpenAI 的人工核准檢查點（Human-in-the-Loop），以及 GitHub 嚴格考核的敏感檔案排除與智慧財產權過濾。

第五項是**成本控管與生產維運**。包含依任務難度切換大小模型、善用 Prompt Caching、掌握不同訂閱與企業授權邊界，以及把代理自然接進既有的軟體開發生命週期與 CI/CD 管線。

對想系統化補齊能力的個人學習者而言，最務實的起步完全免費：先刷完 Anthropic Academy 的 `Claude Code in Action`、`Introduction to MCP` 與 `Agent Skills` 課程建立實作底座，再搭配 OpenAI Academy 的 `Agents and Workflows` 與 `Evaluate AI Applications` 補足評估思維。若希望多一張對履歷有實質加分的監考證照，工程師可優先鎖定最貼近日常開發的 GitHub GH-300 或 Anthropic 的開發／架構認證；產品經理與管理者則相當適合從不考寫程式、專注策略與治理的 Google Generative AI Leader 入手。

## 延伸閱讀

- [Google Cloud 認證總覽](https://cloud.google.com/learn/certification)
- [Anthropic Academy 免費課程](https://academy.claude.com/)
- [OpenAI Academy](https://academy.openai.com/)
- [Microsoft Learn — GH-300 官方自學指南](https://learn.microsoft.com/en-us/credentials/certifications/github-copilot/)
