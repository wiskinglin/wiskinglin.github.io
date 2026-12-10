# GitHub Agent HQ：在託管平台裡統一指揮多方代理

當團隊裡有人用 Claude Code、有人用 OpenAI Codex、還有人習慣 Copilot 或 Google 的代理時，工具碎片化很快就會成為管理難題。GitHub 在 Universe 大會推出的 Agent HQ，目標就是把程式碼託管平台變成所有代理的統一指揮中心，讓團隊不必在五六個視窗之間來回切換。

透過橫跨網頁版、VS Code、行動端與 CLI 的 Mission Control 介面，開發者可以在同一個工作流裡調度來自不同廠商的編碼代理，平行指派任務並追蹤背景進度。日常開發中最直接的用法，是把一張 GitHub Issue 直接指派給 Copilot Coding Agent 或其他接入的代理：它會自行建立分支、理解專案脈絡、修改程式碼並跑完測試，最後開出一張草稿 Pull Request 等候審查。

在企業最在意的資安邊界上，GitHub 把護欄直接做進基礎設施裡。所有背景代理都在具備防火牆隔離的短暫容器（Ephemeral Sandbox）中運行，預設只拿到最小權限的唯讀 Token，嚴格遵守分支保護規則，而且絕不允許代理自行核准或合併程式碼——最後一關永遠留在人類手中。

這股代理化思維也延伸到了自動化腳本。過去 GitHub Actions 仰賴僵硬的 `if-then` YAML 規則，現在透過 GitHub Agentic Workflows，團隊可以直接用自然語言 Markdown 撰寫工作流，讓代理接手 Issue 自動分類、調查 CI 失敗根因、同步過期文件或產出定期摘要。為了防止自然語言工作流失控，所有允許的外部寫入動作都必須在檔頭的 YAML 設定中預先宣告（Safe Outputs），並經過系統層驗證與威脅偵測後才會放行。

## 延伸閱讀

- [GitHub Blog — Welcome home, agents (Introducing Agent HQ)](https://blog.github.com/news-insights/company-news/welcome-home-agents/)
- [GitHub — Introducing Agent HQ mission control 影片](https://www.youtube.com/watch?v=KniyIrpTDE8)
- [GitHub Docs — About GitHub Agentic Workflows](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-github-agentic-workflows)
