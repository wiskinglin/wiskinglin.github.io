# AI Engineer World's Fair / AI Summit：一線 Lead Engineer 的代理工程共識

> **來源脈絡**：AI Engineer World's Fair / Code Summit 公開演講與一線工程團隊架構文章（HumanLayer、Cognition、Vercel）  
> **最後更新**：2026-12-10

---

## 一、為什麼把這三場／三派放在一起看？

除了大型模型廠（Anthropic、OpenAI、Google、xAI）之外，AI Engineer World's Fair 與 Code Summit 上最具實戰參考價值的，是一線軟體工程團隊把代理推上正式環境（Production）後踩出的**反直覺共識**：**不要迷信黑箱框架，把控制權、上下文與執行環境掌握在自己手裡。**

---

## 二、三大一線架構流派與實戰做法

### 1. HumanLayer（Dex Horthy）：《12-Factor Agents》——把代理當軟體工程，而非魔法迴圈

借鏡 Heroku 經典的 12-Factor App，Dex Horthy 在 AI Engineer 演講與開源指南中歸納出正式環境代理的核心準則：

- **掌握提示詞、上下文與控制流（Own Your Prompts / Context Window / Control Flow）**：不要把核心迴圈與狀態交給不透明的重型框架；LLM 只負責「自然語言 → 結構化工具呼叫（Structured Outputs）」，實際執行與流程分支應由確定性程式碼掌控。
- **小而專精的代理（Small, Focused Agents）**：比起打造動輒跑 50 步的全能大代理，拆成 **3～10 步**、職責單一的小型代理再組裝，穩定度與可測試性高出許多。
- **錯誤壓縮與重試上限（Compact Errors）**：將精簡後的報錯回灌進上下文讓代理自癒，但嚴格設定重試次數上限（例如最多 3 次），避免無限鬼打牆燒 Token。
- **可暫停、可恢復、可由任何地方觸發**：將執行狀態與業務狀態統一為單一事件流，把「詢問人類核准」也設計成一種工具呼叫，讓代理能從 Slack、Webhook、排程或背景工作自然融入日常營運。

### 2. Cognition（Walden Yan / Devin）：《Don't Build Multi-Agents》與 Context Engineering

Devin 團隊共同創辦人 Walden Yan 在 2025 年發表的關鍵架構文，針對業界一窩蜂追捧「複雜多代理架構」提出直接警示：

- **平行多代理為何常在寫程式時翻車？**
  - **資訊孤島（Context Loss）**：任務拆給多個獨立子代理時，彼此看不到對方的漸進推論與細部發現，傳遞摘要就像玩「傳話遊戲」，關鍵細節不斷流失。
  - **隱性決策衝突**：代理每寫一行碼都在做隱性假設（例如命名慣例、狀態管理方式、資料結構）；若兩個平行代理各自假設不同，最後合併時會產生難以察覺的介面錯位。
- **解法：Context Engineering（上下文工程）取代盲目拆代理**
  - **共享完整軌跡**：盡量採用單線性、連貫的執行脈絡，讓後續步驟看得到完整工具輸出與歷史軌跡，而非被過度摘要的二手訊息。
  - **上下文壓縮（Context Compaction）**：當長任務逼近視窗上限時，與其切碎成互不通氣的多代理樹，不如用專門的壓縮機制精煉歷史脈絡，同時保留關鍵決策與邏輯連貫性。

### 3. Vercel（基礎設施視角）：本機編排＋雲端沙盒卸載（Offload）

當一線工程師從「跑 1 個代理」進化到「同時開 10 個以上平行代理」時，新的瓶頸不再是模型速度，而是**本機筆電的 CPU、記憶體與相依套件鎖死**：

- **解耦「編排」與「執行」**：Vercel CTO Malte Ubl 等基礎設施團隊推動的模式，是讓開發者維持在本機熟悉介面中下達與編排任務，但把吃資源的建置（Build）、測試套件與相依環境瞬間卸載到遠端雲端沙盒執行。
- **對個人與團隊的啟示**：平行代理的上限取決於「隔離環境能開多快」；若沒有乾淨的 Worktree 或雲端沙盒，開越多代理只會讓本機環境互相污染與卡死。

---

## 三、三派對照：什麼時候該用哪一招？

| 遇到的實戰痛點 | 對應解方與來源 |
| :--- | :--- |
| 代理套了重型框架後行為不可控、一報錯就亂改 | **12-Factor Agents（HumanLayer）**：拿回控制流與狀態機，拆成 3～10 步專精代理並設重試上限 |
| 拆了多個子代理平行寫同一個功能，結果介面兜不起來 | **Context Engineering（Cognition）**：有強耦合的任務維持單線性完整脈絡＋Context Compaction，只在獨立無耦合任務才平行 |
| 本機同時跑多個代理寫碼與跑測試，電腦直接卡爆 | **雲端沙盒卸載（Vercel）**：本機只留編排與輕量編輯，將 Build / Test / 隔離執行卸載到遠端沙盒 |

---

## 參考資料（官方來源）

- **[影片｜AI Engineer 演講]** AI Engineer（YouTube）— [12-Factor Agents: Patterns of reliable LLM applications — Dex Horthy](https://www.youtube.com/watch?v=8kMaTybvDUw)
- **[官方開源]** HumanLayer（GitHub）— [12-Factor Agents 完整原則與範例](https://github.com/humanlayer/12-factor-agents)
- **[官方工程部落格]** Cognition（Walden Yan）— [Don't Build Multi-Agents](https://cognition.com/blog/dont-build-multi-agents)
- **[官方大會站]** AI Engineer — [https://ai.engineer/](https://ai.engineer/)
