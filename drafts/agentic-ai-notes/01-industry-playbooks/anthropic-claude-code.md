# Anthropic（Claude Code 團隊）：從內部原型到終端代理架構

> **主要講者**：Boris Cherny（Claude Code 創始人與負責人，前 Meta Principal Engineer）、Cat Wu 等 Anthropic 核心團隊成員  
> **最後更新**：2026-12-10

---

## 一、Claude Code 的誕生與產品決策（依官方演講與訪談）

1. **從輕量內部實驗出發**
   - 最初只是給模型一個 Bash 工具，觀察它如何在本機環境中自主操作與解決問題。
2. **為什麼選擇終端機 CLI 而非先做獨立 IDE？**
   - CLI 提供最高彈性，能直接融入工程師既有終端機、Git 與工具鏈工作流，不強迫更換編輯器；透過 MCP 與斜線指令保有高度可客製化（Hackability）。
3. **內部高度採用（Dogfooding）**
   - 在 Anthropic 內部達到近乎全面採用，且不只工程師，連非技術團隊也逐步將其應用於日常工作流（後續並衍生出桌面代理 Claude Cowork）。

---

## 二、團隊公開分享的核心架構與實戰工作流

- **以 Agentic Search 取代傳統重型 RAG**：不依賴預先建置的複雜向量索引，而是讓代理透過終端機搜尋工具主動探索程式碼庫，搭配獨立子代理（Subagents）的隔離上下文視窗避免主對話被雜訊塞爆。
- **平行執行與規劃模式**：Boris Cherny 分享其日常大量使用多個終端機副本平行執行代理任務，並在複雜變更前先走 Plan Mode 對齊計畫。
- **專案記憶與決定性護欄並用**：透過 `CLAUDE.md` 保存精簡的專案慣例，並搭配 `.claude/rules/`、`SKILL.md`、Hooks（生命週期腳本防呆）與 Git / CI 整合確保品質。

---

## 參考資料（官方來源）

- **[影片｜Anthropic 官方]** Claude（YouTube）— [How we Claude Code](https://www.youtube.com/watch?v=IlqJqcl8ONE)
- **[影片｜Anthropic 官方]** Anthropic（YouTube）— [The future of agentic coding with Claude Code](https://www.youtube.com/watch?v=iF9iV4xponk)
- **[影片｜深度訪談]** The Pragmatic Engineer（YouTube）— [Building Claude Code with Boris Cherny](https://www.youtube.com/watch?v=julbw1JuAz0)
- **[影片｜高峰會演講]** Sequoia Capital AI Ascent（YouTube）— [Anthropic's Boris Cherny: Why Coding Is Solved, and What Comes Next](https://www.youtube.com/watch?v=SlGRN8jh2RI)
- **[官方文件]** Claude Code 技術文件 — [https://code.claude.com/docs](https://code.claude.com/docs)
