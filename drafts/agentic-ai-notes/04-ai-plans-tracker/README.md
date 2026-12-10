# 主題 4：五大主流 AI 訂閱方案追蹤專頁（Markdown 動態電子書架構）

> **最後更新**：2026-12-10
> **本資料夾定位**：集中所有雲端 AI 平台的 **Free vs. 付費訂閱方案、額度機制、核心功能與 Google Colab 混搭實務**，並內建仿 `tools/ebook.html` 的 **Markdown 動態電子書閱讀器**（[mockup.html](./mockup.html)），日後只要直接更新 `.md` 檔，閱讀器就會自動呈現最新內容。

---

## 一、如何持續更新（極簡 SOP）

1. **更新某一家方案**：直接編輯對應的 `.md` 檔（例如 `claude.md`、`gemini.md`），並同步更新 `overview.md` 總表與 Changelog。
2. **新增一家新平台**：把新的 `<platform>.md` 放進本資料夾，在 [chapters.json](./chapters.json) 的 `chapters` 陣列加一筆設定即可，**完全不用改 `mockup.html` 程式碼**。
3. **預覽閱讀器**：透過 GitHub Pages 或本機靜態伺服器（如 `python -m http.server 8000`）開啟 `drafts/agentic-ai-notes/04-ai-plans-tracker/mockup.html`。

---

## 二、檔案清單

| 檔案 | 用途 |
| :--- | :--- |
| [mockup.html](./mockup.html) | **Markdown 動態電子書閱讀器**（支援側邊欄目錄、淺色／護眼／深色主題、字體縮放、手機 RWD 表格橫向捲動、上一章／下一章與 URL Hash 分享） |
| [chapters.json](./chapters.json) | 電子書章節清單設定檔（控制側邊欄順序、標籤與對應 `.md` 檔名） |
| [overview.md](./overview.md) | 五大 AI 方案橫向比較總表、\$20 預算混搭建議、Google Colab 專區與更新紀錄 |
| [claude.md](./claude.md) | Anthropic Claude（Free / Pro / Max / Ultra、共用額度池、Colab 串接） |
| [openai-chatgpt.md](./openai-chatgpt.md) | OpenAI ChatGPT（Free / Plus / Pro、GPT-6、Codex、Deep Research） |
| [gemini.md](./gemini.md) | Google Gemini（Free / AI Pro NT\$650 / Ultra、Antigravity、Notebook、Colab 200 CU） |
| [grok.md](./grok.md) | xAI Grok（Free / Plus \$8 / Premium \$30＋Cursor Pro、Grok Bot） |
| [perplexity.md](./perplexity.md) | Perplexity AI（Free / Pro / Max、多模型切換、Deep Research、Comet） |
