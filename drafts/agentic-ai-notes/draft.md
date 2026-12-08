# Agentic AI 與個人算力觀察記憶庫（素材草稿，尚未定題）

> **狀態**：素材累積中（已收斂為 3 篇方向，並拆出定期追蹤表與規格盤點檔）
> **預計歸屬專題**：`ai-dev`（AI實戰與開發）× `tech-garage`（硬體與算力折騰）
> **建立日期**：2026-11-30｜**最後整理**：2026-12-08
> **相關子檔案**：
> - **總表與規範**：
>   - [subscription-tracker.md](./subscription-tracker.md)：五大主流 AI 訂閱方案定期追蹤表（Free vs. \$20 級距＋Google Colab 應用與 Claude 串接）
>   - [agent-workspace-standards.md](./agent-workspace-standards.md)：各家 AI Agent 工作資料夾規範（`AGENTS.md` / `SKILL.md` / Hooks / Subagents）官方規格盤點
> - **各平台獨立檔案（含官方網址、方案、功能與規範）**：
>   - [gemini.md](./gemini.md)：Google Gemini、Google AI Pro（NT\$650）、Antigravity、NotebookLM、Veo、Colab 200 CU / CLI
>   - [openai-chatgpt.md](./openai-chatgpt.md)：ChatGPT Free vs. Plus（\$20）、GPT-6、Codex 四端點、Deep Research、`AGENTS.md` / `SKILL.md`
>   - [claude.md](./claude.md)：Claude Free vs. Pro（\$20）、Claude Code、Claude Cowork、Colab 雙路線、`.claude/` 規範與 Hooks
>   - [grok.md](./grok.md)：Grok Free vs. The X Subscription（\$8 / \$30）、Grok Bot、Cursor 權益與 SpaceX 工程護欄脈絡
>   - [perplexity.md](./perplexity.md)：Perplexity Free vs. Pro（\$20）、多模型切換、Deep Research、Labs、Comet 瀏覽器
>   - [agent-ecosystem.md](./agent-ecosystem.md)：Cursor、GitHub Agent HQ、OpenClaw、Hermes Agent、Meta Muse 與跨平台開放標準
> - **本地端 AI 應用（NVIDIA CUDA vs. Apple Silicon）**：
>   - [local-llm-tools.md](./local-llm-tools.md)：Ollama、LM Studio、llama.cpp、Open WebUI、vLLM、SGLang、MLX 等 9 款推論與管理工具
>   - [local-multimodal-tools.md](./local-multimodal-tools.md)：Draw Things、ComfyUI、Forge、Whisper、TTS、OCR 等 11 款生圖／語音／文件本機手腳

---

## 一、個人現況與核心出發點

* **動機**：網站裡過去寫了幾篇 AI 文章，大多還停留在「怎麼下 Prompt（提示詞）、跟聊天視窗一問一答」的階段；但現在業界已經全面進入 **Agentic AI（會自己動手做事、跑測試、交成果的 AI 代理）**，舊方法多半已經不適用。
* **目前配備與預算限制**：
  * 目前是 **\$20 美元／月** 的一般訂閱用戶。
  * 手上已有 **兩套 RTX 3060 6GB** 硬體，但想把它們串在一起跑大模型太困難（6GB VRAM 太小、多機串聯門檻高又慢）。
  * 正在思考：**到底要不要花 10～20 萬台幣買一台 Mac mini / Mac Studio，還是 NVIDIA DGX Spark（RTX Spark）？**
* **核心想弄懂的問題**：
  1. 大廠（SpaceX、Anthropic、OpenAI、GitHub 等）現在到底是怎麼用 AI 的？
  2. 這些做法裡，哪些是 **\$20 月費一般人** 真的用得上的？
  3. 加上 OpenClaw、Hermes Agent、Antigravity、GitHub 這些工具後，個人到底該繼續付雲端月費，還是砸錢買本機硬體？

---

## 二、難懂名詞的白話翻譯（寫稿時盡量用右邊講法）

