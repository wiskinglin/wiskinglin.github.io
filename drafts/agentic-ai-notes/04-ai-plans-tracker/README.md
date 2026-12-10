# 主題 4：五大主流 AI 訂閱方案追蹤專頁（Markdown 動態電子書架構）

> **最後更新**：2026-12-10
> **本資料夾定位**：集中所有雲端 AI 平台的 **Free vs. 付費訂閱方案、額度機制、核心功能與 Google Colab 混搭實務**，由上一層的 **Markdown 動態電子書閱讀器**（[../mockup.html](../mockup.html)）統一讀取呈現。

---

## 一、如何持續更新（極簡 SOP）

1. **更新某一家方案**：直接編輯對應的 `.md` 檔（例如 `claude.md`、`gemini.md`），並同步更新 `overview.md` 總表與 Changelog。
2. **新增一家新平台**：把新的 `<platform>.md` 放進本資料夾，執行上一層的 `build-chapters.ps1`（或編輯 [../chapters.json](../chapters.json)），**完全不用改 `mockup.html` 程式碼**。
3. **預覽閱讀器**：透過 GitHub Pages 或本機靜態伺服器（如 `python -m http.server 8000`）開啟 `drafts/agentic-ai-notes/mockup.html`。

---

## 二、檔案清單

| 檔案 | 用途 |
| :--- | :--- |
| [../mockup.html](../mockup.html) | **Markdown 動態電子書閱讀器**（位於上一層，統一閱讀所有主題與本區 `.md`） |
| [../chapters.json](../chapters.json) | 全資料夾章節目錄設定檔 |
| [overview.md](./overview.md) | 五大 AI 方案橫向比較總表、$20 預算混搭建議、Google Colab 專區與更新紀錄 |
| [claude.md](./claude.md) | Anthropic Claude（Free / Pro / Max / Ultra、共用額度池、Colab 串接） |
| [openai-chatgpt.md](./openai-chatgpt.md) | OpenAI ChatGPT（Free / Plus / Pro、GPT-6、Codex、Deep Research） |
| [gemini.md](./gemini.md) | Google Gemini（Free / AI Pro NT$650 / Ultra、Antigravity、Notebook、Colab 200 CU） |
| [grok.md](./grok.md) | xAI Grok（Free / Plus $8 / Premium $30＋Cursor Pro、Grok Bot） |
| [perplexity.md](./perplexity.md) | Perplexity AI（Free / Pro / Max、多模型切換、Deep Research、Comet） |
