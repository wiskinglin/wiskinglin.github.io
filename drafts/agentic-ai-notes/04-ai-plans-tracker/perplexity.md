# Perplexity AI 生態系筆記

> 最後更新：2026-12-08

Perplexity AI 的核心定位不是傳統的純對話聊天機器人，而是結合即時聯網檢索、行內來源引用與多模型推理的 **AI 答案引擎（Answer Engine）與研究工作台**。截至 2026 年底，其產品線已從單純的搜尋問答，延伸至多步驟深度研究（Deep Research）、檔案與應用生成（Labs）、AI 原生瀏覽器（Comet），以及面向開發者的 Agent / Search API 平台。

---

## 1. 官方網址總覽

| 項目 | 官方網址 | 說明 |
| :--- | :--- | :--- |
| **Perplexity 主站** | https://www.perplexity.ai/ | 網頁版搜尋與研究主入口 |
| **Pro 方案與定價頁** | https://www.perplexity.ai/pro | 個人訂閱方案說明與升級入口 |
| **Max 方案官方公告** | https://www.perplexity.ai/hub/blog/introducing-perplexity-max | 高階 $200/月 個人方案介紹 |
| **Comet 瀏覽器官網** | https://www.perplexity.ai/comet | AI 原生瀏覽器介紹與下載（專屬入口：https://comet.perplexity.ai/ ） |
| **Comet 官方發表文** | https://www.perplexity.ai/hub/blog/introducing-comet | Comet 設計理念與核心代理能力說明 |
| **Deep Research 說明** | https://www.perplexity.ai/hub/blog/introducing-perplexity-deep-research | 多步驟自主研究報告功能介紹 |
| **Perplexity Labs 說明** | https://www.perplexity.ai/hub/blog/introducing-perplexity-labs | 報告、試算表、儀表板與簡易應用生成介紹 |
| **開發者 API 文件** | https://docs.perplexity.ai/ | Agent API、Orchestrator API、Search API 與 Embeddings 文件 |
| **企業版方案頁** | https://www.perplexity.ai/enterprise | Enterprise Pro / Enterprise Max 與合規資訊 |
| **官方說明中心** | https://www.perplexity.ai/help-center | 額度政策、帳號設定、功能教學與常見問題 |
| **隱私權政策** | https://www.perplexity.ai/hub/legal/privacy-policy | 資料蒐集、保留與 AI 訓練退出政策 |

---

## 2. 方案對照：Free vs. Pro vs. Max

Perplexity 的個人訂閱分為 **Free**、**Pro** 與高階 **Max** 三個級距（官方定價頁：https://www.perplexity.ai/pro ）。

| 比較項目 | Free（免費版） | Pro（主力個人版） | Max（重度高階版） |
| :--- | :--- | :--- | :--- |
| **價格** | **$0 / 月** | **$20 / 月**（年繳 $200，折合約 $17 / 月） | **$200 / 月**（年繳 $2,000，折合約 $167 / 月） |
| **一般即時搜尋** | 無上限（基本聯網檢索與來源引用） | 無上限 | 無上限 |
| **Pro Search 額度** | 每日少量額度（通常約 3 次 / 日） | 高額度（較免費版大幅擴充，採滾動上限） | 最高額度，適合持續性重度調研 |
| **多模型手動切換** | 不支援（固定由系統 Best 模式自動路由） | **支援**（可手動切換 Sonar、GPT、Claude、Gemini 等主流前沿模型） | **支援**（優先解鎖最新前沿推理模型與進階多模型協作） |
| **Deep Research** | 嚴格受限（每月 1 次） | 高額度（採滾動週期計算，依算力負載動態調整） | 最高配額（約為 Pro 的 10 倍級距） |
| **Labs（建立檔案與應用）** | 不提供 | **包含**（含標準月度／滾動生成配額） | **大幅擴充配額**（適合高頻產出儀表板、試算表與簡易應用） |
| **檔案上傳與分析** | 基本少量上傳 | 高額度文件／資料夾上傳與解析 | 最高額度，支援大型資料集與持續處理 |
| **專業資料來源** | 一般公開網頁 | 包含部分進階商業／統計資料來源（如 Statista、PitchBook 等） | 完整優先存取進階財經與市場研究資料 |
| **Comet 瀏覽器權限** | 免費下載、基礎側邊欄摘要；Browser Agent 極度受限或無 | 完整跨分頁統整與 Comet Assistant（Browser Agent）多步驟代理 | 解鎖 Max Assistant、最高代理執行額度與新功能搶先體驗 |
| **退出 AI 訓練（隱私）** | 預設開啟 **AI Data Retention**，可於設定手動關閉 | 預設開啟 **AI Data Retention**，可於設定手動關閉 | 預設開啟 **AI Data Retention**，可於設定手動關閉 |

