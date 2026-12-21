# 主題 1：大廠與 AI Summit 實戰案例庫（Industry Playbooks）

> **最後更新**：2026-12-10
> **本資料夾定位**：專門蒐集 **AI Summit、Lead Engineer、產品負責人（PM）** 第一手公開分享的 Agentic AI 導入實戰（他們怎麼設計流程、怎麼建護欄、怎麼規模化），**不包含各家免費／付費訂閱方案比較**（訂閱方案已集中至 [`04-ai-plans-tracker/`](../04-ai-plans-tracker/)）。

---

## 一、目前已收錄案例一覽

| 團隊 / 公司 | 主講人 / 來源脈絡 | 核心實戰數據與亮點 | 檔案連結 |
| :--- | :--- | :--- | :--- |
| **SpaceX / xAI（Grok Bot）** | 首席工程師 Lauren Tan（@poteto），AI Engineer Code Summit《All Code Is Slop (Except Mine)》 | 單月合併 **11,000+ PR**、回滾率僅 **0.5%**；以 Lint、嚴格型別、TLA+/Lean 形式驗證與「執行證據」打造信任金字塔 | [spacex-grok-bot.md](./spacex-grok-bot.md) |
| **Anthropic（Claude Code）** | 負責人 Boris Cherny 與產品負責人 Cat Wu（Lenny's Podcast / AI & I） | 工程側：Plan Mode、Worktree 平行化、`CLAUDE.md` 與確定性 Hooks；PM 側：Research Previews 高速驗證、Product Taste 與 Evals、為下一代模型預留空間 | [anthropic-claude-code.md](./anthropic-claude-code.md) |
| **OpenAI（Codex 團隊）** | OpenAI 內部工程與 Codex 團隊實戰 | 從同步問答轉向**非同步委派**（雲端沙盒長跑 10 分鐘～數小時、跑測試全綠開 PR、AI 互審） | [openai-codex.md](./openai-codex.md) |
| **GitHub（Agent HQ）** | GitHub 官方工程與 Agentic Workflows 實戰 | Issue → 雲端 Actions 沙盒 → 安全掃描 → PR 人工審核的多代理指揮中心 | [github-agent-hq.md](./github-agent-hq.md) |
| **Google / DeepMind（Antigravity & Jules）** | Google DeepMind 開發者平台團隊（Varun Mohan 等）與 Google Labs | Antigravity 與 `agy` CLI 共用單一核心底座（Harness）進行多代理編排；Jules 於雲端隔離 VM 非同步開 PR，並邁向「主動洞察策略（Insight Policy）」 | [google-deepmind-agents.md](./google-deepmind-agents.md) |
| **Stripe / Ramp / Shopify** | Minions / Inspect / River 內部平台工程團隊 | 「模型會換，但公司要掌握自己的 Harness」；自建雲端 VM 沙盒與集中式 LLM Proxy，Ramp 30%～50% PR 由內部 Agent 產出 | [stripe-ramp-shopify.md](./stripe-ramp-shopify.md) |
| **AI Engineer / AI Summit 一線團隊** | HumanLayer（Dex Horthy）、Cognition（Walden Yan）、Vercel 基礎設施團隊 | 《12-Factor Agents》掌握控制流與 3～10 步小代理；《Don't Build Multi-Agents》以 Context Engineering 與 Compaction 避免平行衝突；本機編排＋雲端沙盒卸載 | [ai-summit-lead-engineers.md](./ai-summit-lead-engineers.md) |

---

## 二、跨案例共通心法（收斂版）

1. **把重點放在「環境與驗證（Harness）」，而不是追求完美 Prompt**。
2. **能用確定性腳本／Lint／型別抓的錯，不要靠文字規則賭模型記得**。
3. **審查「執行證據」（測試結果、日誌、截圖），而不是輕信 AI 口頭說「修好了」**。
4. **先規劃（Plan Mode）再動手，並把踩坑教訓沉澱為專案記憶或自動檢查規則**。
5. **重視 Context Engineering 與適度拆分**：強耦合任務維持完整脈絡與壓縮（Compaction），無耦合任務再透過 Worktree 或雲端沙盒平行放大。

---

## 三、階段蒐集檢核（已全數補齊）

- [x] Claude Code PM / 創始團隊當初規劃與迭代 Claude Code 的訪談與演講整理（已補入 [anthropic-claude-code.md](./anthropic-claude-code.md)）
- [x] Google / DeepMind 內部工程團隊使用 Antigravity / Gemini Agent 的實戰分享（已收錄於 [google-deepmind-agents.md](./google-deepmind-agents.md)）
- [x] 其他 AI Engineer World's Fair / AI Summit Lead Engineer 一線案例（已收錄於 [ai-summit-lead-engineers.md](./ai-summit-lead-engineers.md)）