| 常見術語 | 白話意思是 |
| :--- | :--- |
| **Agentic AI（代理式 AI）** | 不只是回答問題的聊天機器人，而是會自己看檔案、寫程式、執行指令、發現報錯自己修、做完再回報的「數位員工」。 |
| **Agent Harness（代理底座 / 工作台）** | 幫 AI 準備好的工作環境與護欄（包含它能用哪些工具、能讀哪些資料夾、跑完要過哪些檢查），避免它亂改或胡說八道。 |
| **Vibe Coding** | 憑感覺跟 AI 對話、叫它一直生程式碼，但不看品質也不設防線，久了容易堆出一堆很難維護的垃圾碼（AI Slop）。 |
| **Plan Mode（規劃模式）** | 讓 AI「先動口不動手」——先讀完專案、寫出修改計畫跟你對齊，確認沒問題才讓它動手改檔，最省 \$20 額度。 |
| **活規則檔（`CLAUDE.md` / `MEMORY.md`）** | 放在專案裡的一份筆記本。AI 只要犯過一次錯，就叫它把教訓記進去，下次開新對話就不會再犯同樣的錯。 |
| **用 Lint / 腳本取代文字規則** | 寫在文字裡的規定 AI 常常忘記；直接寫成電腦自動檢查程式（Lint 或測試腳本），跑不過就由電腦免費打槍它，零 Token 成本。 |
| **Git Worktree 平行化** | 同時把同一個專案複製出 3～5 個獨立資料夾，讓好幾個 AI 分頭寫不同功能，互不打架（但 \$20 方案開太多會爆額度）。 |
| **Prefill / Decode** | **Prefill**＝AI 先把你丟給它的一大堆檔案讀進腦袋的速度；**Decode**＝AI 開始一個字一個字打字回覆的速度。跑 Agent 時檔案很大，Prefill 常常是卡頓元凶。 |

---

## 三、各家大廠與團隊的 Agentic AI 實戰做法

| 團隊 / 公司 | 核心工具與代表作 | 他們怎麼用 AI（一句話重點） | \$20 月費一般人能抄什麼？ |
| :--- | :--- | :--- | :--- |
| **SpaceX**（Super Intelligence / Grok Bot） | 首席工程師 Lauren Tan（poteto）分享：單月合併 **11,000 個 PR**、回滾率僅 **0.5%** | **把重點放在「環境與驗證」，而不是寫 Prompt**。架構上禁用易錯寫法、AI 犯錯就寫成 Lint 規則、要求 AI 自己把程式跑起來截圖當證據，人類只審「執行證據」。 | **CP 值最高**：用本機免費的 Lint 與檢查腳本抓 AI 的錯（不花 Token），並要求 AI 貼出實際執行結果，不要只聽它說「我修好了」。 |
| **Anthropic**（Claude Code 團隊） | 負責人 Boris Cherny 與內部各部門（含法務、行銷） | 用多個 Git Worktree 平行開 3～5 個工作階段；複雜任務一定先走 **Plan Mode**；每次踩坑就把規則寫進 **`CLAUDE.md`**；偏好用最強模型減少來回返工。 | **最容易直接上手**：先 Plan 再動手（省額度）、養一份 100 行以內的規則檔。但平行開 1～2 個就好，開 5 個會撞額度上限。 |
| **OpenAI**（Codex 團隊） | 內部 Codex 雲端代理 | 從一問一答轉為「**非同步委派**」：丟一個明確任務給沙盒裡的 AI 自己跑 10 分鐘到幾小時，跑測試修到全綠再開 PR；並用 AI 互審 PR。 | **局部可用**：把邊界清楚的小任務（補測試、小整理）交給背景跑，或開新對話請 AI 獨立幫你審查成果。 |
| **GitHub** | **GitHub Agent HQ**、Copilot Coding Agent、Agentic Workflows | 把 GitHub 變成多代理指揮中心：開一張 Issue 直接指派給 Copilot 或 Claude Code 等代理，它在 GitHub Actions 雲端沙盒自己寫扣跑測試，通過安全掃描後交出 PR 給人審；也能用自然語言 Markdown 排程自動修 CI、分類 Issue。 | **門檻低、整合順**：不用自己架雲端沙盒，直接利用既有的 GitHub Issue + Actions 流程就能體驗非同步委派。 |
| **Stripe / Ramp / Shopify** | Minions / Inspect / River | 共同結論是「模型會換，但公司要自己掌握工作台（Harness）」：自建雲端 VM 沙盒、集中式 LLM Proxy、串接幾百個內部工具。Ramp 已有 30%～50% 合併 PR 由內部 Agent 產出。 | **不建議個人照搬**：屬於重資本的平台工程，個人硬抄只會花大把時間折騰工具、沒時間做正事。 |

