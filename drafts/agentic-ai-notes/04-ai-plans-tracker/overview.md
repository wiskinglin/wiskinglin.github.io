# 五大主流 AI 訂閱方案總覽（Free vs. $20 級距）

> **最後更新**：2026-12-10  
> **追蹤範圍**：Claude、ChatGPT、Gemini、Grok、Perplexity 的免費版與主力月費方案（約 $20/月級距），附 Google Colab 混搭指南。各家完整方案細項請直接點擊左側目錄或下方連結進入單獨章節。

---

## 一、五家主力訂閱一眼對照表

| 服務 | 主力月費 | 核心模型 | Agent / 寫程式工具 | 研究與知識工具 | 圖影多模態 | 額外生態福利 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **[Claude](./claude.md)** | **Pro**<br>$20/月（年繳 $17） | Opus / Sonnet / Haiku 5.5（共用額度池） | Claude Code（終端）<br>Claude Cowork（桌面）<br>Claude in Chrome | Research、擴充 Projects | 檔案、Artifacts、Slides（無原生影片） | Microsoft 365、Google Drive 整合 |
| **[ChatGPT](./openai-chatgpt.md)** | **Plus**<br>$20/月 | GPT-6 Sol（Instant 不扣額度池）＋ Thinking 推理 | 完整 Codex（Web / CLI / IDE / iOS、GitHub Review、Slack） | Deep Research、Projects、排程任務 | GPT Image 2.5 圖片生成（**Sora 影片已於 2026 年下線**） | 跨裝置同步與日常入口最成熟 |
| **[Gemini](./gemini.md)** | **Google AI Pro**<br>$19.99/月（台灣 NT$650） | Gemini 4 Neon / Hydrogen（100 萬 Token） | Google Antigravity 額度＋Colab CLI | Deep Research、Gemini Notebook（原 NotebookLM） | Imagen 4 圖片＋Flow / Veo 影片（1,000 點/月） | **每月 200 個 Colab 運算單元（可開 A100）**、**5 TB Google One**、Workspace AI、YouTube Premium Lite |
| **[Grok](./grok.md)** | **X Plus** $8/月<br>**X Premium** $30/月 | Grok 4.20–4.7（$30 含 Expert 模式） | $8 含基礎 Cursor；$30 解鎖 **Grok Bot**＋**Cursor Pro** | 即時網頁＋X 社群貼文雙軌檢索 | Imagine 2.0 圖片＋1.5 影片生成 | 綁定 X Premium / Premium+（藍勾勾、少廣告／無廣告） |
| **[Perplexity](./perplexity.md)** | **Pro**<br>$20/月（年繳 $17） | **可手動切換多家模型**（GPT / Claude / Gemini） | Comet AI 瀏覽器（解鎖高階模型與代理額度） | 完整 Deep Research、Pro Search、Labs | 檔案與圖片分析為主 | 可設定退出 AI 訓練 |

### 三個關鍵結論

- **打包價值最高**：**Google AI Pro（NT$650）**。一份月費直接包含 5 TB 空間、每月 200 個 Colab 運算單元（可跑 A100 GPU）、Notebook 升級、Veo 影音與 Antigravity。
- **寫程式與桌面代理最強**：**Claude Pro（Claude Code + Cowork）** 與 **ChatGPT Plus（Codex）**。兩家的 Agent 任務都會快速消耗 $20 的共用額度池，日常建議善用輕量／快速模式省額度。
- **沒有剛好 $20 檔位**：**Grok** 改為 The X Subscription，$8 Plus 不含 Grok Bot，完整代理＋Cursor Pro 門檻為 **$30/月（年繳 $25/月）**。

---

## 二、預算只買 1～2 份 $20，怎麼搭？

- **只買一份、求涵蓋面最廣**：選 **Google AI Pro（NT$650）**，一次補齊長上下文、影音、研究筆記、雲端空間與 Colab GPU 算力。
- **主力寫程式或桌面檔案自動化**：選 **Claude Pro（$20）** 或 **ChatGPT Plus（$20）**；偏好終端機＋本機檔案整理選 Claude，偏好雲端沙盒非同步派工＋手機看 diff 選 ChatGPT Codex。
- **主力查資料、寫產業研究、不想綁單一模型商**：選 **Perplexity Pro（$20）**，穩定附來源引用且可自由切換各家模型。
- **重度 X 使用者＋想一筆帳單打包 Cursor Pro**：評估 **X Premium（$30）**。

