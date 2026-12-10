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

## 三、PM 與產品迭代脈絡：Cat Wu 揭露的超高速產品開發法

在 Lenny's Podcast 與《AI & I》等深度訪談中，Claude Code 與 Cowork 的產品負責人 **Cat Wu** 補上了工程架構之外的「產品規劃與迭代視角」：

1. **六個月路線圖退場，改用 Research Previews 高速驗證**
   - 傳統軟體業習慣寫長篇 PRD、排半年路線圖；Anthropic 內部將產品發布週期壓縮到以週、天甚至小時計算。
   - 關鍵機制是善用 **Research Previews（研究預覽版）**：主動降低對外與內部的「完美包袱」，把原型快速推到真實使用者手中，直接碰撞模型能力的真實邊界。
2. **AI 時代 PM 的稀缺能力：Product Taste 與 Evals**
   - 當程式碼與功能實作變得極度便宜，冗長規格書的價值大幅下降；真正昂貴且稀缺的是 **產品品味（Product Taste）**——判斷「該做什麼、不該做什麼」，以及精準拿捏模型當下能做到哪裡。
   - **建構評測迴圈（Evals）與模型自我檢視**：比起盲信 95% 成功率的自動化（最後 5% 仍需人類收拾），更關鍵的是設計嚴謹的評估集，並讓模型學會檢視自身錯誤。
3. **為「下一代模型」預留空間（Build for Future Models）**
   - 刻意在今天先做出「現行模型還不夠完美，但已經能跑通雛形」的功能與互動介面；一旦下一代模型補齊能力缺口，產品體驗就會瞬間躍升，而不必等模型推出後才重新設計。
4. **PM 與 Tech Lead 的「80/20 協作」與 "Just Do Things" 文化**
   - Cat Wu 形容她與 Boris Cherny 的搭檔是「80% 思路重疊、20% 明確分工」：由技術負責人拉出 3～6 個月後的激進願景，PM 則負責搭出今天就能落地的高速路徑並對齊跨部門資源，核心文化就是減少過度對齊與官僚流程，先做出來再快速修正。

---

## 參考資料（官方來源）

- **[影片｜Anthropic 官方]** Claude（YouTube）— [How we Claude Code](https://www.youtube.com/watch?v=IlqJqcl8ONE)
- **[影片｜Anthropic 官方]** Anthropic（YouTube）— [The future of agentic coding with Claude Code](https://www.youtube.com/watch?v=iF9iV4xponk)
- **[影片｜深度訪談]** The Pragmatic Engineer（YouTube）— [Building Claude Code with Boris Cherny](https://www.youtube.com/watch?v=julbw1JuAz0)
- **[影片｜PM 訪談]** Lenny's Podcast（YouTube）— [How Anthropic's Product Team Moves Faster Than Anyone｜Cat Wu](https://www.youtube.com/watch?v=e72aZmwQiHk)
- **[文章｜PM 訪談文字]** Lenny's Newsletter — [How Anthropic's product team moves faster than anyone else](https://www.lennysnewsletter.com/p/how-anthropics-product-team-moves)
- **[訪談｜創始團隊實戰]** Every《AI & I》— [How to Use Claude Code Like the People Who Built It（Cat Wu & Boris Cherny）](https://every.to/podcast/how-to-use-claude-code-like-the-people-who-built-it)
- **[影片｜高峰會演講]** Sequoia Capital AI Ascent（YouTube）— [Anthropic's Boris Cherny: Why Coding Is Solved, and What Comes Next](https://www.youtube.com/watch?v=SlGRN8jh2RI)
- **[官方文件]** Claude Code 技術文件 — [https://code.claude.com/docs](https://code.claude.com/docs)
