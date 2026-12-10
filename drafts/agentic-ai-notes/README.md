# Agentic AI 與個人算力觀察｜工作資料夾總導覽（README）

> **最後重構**：2026-12-10
> **專題歸屬**：`ai-dev`（AI 實戰與開發）× `tech-garage`（硬體與算力折騰）
> **架構原則**：**一個主題一個資料夾**，徹底分離「大廠實戰案例」、「本機硬體與應用 App」、「Agent 框架與課程技能」以及「AI 訂閱方案追蹤電子書」，在 GitHub 上直接瀏覽也能一目了然。

---

## 一、四大主題地圖與進度

| 資料夾 | 主題定位 | 核心內容 | 目前進度 |
| :--- | :--- | :--- | :--- |
| **[01-industry-playbooks/](./01-industry-playbooks/)** | **主題 1：大廠與 AI Summit 實戰案例庫** | 純蒐集 AI Summit、Lead Engineer、PM 的 Agentic AI 導入實戰（SpaceX 11,000 PR、Claude Code 工程與 PM 脈絡、OpenAI Codex、GitHub Agent HQ、Google Antigravity/Jules、Stripe/Ramp/Shopify、12-Factor Agents 與 Context Engineering），**不含訂閱方案比較** | 🟢 七大實戰案例與官方來源皆已齊全 |
| **[02-local-hardware-and-apps/](./02-local-hardware-and-apps/)** | **主題 2：本機硬體裝置 → 應用 App 完整盤點** | 從硬體裝置規格（雙 RTX 3060 6GB / Mac mini / Mac Studio / NVIDIA DGX Spark）一路盤點到本機 LLM App（LM Studio / Ollama / llama.cpp / vLLM / MLX）與多模態 App（Draw Things / ComfyUI / Whisper / TTS / OCR） | 🟢 硬體＋LLM App＋多模態 App 三層素材齊全 |
| **[03-agent-frameworks-and-skills/](./03-agent-frameworks-and-skills/)** | **主題 3：從硬體與軟體往上延伸 → Agent 框架、工作資料夾與官方課程技能** | 承接主題 2 往上延伸：主流 Agent 框架生態、跨平台工作資料夾與 `SKILL.md` 標準，以及 **Google / Anthropic / OpenAI / GitHub 官方線上課程與認證技能分析** | 🟢 框架＋規範＋四大廠課程認證分析皆已完成 |
| **[04-ai-plans-tracker/](./04-ai-plans-tracker/)** | **主題 4：AI 訂閱方案追蹤專頁** | 集中 Claude / ChatGPT / Gemini / Grok / Perplexity 方案與 Colab 混搭 | 🟢 六章 Markdown 皆已完成，由根目錄 **[mockup.html](./mockup.html)** 統一閱讀 |

> 共用的白話名詞翻譯、KLIO 站上舊文盤點與隨手靈感，統一放在根目錄的 **[shared-notes.md](./shared-notes.md)**。

---

## 二、完整資料夾樹狀圖

```text
drafts/agentic-ai-notes/
├── mockup.html                                # 動態讀取本資料夾所有 .md 的電子書閱讀器
├── chapters.json                              # 全資料夾分組目錄設定檔
├── build-chapters.ps1                         # 自動掃描 .md 並更新 chapters.json 的腳本
├── README.md                                  # 四大主題總導覽
├── shared-notes.md                            # 共用附錄：出發點、白話名詞表、站上舊文盤點
│
├── 01-industry-playbooks/                     # 【主題 1】大廠與 AI Summit 實戰案例庫
│   ├── README.md
│   ├── spacex-grok-bot.md                     # SpaceX 11,000 PR & 0.5% 回滾率工程護欄
│   ├── anthropic-claude-code.md               # Anthropic / Claude Code 工程架構與 Cat Wu PM 迭代脈絡
│   ├── openai-codex.md                        # OpenAI Codex 非同步委派
│   ├── github-agent-hq.md                     # GitHub Agent HQ
│   ├── google-deepmind-agents.md              # Google / DeepMind（Antigravity、agy CLI 與 Jules）
│   ├── stripe-ramp-shopify.md                 # Stripe / Ramp / Shopify 平台工程
│   └── ai-summit-lead-engineers.md            # AI Summit 一線共識（12-Factor Agents / Cognition / Vercel）
│
├── 02-local-hardware-and-apps/                # 【主題 2】本機硬體裝置 → 應用 App 盤點
│   ├── README.md
│   ├── hardware-devices.md                    # RTX 3060 6GB / Mac mini / Mac Studio / DGX Spark
│   ├── local-llm-apps.md                      # Ollama / LM Studio / llama.cpp / vLLM / MLX
│   └── local-multimodal-apps.md               # Draw Things / ComfyUI / Forge / Whisper / TTS / OCR
│
├── 03-agent-frameworks-and-skills/            # 【主題 3】Agent 框架、Skill 規範與四大廠課程技能
│   ├── README.md
│   ├── agent-ecosystem.md                     # 寫程式派 vs. 全天候個人代理（OpenClaw / Hermes / Muse）
│   ├── workspace-and-skills.md                # AGENTS.md / CLAUDE.md / SKILL.md / Hooks / Subagents
│   └── official-courses-and-certs.md          # Google / Claude / OpenAI / GitHub 課程認證與五大核心技能
│
└── 04-ai-plans-tracker/                       # 【主題 4】AI 訂閱方案追蹤專頁
    ├── README.md
    ├── overview.md                            # 五大方案總覽、$20 混搭與 Colab 專區
    ├── claude.md                              # Anthropic Claude
    ├── openai-chatgpt.md                      # OpenAI / ChatGPT
    ├── gemini.md                              # Google Gemini & Colab
    ├── grok.md                                # xAI Grok & X Subscription
    └── perplexity.md                          # Perplexity AI
```

---

## 三、日後維護 SOP

1. **更新或新增文章**：直接編輯或新增任一資料夾內的 `.md` 檔；若新增或刪除檔案，執行 `powershell -ExecutionPolicy Bypass -File drafts/agentic-ai-notes/build-chapters.ps1` 更新 `chapters.json`，開啟根目錄 `mockup.html` 即可閱讀全部內容。
2. **新增大廠案例**：在 `01-industry-playbooks/` 新增一案一檔，並補進該資料夾 `README.md`。
3. **每次整理告一段落**：執行主題獨立 commit：
   ```powershell
   powershell -ExecutionPolicy Bypass -File drafts/commit-topic.ps1 -Topic agentic-ai-notes -Message "<這次做了什麼>"
   ```
