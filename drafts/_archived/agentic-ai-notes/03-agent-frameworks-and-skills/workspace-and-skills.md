# 主流 AI Agent 工作資料夾規範與 Skill 標準盤點

> **整理日期**：2026-12-10
> **所屬主題**：主題 3｜Agent 框架、工作資料夾規範與 Skill 應用
> **核心觀察**：以前是打開聊天室貼 Prompt；現在主流 AI Agent 都已收斂到同一個設計——**把規則、技能、記憶與防呆全部寫進工作資料夾的 Markdown 與設定檔裡**。

---

## 一、為什麼各家都在定義「工作資料夾規範」？

當你開始把真實專案交給 AI Agent 動手做（就像我們現在這個 KLIO 網站資料夾有 `AGENTS.md`、各主題 `drafts/`、以及各種 `SKILL.md`），很快會遇到三個痛點：
1. **每次開新對話都要重講一遍規矩** → 所以需要 **專案規範檔（Instructions / Rules）**。
2. **複雜的多步驟 SOP 全部塞進系統提示詞會爆 Token、分散注意力** → 所以需要 **按需載入的技能包（Skills / `SKILL.md`）**。
3. **文字規定 AI 還是會忘記或偷懶** → 所以需要 **確定性護欄（Hooks / Lint / 腳本）與隔離子代理（Subagents）**。

---

## 二、2026 兩大跨平台開放標準（不再被單一工具綁死）

過去每家工具各搞一套規則檔，團隊混用就會出現「**規則漂移（Rule Drift）**」。截至 2026 年，業界已快速收斂出兩大跨平台標準：

| 標準檔案 | 白話定位 | 解決什麼問題？ | 載入時機與機制 | 支援廠商 |
| :--- | :--- | :--- | :--- | :--- |
| **`AGENTS.md`** | **給 AI 看的 `README.md`** | 專案架構、建置／測試指令、程式碼風格、絕對不可碰的禁區。作為跨工具的**單一真相源（SSOT）**。 | 對話啟動時載入；支援子資料夾覆蓋（越靠近目標檔案的優先權越高）。 | OpenAI Codex、Claude Code、Cursor、GitHub Copilot、Antigravity、Gemini CLI |
| **`SKILL.md`**<br>*(Agent Skills 開放標準，`agentskills.io`)* | **AI 的「SOP 技能包 / npm 套件」** | 把重複且多步驟的專業任務（例如：發版檢查、UX 審查、資料轉換、固定簡報流程）封裝成一個資料夾（`SKILL.md`＋附帶腳本與範本）。 | **漸進式揭露（Progressive Disclosure）**：平時只讀 YAML 標頭的 `name` 與 `description`（極省 Token），任務匹配時才把完整步驟載入。 | 由 Anthropic 首創並開源；Claude Code、OpenAI Codex、Cursor、GitHub Copilot、Antigravity、Hermes Agent 皆已支援 |

---

## 三、各家 AI 開發廠商的官方資料夾規格對照

### 1. 寫程式派（Coding Agents / AI IDEs）

| 廠商 / 工具 | 專案規則檔（每次常駐） | 範圍／條件規則（按路徑載入） | 技能套件（按任務載入） | 確定性護欄 / 子代理 |
| :--- | :--- | :--- | :--- | :--- |
| **Anthropic**<br>Claude Code | `CLAUDE.md`（建議 ≤ 200 行；實務常引用 `AGENTS.md`） | `.claude/rules/*.md`（可指定 `paths` 只在改特定資料夾時載入） | `.claude/skills/<name>/SKILL.md`（可附 `scripts/` 與參考檔） | **Hooks**（`.claude/settings.json`，在 `PreToolUse` / `PostToolUse` 等生命週期跑硬腳本，零幻覺）＋ **Subagents**（`.claude/agents/*.md`，獨立視窗與限縮工具權限） |
| **OpenAI**<br>Codex / CLI | `AGENTS.md`（支援分層繼承：全域 `~/.codex/config.toml` → 根目錄 → 子資料夾 → `AGENTS.override.md`） | 透過子資料夾 `AGENTS.md` 就近覆蓋 | 支援 `SKILL.md` 開放標準，內建 `$skill-installer` 與 `openai/skills` 套件庫 | 預設在**無網路沙盒**執行 Skill 內附腳本，防止 Prompt Injection 與供應鏈風險 |
| **Cursor** | 支援讀取 `AGENTS.md` | **`.cursor/rules/*.mdc`**（已取代舊版單一 `.cursorrules`；支援 `globs` 檔案過濾與 Always / Auto Attached 模式） | 支援 `SKILL.md` 與跨工具技能生態 | 可搭配專案 Lint / 測試與雲端 Background Agents |
| **GitHub**<br>Copilot / Agent HQ | `.github/copilot-instructions.md`（並逐步相容 `AGENTS.md`） | 路徑級指令與倉庫層級設定 | 支援 `SKILL.md` 與 **Agentic Workflows**（用 Markdown 寫自動化工作流，跑在 GitHub Actions） | 跑在 **GitHub Actions 雲端沙盒**，自動過 CI 與安全掃描才開 PR |
| **Google**<br>Antigravity | 支援專案 `AGENTS.md` 與全域／工作區 Rules | 依工作區與規則作用域載入 | 原生支援 **`SKILL.md`** 技能資料夾＋ **Plugin 套件化**（把 Skills、Rules、MCP、Hooks 打包成單一插件） | 內建 **Subagents**（如 `research`、`browser`）與瀏覽器即時視覺驗證 |