> **補充方案參考**：
> - **Education Pro**：通過驗證的學生與教育工作者可享 **$10 / 月** 優惠。
> - **Enterprise 企業版**（https://www.perplexity.ai/enterprise ）：分為 Enterprise Pro（$40 / 席 / 月，年繳 $400）與 Enterprise Max（$325 / 席 / 月，年繳 $3,250），預設承諾**永不使用企業資料進行模型訓練**，並具備 SOC 2 Type II 等企業合規與內部知識庫連接器。
> - **API 平台**（https://docs.perplexity.ai/ ）：採按量計費（Pay-as-you-go / 預付額度），與網頁版訂閱完全獨立計費。

### 隱私與退出 AI 訓練設定提醒

個人版（Free、Pro、Max）預設會開啟 **AI Data Retention**，代表提問內容、對話與上傳檔案可能被用於模型改進。若不希望個人研究資料進入訓練集，建議註冊後立即手動關閉（隱私政策：https://www.perplexity.ai/hub/legal/privacy-policy ）：

1. 登入 Perplexity 後點擊左下角頭像進入 **Settings（All Settings）**。
2. 切換至 **Preferences** 分頁。
3. 在 **Artificial Intelligence** 區塊中，將 **AI Data Retention** 開關關閉。

*注意：關閉設定僅對「設定之後」的新互動生效，不會回溯刪除先前已收集的資料；處理高度機密或受法規管制資料時，仍應評估企業版或地端方案。*

---

## 3. 核心應用功能詳解

### 3.1 即時附來源搜尋（Answer Engine & Pro Search）

- **入口**：https://www.perplexity.ai/
- **運作方式**：有別於先靠訓練記憶回答、偶爾才聯網的通用聊天機器人，Perplexity 將「即時搜尋 + 檢索增強生成（RAG）」作為預設主幹。每一段論述都會附上編號化的**行內引用連結（Inline Citations）**，讓使用者一鍵回查原始網頁、論文或官方文件。
- **Pro Search**：面對需要拆解步驟或釐清條件的複雜查詢，Pro Search 會先進行多輪檢索、交叉比對多個來源，再整合出結構化結論，特別適合查證技術規格、版本差異與最新新聞。

### 3.2 多模型手動切換（Model Selector）

- **說明**：https://www.perplexity.ai/pro 與 https://www.perplexity.ai/help-center
- **特色**：Pro 與 Max 訂閱者可在輸入框直接切換底層推理模型，無須為了不同模型的強項同時維護多個平台帳號（模型清單會隨各家廠商迭代持續更新）：
  - **Perplexity 原生模型（Sonar 系列）**：專為即時聯網檢索與高引用準確度最佳化，速度快、幻覺率低。
  - **OpenAI（GPT 系列與推理模型）**：擅長綜合推演、邏輯拆解與一般知識整合。
  - **Anthropic（Claude Sonnet / Opus 等）**：在長文閱讀、細膩語氣、技術文件整理與程式碼分析上表現突出。
  - **Google（Gemini 系列）**：具備大上下文處理與多模態整合優勢。
- **注意**：Free 帳號無法手動指定模型，僅能由系統以「Best」模式自動指派。

### 3.3 Deep Research（多步驟深度研究報告）

