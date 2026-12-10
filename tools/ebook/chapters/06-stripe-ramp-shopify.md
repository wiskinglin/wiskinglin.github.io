# Stripe、Ramp 與 Shopify：自建企業級工作台的共同秘密

模型本身正在快速商品化，但真正決定企業能不能把 AI 代理推上正式環境的，是外圍那層量身打造的執行工作台（Agent Harness）。Stripe、Ramp 與 Shopify 三家工程文化深厚的科技公司，都不約而同地採用外部商業前沿模型，卻把大量內部工程資源投入在沙盒環境、工具串接與自動驗證迴圈上。

Stripe 內部的背景代理 Minions 每週產出超過 1,300 筆完全由代理撰寫、經人類審查後合併的 Pull Requests。它改寫自開源的 Goose 框架，直接運行在預熱好的 AWS EC2 遠端開發機上，環境與人類工程師一模一樣。Minions 最核心的設計叫「藍圖（Blueprints）」：它不讓模型一路自由發揮，而是把工作流明確交替切分為確定性步驟（Lint、型別檢查、編譯、跑測試）與代理推理步驟，從 Slack 訊息或工單啟動，直到所有自動化檢查全數通過才送出審查。

Ramp 的內部代理 Inspect 則扛起了前後端儲存庫超過三成的合併 PR。團隊把它建構在 Modal 雲端沙盒上，幾秒內就能拉起具備完整專案脈絡的隔離環境。更關鍵的是，Inspect 不只會改程式碼，還能直接存取 Sentry、Datadog、LaunchDarkly 與 Temporal 等內部觀測與部署工具，讓代理在交給人類看之前，就先自己驗證系統行為是否正常。

Shopify 的 Slack 原生代理 River 目前參與了公司約八分之一的合併 PR。除了技術上先花大力氣統一成大型 Monorepo（World）並用 Nix 把開發、CI 與正式環境高度標準化，讓代理有穩定可重現的執行底座外，Shopify 還做了一個極具文化巧思的規定：River 只在公開的 Slack 頻道運作，不開放私訊。團隊刻意把它打造成「教學工坊」，讓所有工程師都能旁觀同事怎麼拆任務、怎麼與代理除錯，把個人摸索的技巧迅速擴散成整個組織的共識。

看遍這三個案例，結論其實高度一致：單靠提示詞與 Vibe Coding 撐不起企業級開發；把代理的推理彈性牢牢包在可重現的沙盒、內部工具鏈與確定性測試護欄裡，才是規模化落地的真正護城河。

## 延伸閱讀

- [Stripe Dev — Minions: Stripe's one-shot, end-to-end coding agents (Part 1)](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents)
- [Modal × Ramp — How Ramp built a full-context background coding agent](https://modal.com/blog/how-ramp-built-a-full-context-background-coding-agent-on-modal)
- [Shopify Engineering — Under the River](https://shopify.engineering/under-the-river)
