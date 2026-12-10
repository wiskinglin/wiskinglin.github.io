# OpenAI Codex：把寫程式從即時對話變成非同步委派

早期的 AI 寫程式體驗高度綁定在編輯器裡：你敲幾行字，它補全後面半段；或者你在側邊欄問問題，盯著游標一行行輸出。OpenAI 推出的新一代 Codex 試圖打破這種「必須坐在螢幕前監工」的同步節奏，把開發流程往非同步委派（Async Delegation）推進。

Codex 的核心運轉在預先載入專案程式碼庫的隔離雲端容器裡。當你指派一項重構、修 Bug、補寫單元測試或實作新功能時，它不會只給你一段貼回去還要自己修的程式碼，而是在背景沙盒裡自己讀檔、修改、跑測試、看報錯並反覆除錯。整個過程可能持續十幾分鐘，你完全可以去處理別的工作，甚至關上筆電，等到任務結束後再回來審閱乾淨的變更差異（Diff）與完整的測試執行紀錄。

這套模式同時打通了雲端網頁、開源終端機 CLI、主流 IDE 擴充套件與手機端 App，讓「派工」與「驗收」不再受限於單一裝置。到了團隊協作層，開發者可以直接在 GitHub Pull Request 底下留言 `@codex review` 或 `@codex security review`，由它對照程式碼變動與專案的 `AGENTS.md` 規範抓出高風險問題，也能透過 GitHub Actions 把這套審查接進既有的 CI 管線。當寫程式代理開始擁有獨立沙盒與完整的執行迴圈，工程師的角色也就從逐行敲碼，逐漸轉變為拆解任務與把關交付品質。

## 延伸閱讀

- [OpenAI — Introducing Codex](https://openai.com/index/introducing-codex/)
- [OpenAI Codex 開發者文件](https://developers.openai.com/codex)
- [Codex CLI 開源儲存庫](https://github.com/openai/codex)
