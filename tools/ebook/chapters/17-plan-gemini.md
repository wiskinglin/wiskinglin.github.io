# Google Gemini：把空間、影音、筆記與 A100 算力一次打包

在所有 20 美元級距的個人訂閱裡，Google 的 **Google AI Pro（$19.99/月，台灣定價 NT$650/月，年繳約省 16%）** 是打包價值最驚人的一張牌。它已整併掉過去繁雜的命名，向上另有 5 倍與 20 倍額度的 **Google AI Ultra（$99.99 / $199.99 / 月）**，向下則有輕量的 AI Plus（$4.99/月）。

打開 Google AI Pro 的內容清單，你買到的不只是對話模型，而是整個雲端基礎設施底座：包含 **5 TB Google One 雲端空間**（可家庭共享）、個人版 Gmail／Docs／Vids 內嵌 AI、**每月 200 個 Google Colab 運算單元**、**每月 1,000 點 Flow／Veo 影音創作點數**、進階版 **Gemini Notebook**、**Google Antigravity** 開發額度，以及依地區附贈的 **YouTube Premium Lite**。對原本就有付費買雲端硬碟或需要偶爾租 GPU 的人而言，AI 訂閱幾乎等於免費附贈。

模型世代上，Google 改以化學元素區分 **Gemini 4** 家族定位：最高階的 **Carbon** 專攻極難推理與深度思考，主要配給 Ultra 訂戶；**Neon** 是 AI Pro 的高階主力，負責複雜推理與程式架構；**Hydrogen** 主打高速穩定與背景排程任務；**Argon** 則偏向輕量高效橋接。全系列標準配備 **100 萬 tokens 上下文視窗**，面對上千頁 PDF 或數萬行程式碼依然游刃有餘。計量上採每 5 小時滾動刷新加每週總量制，用完高階額度後會平滑降級至輕量模型，不會直接鎖死對話。

幾個獨家應用更是把這套生態的廣度拉開了距離。由 NotebookLM 更名而來的 **Gemini Notebook**，除了支援把 Deep Research 整份報告連同原始引用一鍵匯入變成專屬知識庫，還能直接轉出雙人對談 Podcast、影片導覽、心智圖與測驗閃卡。影音工作室 **Google Flow** 整合了 **Imagen 4** 與 **Veo 3**，不只畫質細膩，更能原生同步生成對白、音效與環境音。

對技術與資料背景的讀者來說，最實用的藏寶庫是 **Google Colab** 與 **Google Antigravity**。Colab 內建的 Data Science Agent 只要丟進表格並用白話說明目標，就能自動寫出分析程式與圖表，報錯時直接開 Diff 一鍵修復；每月 200 個運算單元更足以驅動 NVIDIA A100 80GB 跑上約三十小時，還能透過 `google-colab-cli` 讓本機寫程式代理直接遠端派工並自動釋放主機。而 **Google Antigravity** 則串起桌機指揮中心、IDE、Go 語言重寫的終端機 `agy` 與 Python SDK，把規則、技能與終端沙盒統整在同一套開發體驗裡。

論跨場景的綜合性價比，Google AI Pro 幾乎是單一訂閱的首選底座；不少重度工程師即便主力寫程式另訂他家，也依然會留著這份方案吃下 5 TB 空間、Colab A100、長上下文與影音工具。

## 延伸閱讀

- [Google Gemini 主站](https://gemini.google.com) ｜ [Google AI 訂閱方案頁](https://gemini.google/subscriptions/)
- [Gemini Notebook](https://notebook.google) ｜ [Google Flow](https://flow.google) ｜ [Google Colab](https://colab.research.google.com)
- [Google Antigravity 平台](https://antigravity.google) ｜ [Google Colab CLI](https://github.com/googlecolab/google-colab-cli)