- **官方介紹**：https://www.perplexity.ai/hub/blog/introducing-perplexity-deep-research
- **運作機制**：當問題無法靠單次搜尋解答時，啟用 Deep Research 會讓系統進入自主遞迴研究循環——自動拆解子問題、執行數十次搜尋、閱讀上百份資料來源，並根據中途發現動態調整檢索方向。
- **產出與耗時**：通常在 **2 至 4 分鐘**內產出一份架構完整、附帶大量來源引用的長篇研究報告，可直接匯出或繼續追問。
- **適用場景**：產業趨勢調研、競品功能與定價矩陣、技術方案選型評估、學術文獻初篩與政策法規整理。

### 3.4 Perplexity Labs（工作區「建立檔案與應用」）

- **官方介紹**：https://www.perplexity.ai/hub/blog/introducing-perplexity-labs
- **功能定位**：Labs（於工作區中亦整合為「Create files and apps」流程）不再只輸出純文字回答，而是結合自主多步驟檢索與程式碼執行環境（支援 Python、JavaScript、SQL 等），直接交付可立即使用的成品：
  - **結構化報告**：結合數據整理、圖表與引用的完整專題文件。
  - **試算表（Spreadsheets）**：附帶計算指標與整理好欄位的結構化資料表。
  - **互動式儀表板（Dashboards）**：將調研數據視覺化為圖表與指標面板。
  - **簡易網頁應用（Web Apps）**：以 HTML / CSS / JS 動態生成的輕量互動工具（例如預算試算器、互動比較頁、資料探索器）。
- **門檻**：此功能為 **Pro 與 Max 專屬**，Free 方案無法使用。

### 3.5 Comet AI 瀏覽器

- **官網與下載**：https://www.perplexity.ai/comet （專屬下載入口：https://comet.perplexity.ai/ ；官方發表文：https://www.perplexity.ai/hub/blog/introducing-comet ）
- **架構與平台**：基於 Chromium 打造的 AI 原生瀏覽器，相容多數 Chrome 擴充功能，支援 **Windows、macOS、iOS 與 Android**，瀏覽器本體為**全面免費下載**。
- **免費帳號 vs. Pro / Max 帳號權限差異**：

| 功能面向 | Comet（搭配 Free 帳號） | Comet（搭配 Pro / Max 帳號） |
| :--- | :--- | :--- |
| **基礎瀏覽與擴充套件** | 完整支援 | 完整支援 |
| **側邊欄 AI 助理（Comet Assistant）** | 單頁快速摘要、反白查詞與基本對話 | 深入的**跨分頁上下文統整**與多頁交叉比對 |
| **Browser Agent（網頁任務代理）** | 未提供或極度受限 | **完整解鎖**：可代為執行跨頁資料蒐集、多步驟研究、比價與繁瑣網頁操作 |
| **底層模型與研究配額** | 標準免費版搜尋與模型限制 | 享有 Pro / Max 對應的高階模型、Deep Research 與（Max 專屬）Max Assistant |

### 3.6 開發者 API 生態系（簡要補充）

- **官方文件**：https://docs.perplexity.ai/
- Perplexity API 已從早期的獨立 Sonar Chat Completions 演進為統一的 **Agent API（`/v1/agent`）**，內建聯網搜尋、URL 擷取、沙盒執行與多步驟努力等級（Effort Levels）控制；此外亦提供跨模型路由的 **Orchestrator API**、回傳結構化 JSON 搜尋結果的 **Search API**，以及 **Embeddings / Context API**，方便開發者將即時檢索與查證能力嵌入自建 Agent 系統。

---

## 4. 在個人工作流中的定位

在現代 Agentic AI 個人工作流中，工具最有效率的配置方式是**按職責分工**，而非期待單一工具包辦一切：

### 4.1 與寫程式 Agent 的分工

- **Perplexity 負責「外部世界與最新事實」**：
  - 查詢剛發布的套件版本、API 異動（Breaking Changes）、官方文件與 GitHub Issue 解法。
  - 在動工前做技術選型對比（例如比較三個資料庫或框架的生態系、授權與效能基準）。
  - 用 Deep Research 產出架構背景與最佳實務摘要，作為後續開發的設計依據。
- **寫程式 Agent（如 Claude Code、Codex、Cursor 等）負責「程式碼庫內部執行」**：
  - 深入閱讀專案檔案、撰寫與重構程式碼、跑測試、除錯與處理 Git 流程。