> **\$20 月費的務實結論**：最划算的組合是 **「Anthropic 的操作節奏（先 Plan + 活規則檔）」＋「SpaceX 的免費防呆心法（本機腳本驗證 + 要執行證據）」**。

---

## 四、已收錄工具與關鍵字清單（個人 / 開源 / 平台）

| 工具 / 關鍵字 | 定位與核心特色 | 與個人工作流／硬體的關聯 | 個人體驗 / 備註（待補充） |
| :--- | :--- | :--- | :--- |
| **Antigravity** | Google 的 Agentic 開發與協作環境。支援多步驟自主規劃、呼叫子代理（Subagents）、瀏覽器操作、Skill 模組化與規則設定。 | 可作為日常主力工作台，直接落地規則檔、Skill 與本機驗證流程。 | `[待補充實際使用體感]` |
| **OpenClaw** | 2026 年爆紅的開源自架「全天候 AI 代理閘道 / 作業系統」（前身 ClawdBot / MoltBot，由 Peter Steinberger 發起）。可接 LINE / WhatsApp / Telegram / Discord，讓你在手機發訊息遠端指揮家裡電腦做事，並用 `MEMORY.md` / `USER.md` / `SOUL.md` 存長期記憶。 | **這就是社群瘋買省電 Mac mini 的最大推手之一**：24 小時開著掛 OpenClaw 當個人賈維斯（Jarvis），串接雲端 API 或本機模型。需注意高權限帶來的資安風險。 | `[待補充]` |
| **Hermes Agent** | Nous Research 於 2026 年初開源的「會自我學習的 AI 代理框架」。最大特色是閉環學習：做完任務會自己總結解法存成可重用的 `skills/` 與 `MEMORY.md`。不綁模型（雲端 API / 本機 Ollama 都行），且可串接 20+ 通訊軟體。 | 部署非常輕量，\$5 美元 VPS 或自己電腦就能跑，適合想養一個「越用越懂自己」的長期個人助理，且不想被單一模型商綁死。 | `[待補充]` |
| **GitHub（Agent HQ）** | 軟體開發的多代理任務指揮中心。同一套介面可派工給 GitHub Copilot、Claude Code 或第三方代理，在雲端 Actions 沙盒跑完直接交 PR，並支援 Markdown 寫自動化工作流（Agentic Workflows）。 | 個人專案若本來就放在 GitHub（像 KLIO 網站），直接把 Issue → PR 流程接上 Agent 幾乎零額外硬體成本。 | `[待補充]` |
| **Meta Muse** | Meta 於 2026 年 9 月發表的個人自主 AI 代理（底層為 Muse Spark / Muse Wonder 模型）。主打背景長程執行，深度整合 WhatsApp、IG、Email、行事曆、Shopify、Stripe，並能從 Meta AI 眼鏡語音喚醒。每位用戶背後直接配一台隔離的雲端 Linux 虛擬機（**Muse Secure VM**）＋ **Sentinel** 安全監控層，寄信或付款前會強制停下來要人確認。 | 與 **OpenClaw** 形成最直接對照組：**大廠託管雲端 VM（免買硬體、安全幫你管，但綁生態） vs. 自己買 Mac mini 自架本機 Jarvis（完全掌控、但要自己扛資安與維護）**。採免費＋付費分級（Freemium）。 | `[待補充]` |

---

## 五、本機算力與硬體算帳備忘（10～20 萬買不買？）

### 1. 先算最殘酷的經濟帳
* **15 萬台幣 ÷ \$20 美元／月（約 650 元）＝ 230 個月（超過 19 年）**。
* 就算升級到 **\$100 美元／月（約 3,250 元）** 的重度 Agent 方案，15 萬也夠付 **近 4 年**，而且雲端每半年模型就進化一輪，本機硬體三年後折舊剩不到一半。
* **結論**：單純為了「省月費」買 10～20 萬本機幾乎不可能回本。真的會買通常只有三個理由：
  1. **資料絕對不能上雲**（NDA、機密文件）。
  2. **24/7 背景無限跑 Agent**（掛 OpenClaw / Hermes 半夜狂跑不想撞雲端 Rate Limit）。
  3. **硬體折騰的興趣預算**（像買相機、改車一樣的玩具錢）。

### 2. Mac mini / Mac Studio vs. NVIDIA DGX Spark（GB10）快速對照

