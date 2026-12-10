# 共用附錄：出發點、白話名詞表與站上舊文盤點

> **最後整理**：2026-12-10
> **用途**：原本根目錄 `draft.md` 的大廠案例與硬體算帳已拆分至對應主題資料夾，這裡只保留跨四大主題共用的「寫作出發點、白話名詞對照、KLIO 站上舊文盤點與隨手靈感區」。

---

## 一、出發點與核心問題

- **動機**：KLIO 網站過去寫的 AI 文章，大多還停留在「怎麼下 Prompt、跟聊天視窗一問一答」的階段；業界已全面進入 **Agentic AI（會自己動手做事、跑測試、交成果的 AI 代理）**。
- **個人配備與背景**：目前為 **\$20 美元／月** 訂閱用戶，手上已有 **兩套 RTX 3060 6GB** 硬體，同步評估是否購入 Mac mini / Mac Studio 或 NVIDIA DGX Spark。

---

## 二、難懂名詞的白話翻譯（寫稿時優先用右邊講法）

| 常見術語 | 白話意思是 |
| :--- | :--- |
| **Agentic AI（代理式 AI）** | 不只是回答問題的聊天機器人，而是會自己看檔案、寫程式、執行指令、發現報錯自己修、做完再回報的「數位員工」。 |
| **Agent Harness（代理底座 / 工作台）** | 幫 AI 準備好的工作環境與護欄（包含它能用哪些工具、能讀哪些資料夾、跑完要過哪些檢查），避免它亂改或胡說八道。 |
| **Vibe Coding** | 憑感覺跟 AI 對話、叫它一直生程式碼，但不看品質也不設防線，久了容易堆出一堆很難維護的垃圾碼（AI Slop）。 |
| **Plan Mode（規劃模式）** | 讓 AI「先動口不動手」——先讀完專案、寫出修改計畫跟你對齊，確認沒問題才讓它動手改檔，最省額度。 |
| **活規則檔（`CLAUDE.md` / `AGENTS.md` / `MEMORY.md`）** | 放在專案裡的一份筆記本。AI 只要犯過一次錯，就叫它把教訓記進去，下次開新對話就不會再犯同樣的錯。 |
| **用 Lint / 腳本取代文字規則** | 寫在文字裡的規定 AI 常常忘記；直接寫成電腦自動檢查程式（Lint、型別或測試腳本），跑不過就由電腦免費打槍它，零 Token 成本。 |
| **Git Worktree 平行化** | 同時把同一個專案複製出 3～5 個獨立資料夾，讓好幾個 AI 分頭寫不同功能，互不打架。 |
| **Prefill / Decode** | **Prefill**＝AI 先把你丟給它的一大堆檔案讀進腦袋的速度；**Decode**＝AI 開始一個字一個字打字回覆的速度。跑 Agent 時檔案很大，Prefill 常常是卡頓元凶。 |

---

## 三、KLIO 網站現有 AI 舊文章盤點（寫新系列時可對照引用）

- **明顯停留在 Prompt / 早期工具視角（最適合拿來當「時代翻頁」對照組）**：
  - `reports/20260708_ai_image_prompt_style_guide.html`（18 組海報提示詞）
  - `reports/20260423_ai_analysis.html`（AI 工具選型、訂閱門檻與硬體成本——**最直接相關，可視為本系列前身**）
  - `reports/20260702_jensen_ai_lessons.html`、`reports/20260702_codex_ai_ppt.html`
- **已踩在 Agentic 邊緣、適合升級成實戰版**：
  - `reports/20260616_loop_engineering.html`（迴圈工程典範轉移）
  - `reports/20260331_Agent.html`、`reports/20260319_ai.html`
- **管理與判斷力觀點仍適用（可放延伸閱讀）**：
  - `reports/20260701_pm_ai_disruption.html`、`reports/20260702_pm_ai_prd.html`、`reports/20260702_ai_context_risk.html`、`reports/20260707_ai_leadership_compass.html`

---

## 四、隨手靈感與待補個人體感區

- `[待補個人實測體感]` Antigravity、OpenClaw、Hermes Agent、GitHub Agent HQ、Meta Muse 的實際使用紀錄、截圖與電費／月費帳單數據。
