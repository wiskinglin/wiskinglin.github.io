# 五大 AI 訂閱方案總覽與預算混搭建議

把 Claude、ChatGPT、Google Gemini、xAI Grok 與 Perplexity 五家生態系攤開來看，會發現「每月 20 美元」依然是個人訂閱的核心戰場，但每一家背後的打包邏輯與額度規則已經大不相同。

| 服務 | 主力月費 | 核心模型 | 代理與寫程式工具 | 研究與多模態亮點 | 額外生態福利 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Claude | Pro $20（年繳 $17） | Opus / Sonnet / Haiku 5.5 | Claude Code、Cowork、Claude in Chrome | Research、Artifacts、Slides（無原生影片） | Microsoft 365 與 Google Drive 整合 |
| ChatGPT | Plus $20 | GPT-6 Sol（Instant 不扣池）＋ Thinking | 完整 Codex（Web / CLI / IDE / iOS） | Deep Research、GPT Image 2.5（Sora 已下線） | 跨裝置日常入口與排程任務最成熟 |
| Gemini | AI Pro $19.99（台幣 NT$650） | Gemini 4 Neon / Hydrogen（1M 上下文） | Google Antigravity＋Colab CLI | Deep Research、Gemini Notebook、Imagen 4 / Veo | 每月 200 Colab CU（可開 A100）、5 TB 空間、YouTube Premium Lite |
| Grok | X Plus $8 / Premium $30 | Grok 4.20–4.7（$30 含 Expert） | $30 解鎖 Grok Bot＋Cursor Pro | 即時網頁與 X 貼文雙軌搜尋、Imagine 圖影 | 綁定 X Premium / Premium+ 少廣告與藍勾勾 |
| Perplexity | Pro $20（年繳 $17） | 可手動切換 Sonar / GPT / Claude / Gemini | Comet AI 瀏覽器與 Browser Agent | 強制行內引用、Deep Research、Labs 產出應用 | 可手動關閉資料訓練保留 |

從這張對照可以讀出三個非常務實的判斷。第一，論「一筆月費打包的硬價值」，**Google AI Pro**（台灣 NT$650）幾乎沒有對手：光是 5 TB 雲端空間與每月 200 個 Colab 運算單元（足以開 NVIDIA A100 80GB 跑數十小時），對本來就有雲端備份或算力需求的人來說，AI 與影音功能幾乎等同附贈。第二，論「寫程式與日常檔案代理深度」，**Claude Pro** 與 **ChatGPT Plus** 最成熟，但兩者都採用共用額度池，重度跑 Agent 非常吃額度，日常務必善用輕量或快速模式省著花。第三，**Grok** 並沒有剛好 20 美元的檔位，8 美元入門版不含 Grok Bot，完整代理加上 Cursor Pro 的門檻落在每月 30 美元（年繳折合 25 美元）。

如果個人預算只打算配置一到兩份月費，可以照日常工作重心來配：

只買一份、希望涵蓋面最廣的人，首選 **Google AI Pro**，一次補齊超長上下文、影音創作、研究筆記、大容量空間與雲端 GPU。主力在終端機寫程式與整理本機辦公檔案的人，選 **Claude Pro**；偏好雲端沙盒非同步派工、在手機上看 Diff，或想靠單一入口包辦日常問答與研究的人，選 **ChatGPT Plus**。經常需要查證最新事實、做產業調研又不想被單一模型綁住的人，**Perplexity Pro** 是最可靠的第二把刀。而重度 X 社群使用者若正好也想一筆帳單打包 Cursor Pro，則可以評估 **X Premium**。

值得一提的是 **Google Colab 的混搭用法**。對手上只有中階筆電顯卡、但已訂閱 Google AI Pro 的讀者而言，每月內含的 200 個 Colab 運算單元等於一座免花十幾萬買硬體的雲端 A100 實驗室。日常分析可直接把表格丟進 Colab 交由內建的 Gemini Data Science Agent 自動寫程式與除錯；大顯存實驗則能透過開源的 `google-colab-cli`，讓本機寫程式代理直接把訓練或批次腳本丟上雲端 GPU 跑完再抓回結果。若同時使用 Claude，則有兩條路：在 Notebook 裡透過 Colab Secrets 呼叫 Anthropic API（獨立計費，適合批次處理資料集），或是在 Claude 網頁版直接開啟 Google Drive 連接器讀取 `.ipynb` 檔案請它重構除錯（走訂閱額度，免另付 API 費）。
