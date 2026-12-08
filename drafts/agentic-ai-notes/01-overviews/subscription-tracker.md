# 主流 AI 訂閱方案定期追蹤表（Claude / ChatGPT / Gemini / Grok / Perplexity）

> **最後更新**：2026-12-08
> **追蹤範圍**：五大主流 AI 服務的 **Free（免費方案）** vs. **基礎訂閱方案（約 \$20/月級距）**，附註高階方案作為參考。
> **用途**：長期追蹤各家模型、Agent 工具、多模態與生態大禮包的演進，作為 [README.md](../README.md)、[draft.md](../draft.md) 與後續文章的即時依據。

---

## 一、五家「基礎訂閱（約 \$20/月）」一眼對照表

| 服務 | 基礎付費方案與月費 | 核心模型解鎖 | Agent / 寫程式工具 | 研究與知識工具 | 圖影多模態 | 額外生態福利 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Claude** | **Pro**<br>\$20/月（年繳 \$17） | 解鎖 **Opus**＋Sonnet / Haiku（用量 ≥ 5× 免費版） | **Claude Code**（終端寫程式）<br>**Claude Cowork**（桌面自主代理）<br>Claude in Chrome | Research、無限 Projects（免費版限 5 個） | 基礎檔案／Artifacts／設計生成（無原生影片生成） | Microsoft 365 整合 |
| **ChatGPT** | **Plus**<br>\$20/月 | 進階推理模型（如 **GPT-6 Sol**）、優先速度 | **完整 Codex**（Web / CLI / IDE / iOS、GitHub Review、Slack 整合） | 擴充 **Deep Research**、Custom GPTs、Projects、排程任務 | 進階圖片生成＋**Sora** 影片生成優先權 | 跨平台桌面／行動端體驗最完整 |
| **Gemini** | **Google AI Pro**<br>\$19.99/月（台灣 NT\$650） | **Gemini 4**（Neon / Argon）、3.1 Pro、100 萬 Token 上下文（約 4× 免費版） | **Google Antigravity** 平台額度（可選 Gemini 4 與 Claude）＋**Colab CLI** | **Deep Research**＋**Gemini Notebook（原 NotebookLM）** 升級版 | 圖片生成＋**Veo** 影片生成與 Flow 點數 | **每月 200 個 Google Colab 運算單元（可開 A100 GPU）**＋**5 TB Google One**（可 5 人共享）＋Workspace AI 側邊欄 |
| **Grok** | **X Plus** \$8/月<br>**X Premium** \$30/月（原 SuperGrok） | 最新 Grok 模型；\$30 含 Expert 模式（4× Plus 用量） | \$8 含基礎 Cursor 整合；\$30 解鎖 **Grok Bot / Cloud Agents**＋Cursor Pro 權益 | 即時網頁＋X（Twitter）貼文搜尋 | \$30 含完整圖片（Imagine）與影片生成 | 綁定 X Premium / Premium+（藍勾勾、少廣告／幾乎無廣告） |
| **Perplexity** | **Pro**<br>\$20/月（年繳 \$17） | **可手動切換多家頂級模型**（GPT / Claude / Gemini） | **Comet AI 瀏覽器**（免費下載，Pro 帳號解鎖高階模型與代理額度） | 完整 **Deep Research**、大量 Pro Search、**Labs**（產報告／表格／應用） | 檔案與圖片分析為主 | 可設定**退出 AI 訓練**（隱私保護） |

> 💡 **快速觀察（2026-12）**：
> - **生態大禮包 CP 值最高**：**Google AI Pro（NT\$650）**，一份月費包辦 Antigravity（含跨家模型選項）、NotebookLM 升級、圖影生成、Workspace 與 5 TB 空間。
> - **寫程式與桌面自動化最強**：**Claude Pro（Claude Code + Cowork）** 與 **ChatGPT Plus（Codex）**，但兩者的 Agent 功能都會大幅加速消耗 \$20 方案的額度。
> - **沒有剛好 \$20 檔位**：**Grok** 改採 X 整合訂閱，要拿到完整 Agent（Grok Bot）需上到 **\$30/月**。

---

## 二、各家詳細盤點（Free vs. 基礎訂閱）

### 1. Claude（Anthropic）

* **方案價格**：Free（\$0）／ **Pro（\$20/月，年繳 \$17/月）** ／ 高階參考：Max / Ultra
* **免費方案（Free）**：
  * 模型：僅提供 Sonnet 與 Haiku（無旗艦 Opus）。
  * 額度與功能：依尖峰流量浮動限制；支援網頁搜尋、檔案建立、程式執行、基礎 Artifacts、Connectors；**Projects 上限 5 個**。
  * ❌ 不包含 Claude Code、Claude Cowork。
