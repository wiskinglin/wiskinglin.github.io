# GitHub（Agent HQ 與 Agentic Workflows）：Issue 到 PR 的多代理指揮中心

> **分享脈絡**：GitHub 官方工程實戰與 Agent HQ 平台架構
> **最後更新**：2026-12-10
> **狀態**：🟡 已有骨架，待補充 GitHub Universe / AI Summit 工程分享案例

---

## 一、核心運作模式

- **以 Issue 為派工介面**：在既有的 GitHub Issue 直接指派給 Copilot Coding Agent、Claude Code 或第三方代理，不需自建雲端沙盒基礎設施。
- **GitHub Actions 雲端沙盒驗證**：代理在隔離的 Actions 環境裡寫扣、跑測試與安全掃描，通過後直接開出 Draft PR 交由人類審查。
- **Markdown 排程自動化（Agentic Workflows）**：用自然語言 Markdown 撰寫工作流，定期自動處理 CI 修復、Issue 分類、相依套件更新與文件檢查。

---

## 二、個人與小團隊可借鏡的做法

- 專案原本就託管在 GitHub（如靜態網站、開源工具）時，直接透過 Issue → Actions → PR 流程即可體驗低門檻的非同步代理開發。
