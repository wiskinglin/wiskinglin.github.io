# Agentic AI 與個人算力觀察｜工作資料夾導覽（README）

> **最後整理**：2026-12-08
> **專題歸屬**：`ai-dev`（AI 實戰與開發）× `tech-garage`（硬體與算力折騰）
> **這份檔案的用途**：這個資料夾已累積 11 份素材檔，**以後每次回來都先看這份 `README.md`**，就能立刻搞懂「原本擬定要寫哪幾篇」、「每篇要去翻哪幾份檔案」、以及「哪些是橫向總覽、哪些是個別平台檔案」。

---

## 一、目前擬定的文章議題與進度地圖

一開始的所有原始發想、個人現況（\$20 訂閱＋雙 RTX 3060 6GB）、名詞白話表、大廠實戰與站上舊文盤點，都放在根目錄的 **[draft.md](./draft.md)**。
經過收斂後，整個主題拆成 **3 篇主線文章 ＋ 1 份長期定期追蹤表**：

| 編號 | 預計文章標題／主題 | 核心要回答的問題 | 目前進度 | 撰寫時主要引用素材 |
| :--- | :--- | :--- | :--- | :--- |
| **第 1 篇** | **大廠怎麼玩 Agentic AI？\$20 月費一般人最划算的抄法** | 為什麼舊 Prompt 文章過時了？SpaceX（11,000 PR）、Anthropic、OpenAI、GitHub、Stripe 怎麼做？\$20 用戶零成本能抄哪些？ | 🟡 素材齊全，待定稿／做 Mockup | • [draft.md](./draft.md)（第一～三、六節）<br>• [grok.md](./02-cloud-platforms/grok.md)（SpaceX 工程護欄脈絡）<br>• [claude.md](./02-cloud-platforms/claude.md) / [openai-chatgpt.md](./02-cloud-platforms/openai-chatgpt.md) |
| **第 2 篇** | **工具每週都在更新怎麼看懂？拆解主流 AI Agent 的四層骨架與工作資料夾規範** | 寫程式派（Claude Code / Codex / Cursor / Antigravity / GitHub）vs. 全天候個人代理派（OpenClaw / Hermes / Meta Muse）底層怎麼做？為什麼各家都收斂到 `AGENTS.md`＋`SKILL.md`？ | 🟡 素材齊全，待定稿／做 Mockup | • [agent-workspace-standards.md](./01-overviews/agent-workspace-standards.md)<br>• [agent-ecosystem.md](./03-agents-and-local/agent-ecosystem.md)<br>• 五大平台檔各自的工作資料夾規範章節 |
| **第 3 篇** | **硬體算帳：\$20 雲端、手上雙 RTX 3060 6GB，還是砸 15 萬買 Mac mini / DGX Spark？** | 買本機硬體會回本嗎？RTX 3060 6GB 改當「零 Token 本機手腳」（Whisper / OCR / Embedding）＋雲端 Google AI Pro（Colab 200 CU）怎麼混搭？ | 🟡 素材齊全，待補個人實測截圖 | • [draft.md](./draft.md)（第五節經濟與硬體算帳）<br>• [local-llm-tools.md](./03-agents-and-local/local-llm-tools.md)<br>• [local-multimodal-tools.md](./03-agents-and-local/local-multimodal-tools.md)<br>• [gemini.md](./02-cloud-platforms/gemini.md)（Colab 200 CU 補算力缺口） |
| **追蹤專頁** | **五大主流 AI 訂閱方案定期追蹤表（Free vs. \$20 級距）** | Claude / ChatGPT / Gemini / Grok / Perplexity 免費版跟 \$20 月費差在哪？含 Google Colab 混搭實戰（可獨立成互動比較頁，定期更新）。 | 🟢 2026-12 版已完成，可做互動 Mockup | • [subscription-tracker.md](./01-overviews/subscription-tracker.md)<br>• `02-cloud-platforms/` 底下五份個別檔案 |

---

## 二、資料夾結構與檔案地圖（總覽 vs. 個別檔案）

```text
drafts/agentic-ai-notes/
├── README.md                          # 👈 你現在看的地方：議題地圖＋資料夾總覽
├── draft.md                           # 原始思考母稿（動機、白話名詞、大廠實戰、硬體算帳、舊文盤點）
│
├── 01-overviews/                      # 【橫向總覽與定期追蹤表】
│   ├── subscription-tracker.md        # 五大 AI 訂閱方案總比較（Free vs. $20＋Colab 混搭）
│   └── agent-workspace-standards.md   # 各家工作資料夾規範總比較（AGENTS.md / SKILL.md / Hooks）
│
├── 02-cloud-platforms/                # 【五大雲端 AI 平台個別深度檔】
│   ├── gemini.md                      # Google Gemini（AI Pro NT$650 / Antigravity / NotebookLM / Veo / Colab）
│   ├── openai-chatgpt.md              # OpenAI ChatGPT（Plus $20 / GPT-6 / Codex / Deep Research / AGENTS.md）
│   ├── claude.md                      # Anthropic Claude（Pro $20 / Code / Cowork / Colab 串接 / .claude/）
│   ├── grok.md                        # xAI Grok（X Plus $8 / Premium $30 / Grok Bot / SpaceX 脈絡）
│   └── perplexity.md                  # Perplexity（Pro $20 / 多模型切換 / Deep Research / Labs / Comet）
│
└── 03-agents-and-local/               # 【跨平台 Agent 與本地端工具（NVIDIA / Mac）】
    ├── agent-ecosystem.md             # Cursor / GitHub Agent HQ / OpenClaw / Hermes / Meta Muse
    ├── local-llm-tools.md             # Ollama / LM Studio / llama.cpp / Open WebUI / vLLM / SGLang / MLX
    └── local-multimodal-tools.md      # Draw Things / ComfyUI / Forge / Whisper / TTS / OCR 本機手腳
```

### 各資料夾定位說明
* **根目錄（`README.md`、`draft.md`）**：管「**我們要寫什麼文章、怎麼切題、個人觀點與舊文對照**」。
* **`01-overviews/`（橫向總覽）**：跨平台的比較表與收斂結論，寫文章時最直接拿來畫圖表或做網頁互動卡片。
* **`02-cloud-platforms/`（五大雲端平台個別檔）**：一間公司一份檔，收錄所有官方網址、各級訂閱細節與專屬規範，當作查證字典。
* **`03-agents-and-local/`（跨平台 Agent 與本機工具）**：專門對應「IDE / 24/7 個人代理」以及「NVIDIA 顯卡 vs. Apple Silicon 本機跑得動的應用」。

---

## 三、日後定期更新 SOP

1. **當某家服務改價、出新功能或改版時**：
   * 先更新 `02-cloud-platforms/<該平台>.md`（保留頂部「最後更新日期」）。
   * 再把關鍵異動同步回 [01-overviews/subscription-tracker.md](./01-overviews/subscription-tracker.md) 的總表與文末 Changelog。
2. **當準備開始寫其中一篇正式文章時**：
   * 在本資料夾建立對應的 `PLAN.md` 或 `mockup.html`（例如 `mockup-ep1.html` 或 `mockup-tracker.html`），並同步更新上方表格的進度狀態。
3. **每次整理告一段落**：
   * 執行主題獨立 commit：`powershell -ExecutionPolicy Bypass -File drafts/commit-topic.ps1 -Topic agentic-ai-notes -Message "..."`。
