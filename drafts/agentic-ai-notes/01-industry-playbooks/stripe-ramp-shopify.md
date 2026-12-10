# Stripe Minions / Ramp Inspect / Shopify River：企業級自建 Agent Harness 實戰

> **資料來源**：Stripe、Modal × Ramp 與 Shopify 官方工程部落格  
> **最後更新**：2026-12-10

---

## 一、三家大廠的公開實戰數據與底層設計

### 1. Stripe — Minions
- **規模**：每週有超過 **1,300 個 Pull Requests** 完全由 Minions 產出（經人類審查合併，但程式碼 100% 由代理撰寫）。
- **底層架構**：基於 Block 開源的 Goose 框架修改，跑在預熱好的 AWS EC2 Devboxes（與工程師遠端開發環境一致）。
- **Blueprints（藍圖）機制**：將工作流明確交替切分為**確定性步驟**（Lint、型別檢查、編譯、跑測試）與**代理推理步驟**，由 Slack 訊息或工單啟動，直到過 CI 才開 PR。

### 2. Ramp — Inspect
- **規模**：Ramp 前端與後端儲存庫中，已有超過 **30% 的合併 PR** 由內部背景代理 Inspect 撰寫。
- **底層架構**：建構在 **Modal 雲端沙盒**上，數秒內即可啟動具備完整專案上下文的環境，並讓代理存取內部工具（Sentry、Datadog、LaunchDarkly、Temporal），能在送給人類審查前自行驗證系統行為。

### 3. Shopify — River（搭配 World Monorepo、Nix 與 Roast）
- **規模**：Shopify 約有**八分之一（1 in 8）的合併 PR** 由 Slack 原生代理 River 共同參與產出。
- **公開頻道協作（Lehrwerkstatt 教學工坊）**：刻意讓 River 只在**公開 Slack 頻道**運作而非私訊，讓工程師彼此觀摩怎麼拆任務與除錯。
- **基礎設施打底**：公司先行統一至大型 Monorepo（World）並以 **Nix** 標準化所有開發／CI／正式環境，讓 AI 代理有高度可重現的執行底座。

---

## 二、跨三家的共同工程結論

1. **模型是商品，工作台（Harness）才是護城河**：三家都直接呼叫外部商業前沿模型，把工程資源集中在沙盒環境、內部工具串接與自動驗證迴圈。
2. **確定性護欄＋代理創造力**：企業級落地靠的是 Lint、型別、測試與真實執行環境（Sandbox），而不是放任 AI 無約束地 Vibe Coding。

---

## 參考資料（官方來源）

- **[官方工程部落格]** Stripe Dev — [Minions: Stripe's one-shot, end-to-end coding agents (Part 1)](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents)
- **[官方工程部落格]** Stripe Dev — [Minions: Stripe's one-shot, end-to-end coding agents (Part 2)](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2)
- **[官方合作工程案例]** Modal × Ramp — [How Ramp built a full-context background coding agent on Modal](https://modal.com/blog/how-ramp-built-a-full-context-background-coding-agent-on-modal)
- **[官方工程部落格]** Shopify Engineering — [Under the River](https://shopify.engineering/under-the-river)
