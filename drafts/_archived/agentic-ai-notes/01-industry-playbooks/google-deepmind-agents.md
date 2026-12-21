# Google / DeepMind（Antigravity 與 Jules）：統一底座、多代理編排與雲端非同步工程

> **核心團隊**：Google DeepMind 開發者平台團隊（含 Varun Mohan 團隊）與 Google Labs  
> **最後更新**：2026-12-10

---

## 一、核心轉向：從「編輯器側欄聊天」升級為「代理優先（Agent-First）指揮中心」

Google 與 DeepMind 在代理式開發上的佈局，已從早期的行內自動補全與側欄對話，明確收斂為兩條互補的主軸，並以「共用同一個代理執行底座（Harness）」貫穿跨介面體驗：

| 產品 / 介面 | 定位 | 適用場景與工作流 |
| :--- | :--- | :--- |
| **Google Antigravity** | 代理優先（Agent-First）開發平台（桌面 App、IDE 整合、SDK） | 作為總指揮中心，同時啟動、監控與編排多個代理跨編輯器、終端機與瀏覽器執行長週期任務 |
| **Antigravity CLI（`agy`）** | 終端機原生與無頭（Headless）執行介面 | 取代早期 Node.js 版 Gemini CLI，改以 Go 重寫並與 Antigravity 2.0 共用同一套核心底座，支援 MCP、Hooks 與 SSH / CI 環境 |
| **Google Jules** | 雲端非同步自主程式代理（GitHub 深度整合） | 將 GitHub 專案複製進隔離的 Google Cloud VM，於背景自主規劃、修 Bug、補測試並直接開出乾淨的 Pull Request 供人工審查 |

---

## 二、架構與實戰亮點

1. **單一核心底座（Shared Harness）貫穿所有介面**
   - 許多團隊在擴張代理工具時，常面臨 IDE 插件、CLI 與雲端執行環境各自為政、行為不一致的問題。
   - Google 選擇讓桌面端 Antigravity、終端機 `agy` 與雲端代理共用同一套核心 Runtime（Antigravity Harness），確保規則、MCP 工具、技能（Skills）與驗證行為跨介面一致。
2. **多代理編排與跨工具驗證**
   - 透過 **Orchestrator**、**`/swarm`** 與 **Remote Agents**，工程師不再逐行盯著單一對話框，而是將跨模組重構、實作、測試與瀏覽器端視覺驗證拆派給不同角色的代理平行推進。
   - 支援在單一平台內彈性調度自家 Gemini 模型家族與企業支援的其他前沿模型，把工程流程與單一模型解耦。
3. **非同步雲端沙盒（Jules）接管例行維護**
   - 針對升級套件相依、補齊單元測試、修復已知 Issue 等例行開發工作，Jules 直接在隔離的雲端 VM 內完成讀碼、改碼、跑測試與產出 Diff，將工程師從即時監工中釋放出來，只需在 PR 階段審查結果與執行證據。
4. **從「自主（Autonomy）」走向「主動（Proactivity）」**
   - Google Labs 近期針對代理式開發的研究指出，下一階段的評量標準不再只是「代理能不能把任務跑完」，而是它的 **洞察策略（Insight Policy）**——能否判斷什麼資訊真正重要、何時該主動提出證據與風險，以及何時該保持安靜不打擾人類。

---

## 參考資料（官方來源）

- **[官方部落格]** Google Blog — [Google Antigravity 與 Varun Mohan 團隊介紹](https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/)
- **[官方網站]** Google Antigravity — [https://antigravity.google/](https://antigravity.google/)
- **[官方部落格]** Google Blog（Google Labs）— [Jules：非同步程式開發代理介紹](https://blog.google/innovation-and-ai/models-and-research/google-labs/jules/)
- **[官方網站]** Google Jules — [https://jules.google/](https://jules.google/)