- **協作接力方式**：先用 Perplexity 查證外部規格與最新文件、確認無誤後，將精簡後的查證結論與官方連結貼給寫程式 Agent 作為上下文，能大幅減少寫程式 Agent 因訓練資料過期而產生過時 API 寫法的問題。

### 4.2 研究與資料查證的核心角色

1. **快速定錨（Pro Search）**：遇到陌生名詞、法規、產品定價或市場數據時，先用 Pro Search 幾秒內取得附來源的概覽，直接點開原始連結確認一手出處。
2. **深度展開（Deep Research）**：確認主題值得投入後，交給 Deep Research 花 2–4 分鐘掃描上百份資料，產出完整報告骨架與參考文獻清單。
3. **成果封裝（Labs）**：需要把調研結果轉成比較試算表、視覺化儀表板或內部簡報草稿時，直接使用 Labs 產出初版成品，再人工微調。
4. **日常閱讀整合（Comet）**：在瀏覽長篇英文技術文件、財報或同時開啟十幾個比價／規格分頁時，透過 Comet 側邊欄與代理功能即時摘要與交叉整理，減少分頁切換的注意力損耗。

---

## 5. 適合誰與 $20 級距定位總結

### 適合使用 Perplexity Pro 的族群

- **工程師與技術研究者**：需要頻繁查證最新官方文件、錯誤訊息、套件版本與技術選型，且希望一眼驗證來源真實性。
- **知識工作者、分析師與內容創作者**：常做市場調研、競品分析、寫作查證，能高度善用 Deep Research 與 Labs 產出結構化報告與表格。
- **不想同時訂閱多家 AI 的多模型使用者**：希望在單一 $20 介面中，同時搭配即時搜尋使用 GPT、Claude、Gemini 等主流模型。

### 不建議單獨依賴 Perplexity 的情境

- **重度軟體開發與長上下文專案實作**：Perplexity 的強項在「外部檢索與研究」，不包含 IDE 深度整合、終端機命令執行或大型程式碼庫迭代，寫程式主力仍應搭配專用 Coding Agent。
- **高度客製化長篇創意寫作或角色扮演**：這類不依賴外部事實查證的純生成任務，直接使用原生對話平台（如 ChatGPT、Claude）通常在長上下文延續與互動手感上更順手。

### $20 級距定位總結

在眾多 **$20 / 月** 的個人 AI 訂閱中（如 ChatGPT Plus、Claude Pro、Google AI Pro 等），Perplexity Pro 的不可替代性在於它是**「最可靠的即時資訊與研究樞紐」**：

- 它用**強制行內引用**解決了通用聊天機器人最惱人的幻覺查證成本。
- 它以**多模型切換 + Deep Research + Labs + Comet 瀏覽器代理**，將「搜尋 → 閱讀 → 整理 → 產出報告／表格」串成一條完整管線。
- 如果個人預算只打算配置一到兩個 $20 級距工具，**「一個主力推理／寫程式平台 + 一個 Perplexity Pro 負責聯網研究與查證」**，是目前實務上最互補、投資報酬率最高的雙軌組合；至於 $200/月的 Max，則僅建議給每天大量執行 Deep Research、高頻使用 Labs 與 Comet 代理的重度專業研究人員評估。


---

## 參考資料（官方來源）

- **[官方主站 / 方案]** Perplexity AI — [perplexity.ai](https://www.perplexity.ai/) ｜ [Pro 方案頁](https://www.perplexity.ai/pro) ｜ [Introducing Perplexity Max](https://www.perplexity.ai/hub/blog/introducing-perplexity-max)
- **[官方功能公告]** [Comet 瀏覽器](https://www.perplexity.ai/comet) ｜ [Introducing Deep Research](https://www.perplexity.ai/hub/blog/introducing-perplexity-deep-research) ｜ [Introducing Perplexity Labs](https://www.perplexity.ai/hub/blog/introducing-perplexity-labs)
- **[官方文件 / 隱私]** [API 文件](https://docs.perplexity.ai/) ｜ [說明中心](https://www.perplexity.ai/help-center) ｜ [隱私權政策](https://www.perplexity.ai/hub/legal/privacy-policy)