* **基礎訂閱（Pro｜\$20/月）**：
  * 模型與額度：解鎖旗艦 **Opus**；整體用量至少為免費版 **5 倍**（採 5 小時滾動視窗＋每週上限）；**Projects 無上限**。
  * **Agent 工具**：解鎖 **Claude Code**（終端機讀專案、改檔、跑測試、Git 流程）與 **Claude Cowork**（桌面自主知識工作代理，可截圖、整理本機檔案、派子代理、排程任務）。
  * 其他工具：Research、Claude in Chrome、Microsoft 365 整合、**Google Drive 整合**（可直接匯入雲端硬碟裡的 Google Colab `.ipynb` 筆記本分析程式碼與輸出）。
* **⚠️ 注意事項**：Claude Code 與 Claude Cowork 與一般聊天**共用同一個額度池**，且 Agent 多步推理的 Token 消耗速度約為一般聊天的 **5～20 倍**，重度使用容易撞 5 小時／每週上限。
* **個人體感與備註**：`[待補充]`

---

### 2. ChatGPT（OpenAI）

* **方案價格**：Free（\$0）／ **Plus（\$20/月）** ／ 高階參考：Pro（\$100–\$200/月起）
* **免費方案（Free）**：
  * 模型：日常標準模型（如 GPT-6 Luna），尖峰時段可能降速。
  * 功能：基礎圖片生成（嚴格每日／每月上限）、有限的檔案上傳與資料分析、極度受限的 Deep Research、極簡 Codex（僅限輕量任務）、可使用他人建立的公開 GPTs。
* **基礎訂閱（Plus｜\$20/月）**：
  * 模型與額度：解鎖進階推理／思考模型（如 GPT-6 Sol）、優先回應速度、更大上下文與檔案處理能力。
  * **Agent 工具**：解鎖 **完整 Codex**（跨 Web、CLI、IDE 外掛、iOS），支援多工作階段、雲端整合（自動 GitHub Code Review、Slack 整合），額度定位為「每週數次專注開發」。
  * 研究與創作：擴充 **Deep Research** 額度、進階圖片生成、**Sora 影片生成**優先權、可自建 Custom GPTs、Projects 與排程任務。
* **⚠️ 注意事項**：若要整天連續跑雲端 Codex 或大量 Deep Research，\$20 Plus 仍會撞上限，重度開發會被迫看 \$100+ Pro。
* **個人體感與備註**：`[待補充]`

---

### 3. Gemini（Google AI Pro）

* **方案價格**：Free（\$0）／ **Google AI Pro（\$19.99/月，台灣 NT\$650/月）** ／ 高階參考：Google AI Ultra
* **免費方案（Free）**：
  * 模型：基礎模型（如 Flash-Lite），基本用量限制。
  * 功能：基礎對話、基本圖片生成、基礎版 NotebookLM（筆記本與來源數量上限較低）。
  * ❌ 無 Antigravity 付費額度、無 Workspace AI 側邊欄、無 5 TB 空間。
* **基礎訂閱（Google AI Pro｜NT\$650/月）**：
  * 模型與額度：解鎖 **Gemini 4 系列（Neon / Argon 等）** 與 3.1 Pro、最高 **100 萬 Token** 上下文、用量約為免費版 4 倍。
  * **Agent 工具**：包含 **Google Antigravity** 平台額度（支援多步驟自主代理，且平台內可選 Gemini 4 與 Anthropic Claude Sonnet / Opus 等模型）。
  * **研究與知識**：支援 **Deep Research**；**Gemini Notebook（原 NotebookLM）** 大幅升級（最高 500 本筆記本、每本 300 來源，以及更高的音訊／影片概覽生成額度）。
  * **多模態創作**：進階圖片生成＋**Veo 影片生成**與 Google Flow 點數。
  * **雲端 GPU 算力（Google Colab）**：直接內含 **每月 200 個 Colab 運算單元（Compute Units, CCUs）**，免另外買 Colab Pro 即可開啟 **NVIDIA A100 80GB** 等高階雲端 GPU／TPU；Colab 介面內建 Gemini 協助寫 Python、除錯與生文件，並支援透過 **Colab CLI** 讓 Antigravity / Claude Code 等終端代理遠端調用雲端 GPU。
  * **生態大禮包**：Gmail / Docs / Sheets / Slides 內建 AI 側邊欄＋**5 TB Google One 雲端空間**（最多 5 位家庭成員共享）。
