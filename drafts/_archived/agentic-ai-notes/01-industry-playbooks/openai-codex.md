# OpenAI（Codex）：雲端沙盒與非同步程式工程代理

> **資料來源**：OpenAI 官方發布公告與 Codex 開發者技術文件  
> **最後更新**：2026-12-10

---

## 一、官方定義的核心架構與運作模式

- **隔離雲端沙盒執行**：Codex 在預先載入專案程式碼庫的隔離雲端容器中獨立運作，不限於編輯器內的即時補全，而是主打**非同步任務委派（Async Delegation）**。
- **端到端執行與測試迴圈**：指派重構、修 Bug、補測試或實作功能後，Codex 會在背景獨立讀寫檔案、執行測試與反覆除錯，最後交出可審查的變更結果與執行紀錄。
- **GitHub PR 審查與自動化整合**：支援在 Pull Request 中以 `@codex review` 或 `@codex security review` 觸發審查，會對照 diff 與專案的 `AGENTS.md` 規範標出 P0/P1 問題；亦可透過 GitHub Actions 與 Codex CLI / IDE / iOS App 串接跨端點工作流。

---

## 參考資料（官方來源）

- **[官方公告]** OpenAI — [Introducing Codex](https://openai.com/index/introducing-codex/)
- **[官方產品頁]** OpenAI — [Codex 產品總覽](https://openai.com/codex/)
- **[官方文件]** OpenAI Developers — [Codex 完整技術文件](https://developers.openai.com/codex)
- **[官方文件]** OpenAI Developers — [Codex Cloud 雲端沙盒指南](https://developers.openai.com/codex/cloud)
- **[官方開源]** OpenAI — [Codex CLI GitHub 儲存庫](https://github.com/openai/codex)