| 項目 | NVIDIA DGX Spark（GB10） | Mac Studio（M 系列大記憶體） | Mac mini（64GB） |
| :--- | :--- | :--- | :--- |
| **預算區間（概估）** | 約 15～20+ 萬台幣（\$4,700 美元起） | 20 萬起跳（大記憶體版本） | 約 8～10 萬台幣（\$2,700 美元左右） |
| **統一記憶體** | 128 GB（標配） | 64 GB ～ 256 / 512 GB | 16 GB ～ 64 GB |
| **記憶體頻寬** | 約 273 GB/s | 約 400 ～ 1,200 GB/s | 約 150+ GB/s |
| **最大強項** | 原生 CUDA 生態（vLLM / SGLang 開箱即用）、支援硬體 FP8/NVFP4（跑 MoE 模型省頻寬）、天生 24/7 Linux 容器伺服器 | 頻寬高、跑傳統 Dense 模型出字快；可單機塞超大記憶體；兼任日常主力機 | 體積小、省電、價格門檻最低，適合跑 27B 級別日常模型或 24 小時掛 OpenClaw |
| **主要痛點** | 頻寬不算高、不是日常桌面主力機 | 高容量版本價格爆表；macOS 跑重度 Linux Docker 不如原生 Linux 順 | 64GB 扣掉系統大概只能穩跑 27B～32B，複雜跨檔 Agent 推論還是明顯輸給雲端旗艦 |

### 3. 手上兩台 RTX 3060 6GB 的現實定位
* **為什麼串不起來**：6GB VRAM 卡在尷尬點，連能穩跑 Tool Calling 的 14B/32B 模型都放不下；跨兩台電腦做分散式推論設定麻煩，網路延遲會讓 Agent 多輪思考慢到無法忍受。
* **比較務實的用法**：別硬串跑大模型，改當「**零 Token 成本的本機手腳**」——跑語音轉文字（Whisper）、本機文件檢索（Embedding）、OCR、或當測試沙盒；真正的「大腦思考」留給 \$20 雲端。

---

## 六、網站現有 AI 舊文章盤點（寫新系列時可對照引用）

* **明顯停留在 Prompt / 早期工具視角（最適合拿來當「時代翻頁」對照組）**：
  * `reports/20260708_ai_image_prompt_style_guide.html`（18 組海報提示詞）
  * `reports/20260423_ai_analysis.html`（AI 工具選型、訂閱門檻與硬體成本——**最直接相關，可視為本系列前身**）
  * `reports/20260702_jensen_ai_lessons.html`、`reports/20260702_codex_ai_ppt.html`
* **已踩在 Agentic 邊緣、適合升級成實戰版**：
  * `reports/20260616_loop_engineering.html`（迴圈工程典範轉移）
  * `reports/20260331_Agent.html`、`reports/20260319_ai.html`
* **管理與判斷力觀點仍適用（可放延伸閱讀）**：
  * `reports/20260701_pm_ai_disruption.html`、`reports/20260702_pm_ai_prd.html`、`reports/20260702_ai_context_risk.html`、`reports/20260707_ai_leadership_compass.html`

---

## 七、未來可能的切題方向（暫存備忘，之後再挑）

1. **方向 A（4 篇連貫系列：從大廠到個人算帳）**
   * 第 1 篇：為什麼舊 AI 文章都過時了？看懂 SpaceX / Claude Code / OpenAI / GitHub 的 Agentic 玩法
   * 第 2 篇：給 \$20 月費仔的減法——大廠做法裡，哪些零成本就能抄？
   * 第 3 篇：該花 10～20 萬買 Mac mini 還是 DGX Spark？本機算力與 OpenClaw / Hermes 的清醒算帳
   * 第 4 篇：兩台 RTX 3060 6GB + \$20 雲端——我的個人混合工作流實測（Antigravity / GitHub / 本機腳本）
2. **方向 B（拆成兩條獨立線）**
   * **工具與工作流線**：專寫 Antigravity / OpenClaw / Hermes Agent / GitHub Agent HQ 怎麼搭個人助理。
   * **硬體算帳線**：專寫 RTX 3060 6GB 雙機困境 vs. Mac mini vs. DGX Spark（直接歸類到 `tech-garage` 也很合理）。

---

## 八、隨手靈感與待補區

* `[之後想到其他工具、實測數據、電費／月費帳單、或是實際玩 OpenClaw / Hermes / Antigravity 的踩坑截圖，直接往這裡丟]`
