# xAI Grok 與 X 生態系（The X Subscription）完整整理

> **最後更新：2026-12-08**  
> **適用範圍**：xAI（SpaceXSI）旗下 Grok 對話與推理模型、Imagine 影音生成、Grok Build、Grok Bot、Cursor 整合權益與 X 平台訂閱體系（截至 2026 年底官方最新資訊）。

---

## 1. 官方網址總覽

| 類別 | 服務／資源名稱 | 官方網址 | 說明 |
| :--- | :--- | :--- | :--- |
| **主入口** | Grok 網頁版（含 Imagine／Grok Bot） | [https://grok.com](https://grok.com) | Grok 對話、Expert 深度推理、Imagine 圖片與影片生成、Grok Bot 雲端代理主入口 |
| **訂閱方案** | Grok / The X Subscription 方案定價頁 | [https://grok.com/pricing](https://grok.com/pricing) | 查詢 Free、Plus、Premium、Super、Ultra 各檔定價與權益對照 |
| **X 平台訂閱** | X 訂閱申請與管理頁 | [https://x.com/i/premium_sign_up](https://x.com/i/premium_sign_up) | 透過 X 帳號啟用或管理 The X Subscription 與 X Premium 權益 |
| **官方支援** | X 說明中心 | [https://help.x.com](https://help.x.com) | 查詢帳號、帳單與訂閱移轉等官方支援文件 |
| **公司官網** | xAI 官方網站 | [https://x.ai](https://x.ai) | xAI（SpaceXSI）官方公告、研究發表與產品資訊 |
| **開發者文件** | xAI API 官方文件 | [https://docs.x.ai](https://docs.x.ai) | 模型規格、OpenAI 相容端點（`https://api.x.ai/v1`）、Imagine API 與計費說明 |
| **開發者後台** | xAI API Console | [https://console.x.ai](https://console.x.ai) | API 金鑰管理、儲值計費、模型測試 Playground |
| **程式代理** | Grok Build（GitHub 官方專案） | [https://github.com/xai-org/grok-build](https://github.com/xai-org/grok-build) | 官方終端機 CLI／TUI 程式代理與 ACP 整合工具 |
| **官方 SDK** | xAI Python / TypeScript SDK | [xai-sdk-python](https://github.com/xai-org/xai-sdk-python) ／ [xai-sdk-ts](https://github.com/xai-org/xai-sdk-ts) | 官方維護的 Python 與 TypeScript API 開發套件 |
| **整合編輯器** | Cursor 官網 | [https://cursor.com](https://cursor.com) | 與 The X Subscription 整合共用 AI 用量池與 Pro 權益的 AI 程式編輯器 |

---

## 2. 方案對照：Grok Free vs. The X Subscription 各檔

2026 年 10 月起，xAI（SpaceXSI）推出整合訂閱制 **「The X Subscription」**（詳見 [grok.com/pricing](https://grok.com/pricing)），將原本分散的 **SuperGrok**、**Cursor Pro** 與 **X Premium+** 整併為單一帳單與**每週重置的共用 AI 用量池（Shared Usage Pool）**。

> **關於「沒有剛好 $20 檔位」的結構說明**：  
> 相較於 ChatGPT Plus、Claude Pro、Gemini AI Pro 與 Perplexity Pro 皆以 **$20/月** 作為主力個人檔位，xAI 在 The X Subscription 中刻意跳過 $20，改以 **Plus（$8/月）** 承接輕度與 X 社群入門用戶，並將完整 AI 生產力＋開發工具主力檔位設在 **Premium（$30/月，年繳 $300 等於 $25/月）**。該檔位直接接替原 SuperGrok，並打包了 Cursor Pro 與 X Premium+ 福利（過去分開訂閱總價約 $90/月）。

### 方案規格與用量倍數一覽

| 方案等級 | 月費（美元） | 年繳參考 | AI 共用用量倍數（每週重置） | 模型與核心應用權限 | X 平台與開發者整合權益 |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **Grok Free** | $0 | — | 每日基礎限額 | 基礎 Grok 對話、限量即時網頁／X 搜尋、基礎 Imagine 試用、Cursor 程式代理輕量體驗 | 標準 X 帳號功能（含一般廣告） |
| **Plus** | $8 / 月 | $80 / 年 | **1x（基準）** | 擴充 Grok 與 Cursor 基礎用量；**不包含 Grok Bot**，部分最新旗艦功能受限 | X 藍勾勾驗證、創作者工具、較少廣告 |
| **Premium**（原 SuperGrok 繼任者） | **$30 / 月** | **$300 / 年** | **4x**（相較 Plus） | 解鎖 **Grok Bot**、更快的回應與 Expert 深度推理額度、完整 Imagine 圖片／影片生成 | 整合 **Cursor Pro**（含雲端代理與 Origin 程式碼託管）與 **X Premium+**（多數版面無廣告） |
| **Super** | $100 / 月 | $1,000 / 年 | **15x**（相較 Plus） | 重度開發者與每日高頻使用；尖峰時段模型優先存取權 | 包含 Premium 全數整合權益 |
| **Ultra** | $200 / 月 | $2,000 / 年 | **50x**（相較 Plus） | 最高階重度用量池；最新前沿模型與新產品最早搶先體驗權 | 包含 Super 全數整合權益 |

### 訂閱機制重點提醒

1. **一池多用（Shared Usage Pool）**：付費後，你在 [grok.com](https://grok.com)、X 平台內的 Grok 專區、Grok Bot、Grok Build 以及 [Cursor](https://cursor.com) 之間，會共同消耗同一個每週重置的 AI 用量額度。
2. **Cursor 內呼叫第三方模型的計費改變**：The X Subscription 內含的共用額度主要對應 xAI 自家 Grok 系列模型；若在 Cursor 內堅持使用第三方模型（如 Anthropic Claude 或 OpenAI GPT），則改採**按 API 牌價透過儲值（Top-ups）另行計費**。既有獨立訂閱舊用戶可選擇保留原方案，但一旦轉入 The X Subscription 便無法無縫退回舊的單獨訂閱。

---

## 3. 核心應用功能詳解

### 3.1 最新 Grok 模型與 Expert 模式
* **模型演進**：自 Grok 4 確立博士級深度推理與原生工具調用能力後，xAI 於 2026 年持續疊代推出 **Grok 4.20**（細分推理、非推理與多代理版本，支援高達 **1M tokens** 長上下文）、側重長文本與成本平衡的 **Grok 4.3**（提供多檔推理強度調節），以及後續升級的旗艦模型（如 **Grok 4.7**，詳細模型清單見 [docs.x.ai](https://docs.x.ai)）。
* **Auto / Fast / Expert 模式**：在 [grok.com](https://grok.com) 與 App 介面中，系統預設為 Auto 自動分流；Fast 模式偏向低延遲日常問答；切換至 **Expert（專家）模式** 則會強制呼叫旗艦深度推理引擎，透過強化學習訓練的思維鏈進行多步驟拆解與自我查核，適合複雜邏輯、數學推導、架構設計與深度除錯。

### 3.2 即時網頁與 X 社群搜尋
* **雙軌即時檢索**：Grok 原生整合全網即時搜尋與 X 平台的即時公開貼文串流，能在單一對話中同步比對新聞報導、技術文件與 X 社群上的第一手開發者討論或突發事件動態。
* **社群輿情與技術快訊優勢**：針對剛發表的開源專案、突發資安漏洞、科技發布會與社群實測回饋，Grok 結合 X 即時貼文的時效性明顯高於僅仰賴傳統網頁索引的工具。

### 3.3 Imagine 圖片與影片生成
* **網頁與 API 雙入口**：可直接在 [grok.com](https://grok.com) 使用 **Grok Imagine** 進行視覺創作與編輯，開發者亦可透過 [docs.x.ai](https://docs.x.ai) 串接自動化生成流程。
* **圖片生成與多圖編輯（`grok-imagine-image-2.0`）**：支援文生圖（1K／2K 解析度、自訂長寬比、單次最多輸出 10 張）與自然語言修圖，並支援最多 5 張參考圖進行風格遷移或多主體合成。
* **影片生成（`grok-imagine-video-1.5` / `1.5-lite`）**：支援文字轉影片與圖片轉影片，高階版支援原生 1080p、對嘴語音、最多 14 張參考圖與 3 組聲音參考及關鍵影格鎖定（API 計價約 $0.08/秒起）；`lite` 版則主打輕量低成本短影音（最長 15 秒、1080p，API 計價約 $0.02/秒起）。

### 3.4 Grok Build（終端與雲端程式代理）
* **產品定位**：官方開源的專業程式代理框架與全螢幕終端機介面（TUI），專案位於 [github.com/xai-org/grok-build](https://github.com/xai-org/grok-build)。
* **執行模式**：能理解整個程式碼庫、編輯檔案、執行 Shell 指令與搜尋專案；支援本機互動式終端、無頭模式（Headless，用於腳本與 CI/CD 管線），以及透過 Agent Client Protocol（ACP）嵌入支援的編輯器。
* **雲端與多人協作**：整合託管雲端工作區，並支援團隊於 Slack、Jira、Linear 與 Microsoft Teams 等協作工具中直接以 `@Build` 觸發並引導雲端程式代理任務。

### 3.5 Grok Bot & Cloud Agents（常駐雲端數位同事）
* **產品定位**：在 [grok.com](https://grok.com) 提供的自主雲端代理工作空間（**Premium $30/月起解鎖**），主打「常駐型數位同事」而非被動式聊天視窗。
* **專屬雲端電腦**：每位使用者配有一台持久化雲端 Linux 環境（內建瀏覽器、檔案系統與終端機），供名下多個 Bot 共同執行任務。
* **跨工具自主作業**：可登入各類網頁與應用程式（包含沒有提供乾淨 API 的系統），依使用者教導的例行流程（Routines）在背景持續執行研究、草擬外聯信件、營運檢查或程式碼部署，即使使用者關閉電腦仍會繼續運作。

### 3.6 整合的 Cursor Pro 權益與 X Premium+ 福利
* **Cursor Pro 整合**：訂閱 Premium（$30/月）以上即可直接啟用 [Cursor](https://cursor.com) 的 Pro 等級能力，涵蓋 AI 程式碼補全、編輯器內代理、雲端 Agent 與程式碼託管（Origin），並與 Grok 共用每週用量池。
* **X Premium+ 福利**：同步涵蓋 X 平台的藍勾勾認證、創作者分潤與分析工具，以及絕大多數版面無廣告的瀏覽體驗（詳見 [x.com/i/premium_sign_up](https://x.com/i/premium_sign_up)）。

---

## 4. SpaceX / xAI 實戰脈絡：單月 11,000 PR 與 0.5% 回滾率背後的工程護欄

在 2026 年 11 月的 AI Engineer Code Summit 主題演講 **《All Code Is Slop (Except Mine)》** 中，SpaceXSI（xAI）Grok Bot 團隊首席工程師 **Lauren Tan（@poteto）** 分享了團隊運用 Grok Bot 與程式代理大規模交付的實戰數據與工程哲學：

* **實戰規模**：Grok Bot 團隊在單一月份內合併超過 **11,000 個 PR**（其中她個人即交付約 3,000 個），且正式環境的**回滾率（revert rate）維持在約 0.5%**。值得一提的是，這些 PR 中不到 20% 屬於全新功能，絕大多數用於自動化除錯、重構、效能打磨與系統穩定性強化。
* **核心觀點：「你的程式碼庫就是代理讀過最大的 Prompt」**：如果專案充斥雜亂慣例與權宜解法，AI 代理只會把低品質程式碼（slop）以數百倍速度放大；高產出與低回滾率並非靠寫出更完美的提示詞，而是靠建立嚴謹的**「信任金字塔（Trust Pyramid）」**。
* **四大關鍵工程護欄**：
  1. **從自然語言規則轉向確定性檢查（Lint 優先）**：團隊指出，當代理犯錯時，不斷往 `AGENTS.md` 或提示詞裡追加文字規則往往無效（代理仍可能忽略或曲解）。正確做法是將每次修正轉化為**確定性的 Lint 規則與自訂編譯檢查**，從物理上阻止相同錯誤再次發生；該團隊甚至禁用了 99% 的程式碼註解，防止代理把註解當成「逃生門」來合理化粗糙的 workaround（例如隨意塞入 `setTimeout`）。
  2. **嚴格型別系統（Strict Types）**：透過高強度的靜態型別約束縮減合法程式碼的搜尋空間，讓代理在編譯期即獲得即時且零歧義的反饋。
  3. **形式驗證（Formal Verification）**：針對最關鍵的狀態邏輯與 UI 渲染正確性，導入 **TLA+** 驗證跨裝置與分散式使用者流程的狀態機，並以 **Lean** 進行數學定理證明（例如證明自研虛擬捲動列表元件不會出現閃爍或卡頓）。
  4. **以「執行證據（Execution Evidence）」取代逐行人工審查**：面對單月數千上萬筆 PR，人類不可能逐行檢查所有差異，也不該輕信代理口頭宣稱「已修復」。團隊要求代理在提交前透過自動化測試、執行期日誌、畫面截圖與除錯錄影（如結合 Chrome DevTools Protocol 等工具）產出可驗證的執行證據，讓工程師審查「確實運作的證據」而非空泛文字。

---

## 5. 工作流定位、適合對象與 $20–$30 級距總結

### 生態與工作資料夾規範定位
* xAI 生態系本身並未另外發明封閉的專案規範檔格式，而是透過 **Grok Build**（支援 ACP 與標準 CLI/CI 流程）及整合的 **Cursor** 融入既有的開源與跨工具專案慣例（例如 `AGENTS.md` 與 `.cursor/rules/`）。
* 呼應 Lauren Tan 的實戰經驗，在導入 Grok Build / Grok Bot 等高自治代理時，與其堆砌冗長的自然語言規則檔，更應將團隊規範落實為專案內的 **Linter、型別檢查、自動化測試與 CI 驗證腳本**，這才是讓雲端與終端代理穩定規模化的關鍵。

### $20–$30 級距定位與適合對象總結

| 評估維度 | xAI Grok（The X Subscription）表現與定位 |
| :--- | :--- |
| **價格級距定位** | 沒有 $20 檔位：**Plus（$8/月）** 偏向 X 社群輕度入門；**Premium（$30/月，年繳 $25/月）** 雖比競品 $20 檔位貴 $10，但一次打包 **Grok 旗艦＋Grok Bot＋Cursor Pro＋X Premium+**，在「同時需要寫程式 IDE、社群即時情報與雲端代理」的場景下具備極高整合性價比。 |
| **最適合誰** | 1. **重度 X 使用者、創作者與科技／金融情報追蹤者**：需要即時結合 X 社群動態與網頁搜尋。<br>2. **想用單一帳單搞定「聊天＋影音生成＋AI IDE＋雲端 Bot」的開發者與獨立創業者**：特別是願意以 Grok 系列作為主力模型、同時重度使用 Cursor 與 Grok Bot 的族群。<br>3. **重視背景自動化與多步驟營運任務的使用者**：Premium 級距即可啟用自帶雲端 Linux 環境的 Grok Bot。 |
| **較不適合誰** | 1. **嚴格鎖定 $20 預算、且不需要 X 平台福利的純聊天用戶**（ChatGPT Plus / Claude Pro / Gemini AI Pro 單價更低）。<br>2. **在 Cursor 內高度依賴 Claude 或 GPT 模型、不願額外按 API 儲值（Top-ups）的重度開發者**（應審慎評估是否維持獨立訂閱或直購對應模型原廠方案）。 |