### 2. 全天候個人代理派（24/7 Personal Agents）

把同一套「資料夾即大腦」的設計搬出寫程式，用來管理個人生活與長期助理：

| 廠商 / 工具 | 資料夾核心檔案設計 | 特色與設計哲學 |
| :--- | :--- | :--- |
| **OpenClaw**（開源自架） | `SOUL.md`（人格與價值觀）<br>`USER.md`（關於你的偏好）<br>`MEMORY.md`（長期記憶） | 把代理的人格與記憶全部純文字化存在本機資料夾，24 小時掛在 Mac mini 上透過 LINE / Telegram / WhatsApp 遙控。 |
| **Hermes Agent**（Nous Research 開源） | `MEMORY.md`＋會自我長大的 `skills/` | **閉環自我學習**：做完一次複雜任務後，Agent 會自己總結解法寫成新的 `SKILL.md` 存起來，下次直接複用。 |
| **Meta Muse**（大廠託管） | 封裝在 **Muse Secure VM**（每位用戶一台隔離雲端 Linux）內 | 不要求一般用戶自己維護資料夾，改由 **Sentinel** 安全監控層在寄信、付款等高風險動作前強制攔截確認。 |

---

## 四、實戰範例：我們現在這個 KLIO 工作資料夾就是標準示範

可以直接拿我們維護 KLIO 網站的真實結構當作活教材，一眼就能看懂抽象規格在現實中長什麼樣子：

```text
wiskinglin.github.io/
├── AGENTS.md                         # 專案總規範（一個主題一個 commit、Mockup 優先、手機 390px 檢查）
├── drafts/
│   ├── commit-topic.ps1              # 確定性護欄腳本（強制只 commit 單一主題、禁止在 main 上執行）
│   └── agentic-ai-notes/             # 單一主題工作區（草稿、追蹤表、規格筆記）
└── (~/.gemini/config/skills/)        # 全域可重用技能包（如 /push、design-taste-frontend、ux-reviewer 的 SKILL.md）
```

> **關鍵洞見**：當你把規則寫成 `AGENTS.md`、把重複流程封裝成 `SKILL.md`、把防呆寫成 `commit-topic.ps1` 腳本之後，**底層今天用 Antigravity、明天換 Claude Code 或 Codex，整個工作流幾乎不用重練**。這就是「模型會一直進版，但工作台（Harness）屬於你自己」的具體落實。

---

## 五、寫給一般人的「最小可行資料夾配置」（多工具防漂移）

如果不想維護三四套重複的設定檔，目前最務實的 **SSOT（單一真相源）** 做法：
1. **根目錄放一份 `AGENTS.md`**（控制在 100–200 行內）：只寫建置／測試指令、目錄慣例、絕對禁區。
2. **真的需要特定工具時，只寫薄薄一層轉接**：例如 `CLAUDE.md` 直接寫「請先閱讀並遵守 `AGENTS.md`」，只在裡面補 Claude 專屬細節；Cursor 只在 `.cursor/rules/*.mdc` 補特定副檔名的 `globs` 規則。
3. **重複做三次以上的事，就抽成一個 `SKILL.md`**：讓 AI 照 SOP 跑，同時靠漸進式揭露省下 $20 方案的珍貴額度。
4. **AI 犯過兩次以上的錯，改寫成腳本或 Lint**：不要再往規則檔裡加「拜託一定要記得…」的長文。


---

## 參考資料（官方來源）

- **[開放標準]** AGENTS.md 開放規範 — [https://agents.md/](https://agents.md/)
- **[開放標準]** Agent Skills（`SKILL.md`）開放規範 — [https://agentskills.io/](https://agentskills.io/)
- **[官方文件]** Anthropic Claude Code（`CLAUDE.md` / Rules / Skills / Hooks / Subagents）— [https://code.claude.com/docs](https://code.claude.com/docs)
- **[官方文件]** OpenAI Codex（`AGENTS.md` / Skills / Security）— [AGENTS.md 指南](https://developers.openai.com/codex/guides/agents-md) ｜ [Codex Skills](https://developers.openai.com/codex/skills) ｜ [Codex Security](https://developers.openai.com/codex/security)
- **[官方文件]** Cursor Rules（`.cursor/rules/*.mdc`）— [https://cursor.com/docs/context/rules](https://cursor.com/docs/context/rules)
- **[官方文件]** GitHub Copilot 自訂指令 — [https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot](https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot)
- **[官方文件]** Google Antigravity 客製化指南 — [https://antigravity.google/docs/getting-started](https://antigravity.google/docs/getting-started)