---

## 三、Google Colab 混搭指南（補本機顯存缺口）

對手上只有 **RTX 3060 6GB**、又已訂閱 **Google AI Pro（每月 200 個 Colab 運算單元）** 的使用者而言，Colab 等於免買 15 萬本機硬體就能隨開隨用的雲端 A100 80GB 實驗室。

### 1. Colab＋Gemini 適合跑什麼？
1. **雲端資料分析**：直接丟 CSV / Excel / PDF，由內建 Gemini Data Science Agent 自動寫 Pandas 與繪圖程式、報錯時一鍵看 Diff 修正。
2. **大顯存模型實驗**：200 CU 約可支撐 A100 80GB 數十小時，適合測試開源模型、LoRA 微調、ComfyUI 批次生圖或大檔 Whisper 轉錄。
3. **終端機遠端派工**：透過官方 `google-colab-cli`，讓本機的 Antigravity 或 Claude Code 直接把重算力腳本丟上 Colab GPU 跑完再抓回結果。

### 2. Claude 搭配 Google Colab 的兩種做法

| 做法 | 運作方式 | 計費來源 | 適用情境 |
| :--- | :--- | :--- | :--- |
| **Colab 內呼叫 Anthropic API** | 在 Notebook 安裝 `anthropic` SDK，透過 Colab Secrets 讀取 `ANTHROPIC_API_KEY` | Anthropic API 獨立計費（不扣 Pro 額度） | 批次資料清洗、對資料集跑自動化推論 |
| **Claude 網頁版直讀 Drive `.ipynb`** | 在 `claude.ai` 開啟 Google Drive 連接器，直接選取 `Colab Notebooks/` 裡的 `.ipynb` | 使用 Claude 訂閱額度（免另付 API 費） | 幫整份 Notebook 找 Bug、重構、補註解或寫分析報告 |

```python
# Colab 呼叫 Claude API 最小範例（金鑰請存在左側 Secrets，勿寫死在程式裡）
!pip install -q anthropic

from google.colab import userdata
from anthropic import Anthropic

client = Anthropic(api_key=userdata.get("ANTHROPIC_API_KEY"))
msg = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=1024,
    messages=[{"role": "user", "content": "請檢查這段 pandas 前處理有無記憶體漏失。"}],
)
print(msg.content[0].text)
```

---

## 四、更新紀錄（Changelog）

| 更新日期 | 異動摘要 |
| :--- | :--- |
| **2026-12-10** | 1. 修正 ChatGPT Plus 表格誤列 Sora 之舊資料（Sora 已於 2026 年下線）。<br>2. 瘦身總覽頁、移除與五家分章重複之長段落與未填佔位符，改以電子書多章結構維護。 |
| **2026-12-08** | 建立五家 AI 訂閱追蹤初版，補入 Google AI Pro 內含 200 個 Colab 運算單元與 Claude 串接方式。 |


---

## 參考資料（官方來源）

- **[官方方案頁]** Anthropic Claude — [claude.com/pricing](https://claude.com/pricing)
- **[官方方案頁]** OpenAI ChatGPT — [chatgpt.com/pricing](https://chatgpt.com/pricing) ｜ [Sora 停用公告](https://sora.chatgpt.com/sunset)
- **[官方方案頁]** Google AI 訂閱 — [gemini.google/subscriptions](https://gemini.google/subscriptions/) ｜ [Google Colab](https://colab.research.google.com) ｜ [Google Colab CLI](https://github.com/googlecolab/google-colab-cli)
- **[官方方案頁]** xAI Grok / The X Subscription — [grok.com/pricing](https://grok.com/pricing)
- **[官方方案頁]** Perplexity AI — [perplexity.ai](https://www.perplexity.ai/)
- **[官方 SDK]** Anthropic Python SDK（Colab 串接用）— [pypi.org/project/anthropic](https://pypi.org/project/anthropic/)
