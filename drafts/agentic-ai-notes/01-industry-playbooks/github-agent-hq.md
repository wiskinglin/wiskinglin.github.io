# GitHub（Agent HQ 與 Agentic Workflows）：多代理任務指揮中心

> **資料來源**：GitHub 官方公告、GitHub Universe 官方影片與 GitHub 官方技術文件  
> **最後更新**：2026-12-10

---

## 一、Agent HQ 與 Mission Control

- **多代理統一入口**：GitHub 在 GitHub Universe 推出 **Agent HQ**，讓開發者在同一套 GitHub 工作流內調度不同廠商的程式代理（涵蓋 OpenAI、Anthropic、Google、xAI、Cognition 等），解決 AI 工具碎片化問題。
- **Mission Control**：跨 GitHub 網頁版、VS Code、GitHub Mobile 與 CLI 的統一指揮介面，可平行指派任務並即時追蹤多個背景代理的執行進度。

---

## 二、Copilot Coding Agent 與安全護欄

- **非同步委派流程**：直接透過 GitHub Issue 或 VS Code 指派修 Bug、重構、補測試或更新文件，代理會自行建立分支、寫扣、跑測試並開出 Draft PR。
- **內建安全邊界**：代理執行於具備防火牆隔離的容器（預設唯讀 Token），嚴格遵守分支保護規則，且**無法自行核准或自動合併 PR**，必須經過人類審查。

---

## 三、GitHub Agentic Workflows

- **Markdown 驅動自動化**：跳脫傳統僵硬的 `if-then` YAML 腳本，改用自然語言 Markdown 撰寫工作流，讓代理負責分類 Issue、調查 CI 失敗、同步文件或產出狀態報告。
- **分層權限控制**：以 YAML frontmatter 明確界定觸發條件、權限與安全輸出（Safe Outputs），並搭配威脅偵測機制。

---

## 參考資料（官方來源）

- **[影片｜GitHub 官方]** GitHub（YouTube）— [Introducing Agent HQ mission control](https://www.youtube.com/watch?v=KniyIrpTDE8)
- **[官方部落格]** GitHub Blog — [Welcome home, agents（Introducing Agent HQ）](https://blog.github.com/news-insights/company-news/welcome-home-agents/)
- **[官方文件]** GitHub Docs — [About GitHub Agentic Workflows](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-github-agentic-workflows)
