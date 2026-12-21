# SpaceX / xAI（Grok Bot）：單月 11,000 PR 與 0.5% 回滾率背後的工程護欄

> **來源演講（影片）**：AI Engineer Code Summit — **《All Code Is Slop (Except Mine)》**  
> **講者**：Lauren Tan（`@poteto`），曾任 Netflix、Meta（React Compiler 核心團隊）與 Cursor，現任 SpaceXSI（Super Intelligence）Grok Bot 團隊首席工程師  
> **最後更新**：2026-12-10

---

## 一、演講揭露的核心實戰數據

- **單月產出規模**：Grok Bot 團隊在一個月內向正式環境合併 **11,000 個 Pull Requests（PR）**。
- **正式環境穩定度**：回滾率（Revert Rate）維持在約 **0.5%**。

---

## 二、核心觀點：「程式碼庫本身就是最大的輸入（Prompt）」

- 當外界抱怨 AI 寫出大量難維護的垃圾碼（AI Slop）時，Lauren Tan 主張問題不在模型本身，而在於團隊的開發環境：如果專案裡原本就充滿不良寫法，AI 代理只會高速複製並放大這些錯誤。
- 「如果內部的開發與測試迴圈本身就會產出垃圾，透過自動化平行放大，只會產出更多垃圾。」因此重點不是把文字規則越寫越長，而是建立能讓 AI 預設就做對的**確定性約束（Deterministic Constraints）**。

---

## 三、演講分享的工程護欄做法

1. **從源頭改善架構與 API 設計**
   - 直接淘汰或封鎖容易被人類與 AI 用錯的 API（例如在產品程式碼中禁用易出錯的 React `useEffect`），讓正確寫法成為最自然的路徑。
2. **用 Lint 與靜態型別取代散文式文字規則**
   - 當 AI 犯錯時，不斷往 `AGENTS.md` 或提示詞追加文字說明往往無效（模型仍可能忽略或重新詮釋文字）。
   - 團隊的做法是把每一次糾正轉化為**確定性的 Lint 規則、型別檢查或編譯期約束**，由機器自動攔截。
3. **重視驗證與形式證明（Verification over Reading）**
   - 把 Token 預算投入在讓代理自己把程式跑起來做執行期驗證，產出測試結果、截圖或錄影證據；針對關鍵邏輯則導入 **TLA+** 與 **Lean** 進行形式化驗證（Formal Verification）。
   - 人類審查時以「可驗證的執行證據」為主，而非盲信代理口頭回覆「已修復」。

---

## 參考資料（官方來源）

- **[影片｜官方演講]** AI Engineer（YouTube）— [All Code Is Slop (Except Mine) — Lauren Tan, SpaceXSI](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- **[官方文件]** xAI API 與開發者文件 — [https://docs.x.ai](https://docs.x.ai)
- **[官方開源]** xAI Grok Build（終端程式代理）— [https://github.com/xai-org/grok-build](https://github.com/xai-org/grok-build)
