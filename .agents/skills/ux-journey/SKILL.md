---
name: ux-journey
description: >-
  以節點與分支時序逐步打磨產品的使用者故事與畫面規格，內建 Draft → 獨立 UX Reviewer Subagent 審查 → 修訂落盤的雙角色閘門，持續維護 docs/USER_JOURNEY_SPEC.md。
  當使用者輸入 /ux-journey、要設計或推進使用者情境階段與流程節點時觸發。
---

# UX Journey（節點式使用者故事打磨引擎 — 含獨立 Review 閘門）

目標：用「**單一節點 → 獨立審查 → 修訂確認 → 移轉至下一節點**」的雙角色管線，一段一段把整個產品的使用者故事順清楚，即時落盤至專案的 `docs/USER_JOURNEY_SPEC.md`，徹底杜絕 AI Slop。

---

## 執行前必讀（極低 Token）
1. 優先讀取專案的 `docs/USER_JOURNEY_SPEC.md`（掌握已定案節點與目前停在哪裡；若專案尚未建立，先確認產品定位文件如 `PRODUCT.md` 後建立骨架）。
2. 需要核對底層資料關聯時，才按需查閱專案的資料規格文件（如 `docs/SCHEMA.md`），嚴禁無差別掃描全專案。

---

## 單一節點標準流水線（Draft → Review → Refine → Gate）

每個節點（Node）在移轉到下一個節點前，必須完整走完以下 4 步，**嚴禁跳過獨立 Review 或球員兼裁判**：

### Step 1：Draft（主 Agent 起草單一節點）
- 一次只寫**當前這 1 個節點**（絕不預先塞滿後面未討論的階段），暫寫入 `docs/USER_JOURNEY_SPEC.md`。
- 固定涵蓋四個項目：
  1. **路徑時序**：`觸發點` → `關鍵動作` → `轉場／回饋` → `下一站`
  2. **畫面與互動設計**：只列必要元素，具體到動詞、回饋與異常防呆
  3. **即時獎勵（Aha Moment）**：做完這一步立刻回饋什麼真實價值
  4. **前後資料銜接**：吃進上一個節點什麼資料、餵給下一個節點什麼資料

### Step 2：Independent Review（派發獨立 `ux-reviewer` Subagent 審查）
- 使用 `invoke_subagent`（`TypeName: "research"`，唯讀模式、嚴禁修改文件）啟動獨立的 **UX Reviewer**。
- 在 Subagent Prompt 中明確要求它：
  1. 讀取全域 `ux-reviewer` 技能（`~/.gemini/config/skills/ux-reviewer/SKILL.md`，若專案有自訂覆寫則優先讀專案版）與 `docs/USER_JOURNEY_SPEC.md` 的最新 Draft 節點。
  2. 嚴格對照下方「反 AI Slop 審查清單」與專案既有規格（如 `PRODUCT.md`、`docs/UX_SPEC.md`），找出所有非必要元件、生硬詞彙、摩擦點、遺漏的異常防呆與資料依賴倒置。
  3. 以 `P0 / P1 / P2` 精簡矩陣回報審查結果。

### Step 3：Refine（主 Agent 吸收審查結果並原地修訂）
- 主 Agent 依獨立 `ux-reviewer` 回報的 `P0`、`P1`（及合理 `P2`）直接修訂 `docs/USER_JOURNEY_SPEC.md`。
- 向使用者交付**已經過獨立 Review 洗煉後的版本**，並附極簡 2～3 行「Reviewer 修正摘要」（說明原本 Draft 砍掉了什麼毛病）。

### Step 4：Node Transition Gate（移轉閘門）
- **嚴禁反問使用者或列出選擇題**。
- 若使用者提出進一步修改意見，立刻原地修訂（必要時重跑 Review）。
- 唯有在使用者確認（如「OK / 下一步」）後，才解鎖並移轉至下一個 Node（回到 Step 1）。

---

## 反 AI Slop 審查清單（Draft 與 Review 共用紅線）

- ❌ **內部編號與工程詞彙**：嚴禁出現需求代號、欄位名稱、`JSON`、`schemaVersion` 或資料庫術語。
- ❌ **行銷口號與教學說教**：不寫對仗廣告詞、不寫操作教學副標、不做霧化擋臉歡迎彈窗；優先 **Show, don't tell**。
- ❌ **老派或生硬系統詞彙**：避免過於技術化或苦工感的按鈕標籤，改用自然直覺的動詞與圖示（如 `更新`、`⋯`）。
- ❌ **多餘按鈕與介面雜訊**：不並排重複按鈕（如「略過」＋「下一步」）、不在建置頁硬拆非必要小計、只有單一項目時不顯示無意義的切換器。
- ❌ **依賴順序倒置**：先建立被依賴的核心實體，再建立附屬關聯，避免外鍵懸空或操作卡關。
- ✅ **情緒節奏與轉場**：重要完成點必須設計柔和的過場與即時瀏覽獎勵，再用「漸進引導」自然帶往下一階段，完成即退場。