* **個人體感與備註**：目前個人已訂閱此方案，整合度極高（NotebookLM + 圖影 + Deep Research + Antigravity 多模型選項 + 每月 200 Colab GPU 點數，剛好補足本機雙 RTX 3060 6GB 顯存不足的缺口）。

---

### 4. Grok（xAI / The X Subscription）

* **方案價格**：Free（\$0）／ **Plus（\$8/月）** ／ **Premium（\$30/月，原 SuperGrok 繼任方案）** ／ 高階參考：Super（\$100/月）、Ultra（\$200/月）
* **免費方案（Free）**：
  * 入口與模型：`grok.com` 與行動 App 基礎對話、即時網頁＋X 社群搜尋、有限每日額度。
  * 功能：基礎圖片生成（`Imagine`）、基礎寫程式工具（`Grok Build`）。
  * ❌ 不包含 Grok Bot 與雲端代理。
* **基礎付費方案（xAI 已將 SuperGrok 整併為 The X Subscription，分兩檔）**：
  * **Plus（\$8/月）**：基礎共享額度池、最新 Grok 模型、基礎 Cursor 寫程式整合額度、X 藍勾勾與較少廣告（**不含 Grok Bot**）。
  * **Premium（\$30/月，實質對標其他家 Pro＋X 權益）**：用量為 Plus 的 **4 倍**、Expert 模式、完整圖片與影片生成、解鎖 **Grok Bot & Cloud Agents**（自主代理、程式碼託管與自動化）、**Cursor Pro 相關權益**，並附帶 X Premium+（幾乎無廣告、優先帳號與回覆加權）。
* **⚠️ 注意事項**：沒有剛好 \$20/月的純 AI 檔位；若想體驗 SpaceX/xAI 同源的 Grok Bot，門檻是 \$30/月。
* **個人體感與備註**：`[待補充]`

---

### 5. Perplexity

* **方案價格**：Free（\$0）／ **Pro（\$20/月，年繳 \$17/月，\$200/年）** ／ 高階參考：Max（\$200/月）
* **免費方案（Free）**：
  * 搜尋與模型：一般聯網問答（附可點擊來源）；**Pro Search 每日約限 3 次**；僅使用預設自動選用模型。
  * 限制：Deep Research 極度受限或幾乎不可用；檔案上傳受限；無 Labs 進階生成。
  * **Comet 瀏覽器**：Perplexity 自家 AI 瀏覽器（Chromium 核心）已開放**免費下載使用**，但內建模型與代理能力受限於免費帳號額度。
* **基礎訂閱（Pro｜\$20/月）**：
  * 模型與搜尋：Pro Search 額度大幅放寬；**可手動切換多家頂級模型**（OpenAI GPT、Anthropic Claude、Google Gemini）。
  * **研究與生成**：完整支援 **Deep Research**（多步驟長篇交叉查證報告）、**Labs**（直接產出報告、表格與簡易應用）、更大容量檔案與圖片上傳分析。
  * **瀏覽器與隱私**：在 **Comet 瀏覽器**內可調用高階模型與進階代理功能；可手動開啟**退出 AI 訓練**。
* **個人體感與備註**：`[待補充]`

---

## 三、如果預算只買 1～2 份 \$20，怎麼搭配？

* **只買一份、要最全能（影音＋研究＋空間＋寫扣）**：**Google AI Pro（NT\$650）**。因為它把 5 TB 空間、NotebookLM、Veo 影片跟 Antigravity（還帶跨家模型）全包在一起，單一帳號覆蓋面最廣。
* **主力重度寫程式／自動化工作流**：**Claude Pro（\$20）** 或 **ChatGPT Plus（\$20）**。兩家在終端代理（Claude Code vs. Codex）與桌面自動化（Claude Cowork）各有優勢，但都受限於 \$20 額度池。
* **主力查資料、做產業研究、不綁單一模型商**：**Perplexity Pro（\$20）**，特別適合需要穩定引用來源＋可切換多家模型的知識工作。
* **重度 X 用戶＋想玩 Grok Bot / Cursor 打包**：評估 **X Premium（\$30）**。

---

## 四、Google Colab 專區：可以拿來做什麼？怎麼混搭 Gemini 與 Claude？

