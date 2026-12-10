# 工作資料夾規範與 Skill 標準：讓規則跨工具不漂移

當你開始把真實專案交給 AI 代理動手修改，很快就會撞上三個日常痛點：每次開新對話都得重講一遍專案規矩；把冗長的操作手冊全塞進系統提示詞既燒額度又分散模型注意力；而寫在純文字裡的提醒，模型跑久了還是會忘記或偷懶。

過去每家工具各立門戶，團隊裡只要有人換用另一套編輯器，就會出現嚴重的「規則漂移」——明明改了這套工具的規範，另一套代理卻完全不知情。到了 2026 年，整個產業迅速收斂出兩項互補的跨平台開放標準，徹底把「專案知識」從特定廠商解耦出來。

第一項標準是 **`AGENTS.md`**，你可以把它理解成專門給 AI 看的 `README.md`。它採用純 Markdown 格式、沒有任何廠商專屬語法，用來寫明專案架構、建置與測試指令、風格慣例與不可逾越的紅線。它支援根目錄全域規範搭配子目錄就近覆蓋，越靠近當前修改檔案的層級優先權越高。如今無論是 OpenAI Codex、Claude Code、Cursor、GitHub Copilot 還是 Google Antigravity，都已原生支援或相容讀取。

第二項標準是由 Anthropic 發起並開源的 **`SKILL.md`（agentskills.io）**，它像是給 AI 用的標準化 SOP 套件。凡是重複且多步驟的專業流程（例如發版前檢查、體驗審查、固定格式轉換），都能封裝成一個包含 `SKILL.md` 與附帶腳本、範本的獨立資料夾。為了不讓幾十個技能撐爆上下文，所有相容代理統一採用「三層漸進式揭露」：啟動時只讀每個技能檔頭極精簡的名稱與描述（每個約百來個 Token）；確認當前任務命中後，才展開正文步驟；真正執行到特定環節時，才按需讀取參考文件或跑腳本。

各家廠商在相容這兩項標準之餘，也各自補上了深化機制：Claude Code 透過 `settings.json` 的生命週期 Hooks 讓檢查腳本零幻覺強制觸發，並用獨立視窗的 Subagents 隔離雜訊；OpenAI Codex 預設在無網路沙盒內執行技能附帶腳本，防堵供應鏈風險；Cursor 提供 `.cursor/rules/*.mdc` 依副檔名動態掛載；Google Antigravity 則把 Skills、Rules、MCP 與 Hooks 進一步打包成可一鍵啟停的 Plugin。

如果團隊或個人同時混用兩三套工具，最務實的治理方式只需要守住四條原則：

第一，把根目錄的 `AGENTS.md` 當作唯一真相源，篇幅精簡控制在一兩百行以內；若某套工具需要專屬設定檔（如 `CLAUDE.md` 或 `.github/copilot-instructions.md`），只留薄薄一層轉接，開頭明寫「先遵守 `AGENTS.md`」，絕不在多個檔案複製貼上同一段規矩。第二，只在特定子目錄才用得到的規則，就下放到子目錄或條件規則裡，避免汙染無關任務。第三，任何重複做三次以上的多步驟程序，直接抽成 `SKILL.md`，靠按需載入節省額度。第四，只要 AI 犯過兩次以上的硬性錯誤，就別再寫長篇文字苦口婆心勸說，直接改成 Linter、Git Hooks 或自動化檢查腳本，讓電腦免費攔截。

一旦把規範、技能與防呆都沉澱進工作資料夾，底層今天換這家模型、明天換那家代理，你累積的工作流幾乎不必重練——模型會不斷換代，但這套工作台永遠屬於你自己。

## 延伸閱讀

- [AGENTS.md 開放規範](https://agents.md/) ｜ [Agent Skills (SKILL.md) 開放標準](https://agentskills.io/)
- [Anthropic Claude Code 文件](https://code.claude.com/docs) ｜ [OpenAI Codex Skills 指南](https://developers.openai.com/codex/skills)
- [Google Antigravity 開發文件](https://antigravity.google/docs/getting-started)