> **為什麼這很重要**：對手上只有 **RTX 3060 6GB**、又已訂閱 **Google AI Pro（每月送 200 個 Colab 運算單元）** 的人來說，Colab 等於「**免買 15 萬本機硬體，就能隨開隨用的雲端 A100 80GB 實驗室**」。

### 1. Google Colab（搭 Gemini）可以拿來做什麼？
1. **免裝環境跑 Python 與資料分析**：打開瀏覽器就能處理 CSV / Excel / PDF、畫圖表、爬資料、跑批次腳本，不污染本機系統。
2. **用雲端大顯存 GPU 跑開源模型與微調**：200 個運算單元可開高階 GPU（如 A100 80GB），用來測開源 LLM（Llama / Qwen / Gemma）、微調 LoRA、或跑 Whisper 語音轉文字與 OCR。
3. **跑開源影像／影音生成工作流**：在雲端直接架 ComfyUI / Flux / 影片生成模型，突破本機 6GB VRAM 限制。
4. **Colab 內建 Gemini 即時輔助**：寫 Python 時自動補全、執行報錯（Traceback）一鍵讓 Gemini 診斷修正、自動幫程式碼補 Markdown 說明。
5. **用 Colab CLI 接給本機 AI Agent 當「雲端算力外掛」**：讓終端機的 Antigravity 或 Claude Code 直接把重算力腳本丟去遠端 Colab GPU 執行，算完抓回結果。

### 2. 跨平台混搭：將 Claude 與 Google Colab 結合的兩種方式

> ⚠️ Google Colab 內建的 AI 輔助按鈕僅支援官方 Gemini，無法直接切換成 Claude。若要搭配 Claude，有以下兩種標準做法：

#### 方式一：在 Google Colab 中呼叫 Claude API（Python 串接）
適合想在 Colab 裡用 Python 批次呼叫 Claude 處理資料、跑自動化實驗：
1. **取得 Anthropic API Key**：前往 [Anthropic Console](https://console.anthropic.com/) 建立 API Key（需先在 Billing 綁定付款或儲值；API 計費與 \$20 Claude Pro 訂閱分開計算）。
2. **存入 Colab 密鑰（Secrets）**：點擊 Colab 左側工具列的 **鑰匙圖示（Secrets）** →「新增密鑰」：
   * 名稱（Name）：`ANTHROPIC_API_KEY`
   * 值（Value）：貼上 API Key
   * 開啟左側 **「筆記本存取權（Notebook access）」** 開關。
3. **安裝套件並執行測試**：
   ```python
   !pip install -q anthropic
   from google.colab import userdata
   import anthropic

   client = anthropic.Anthropic(
       api_key=userdata.get('ANTHROPIC_API_KEY')
   )
   message = client.messages.create(
       model="claude-sonnet-4-20250514",  # 可依需求替換為最新模型 ID
       max_tokens=1024,
       messages=[
           {"role": "user", "content": "你好，請用一句話確認連線成功。"}
       ]
   )
   print(message.content[0].text)
   ```

#### 方式二：在 Claude 網頁版直接讀取 Colab 筆記本（`.ipynb`）
適合不花額外 API 費、直接用 Claude 網頁版（含 \$20 Pro）幫你審 Colab 程式碼與執行結果：
1. **儲存 Colab 筆記本**：在 Colab 按 `Ctrl + S`（Mac 為 `Cmd + S`），確認檔案已存至 Google 雲端硬碟的 `Colab Notebooks` 資料夾。
2. **在 Claude 連結 Google Drive**：開啟 [Claude.ai](https://claude.ai/) 對話框或 Project → 點擊左下角 `+` 號 → 選擇 **「從 Google 雲端硬碟新增（Add from Google Drive）」** 並完成授權。
3. **選取 `.ipynb` 檔案**：搜尋檔名或進 `Colab Notebooks` 選取後，Claude 即可直接讀取裡面的程式碼、Markdown 筆記與執行輸出。
* *(補充：若想在瀏覽 Colab 頁面時同時開 Claude 側邊欄，可搭配支援自訂 API Key 的瀏覽器擴充功能如 Page Assist。)*

---

## 五、定期更新紀錄（Changelog）

| 更新日期 | 本次變動摘要 |
| :--- | :--- |
| **2026-12-08** | 建立初版五家盤點（Claude / ChatGPT / Gemini / Grok / Perplexity），區分 Free 與基礎訂閱（\$20 級距）；補入 Google AI Pro 內含每月 200 個 Google Colab 運算單元（CCUs）與 Colab CLI，並加入「Google Colab 用途＋Claude 兩種串接方式」專區。 |
