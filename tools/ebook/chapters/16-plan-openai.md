# OpenAI 與 ChatGPT：全能型主力入口與跨裝置 Codex

如果說各家產品各有偏科，OpenAI 的 **ChatGPT** 依然是最均衡的全能型日常入口。它把快速問答、深度推理、多步驟聯網研究、原生修圖生圖、排程任務，以及跨裝置的軟體工程代理 **Codex** 全數收在單一帳號裡。個人方案主力為 **Plus（$20/月）**，另在部分地區設有輕量版 Go（約 $8/月），重度用戶則可往上跨入 **Pro（$100 / $200 / $500 / 月）**。

在模型體驗上，OpenAI 已經完成「快速對話」與「深度推理」的整併，推進至 **GPT-6 系列**：旗艦的 **GPT-6 Astra** 專攻高難度推理與多步驟代理；平衡的 **GPT-6 Sol** 是 Plus 訂戶的日常主力；輕量的 **GPT-6 Luna** 則服務免費版用戶。使用者不再需要在數十個代號之間猶豫，只需在「Instant 快速對話」與「Thinking 深度推理」之間切換。

Plus 方案有一個非常友善的設計：雖然深度推理、Deep Research 與 Codex 共用同一個「統一 Token 額度池」（受 5 小時滾動與每週上限約束），但**日常的 Instant 快速對話完全不扣除這個額度池**。這讓平常翻譯、查概念、潤稿幾乎沒有額度焦慮；只有當你長時間連續跑 Codex 重構或多輪深度研究時才容易撞牆。升級至 Pro 之後則會取消 5 小時滾動限制，改採 10 倍至 50 倍的大額度每週配額，並擴大上下文視窗至最高 400K tokens。

工程面最亮眼的資產是跨足四個端點的 **Codex**：雲端網頁版在隔離容器裡長跑背景任務，關掉電腦也會繼續執行；開源的 Rust 版 **Codex CLI** 直接在本地終端機與 OS 沙盒運作；IDE 擴充支援主流編輯器並能一鍵把重活丟上雲端；就連 iPhone 與 iPad 的 ChatGPT App 也能直接派工、看 Diff 並決定是否開 PR，再加上 GitHub `@codex review` 與 Slack 頻道協作，讓開發節奏不再綁死在座位前。

日常工具方面，**Deep Research** 會在動手搜尋數百網頁前先列計畫供確認，執行中途也能隨時插話修正方向；**Projects** 能把同一主題的參考檔與指令收在一起維持長記憶；**Scheduled Tasks** 則能用自然語言設定每日晨報或定時追蹤（留意 Project 內的排程無法直接讀取該 Project 上傳的檔案）。視覺創作方面，內建的 **GPT Image 2.5** 在多輪修圖一致性與圖內文字排版上表現出色，但務必注意一件事：**Sora 影片生成服務與 Videos API 已於 2026 年正式全面下線**，ChatGPT 方案目前已不再提供原生文字轉影片功能。

如果你希望靠一份 20 美元訂閱同時搞定日常問答、深度研究、修圖與跨裝置寫程式，ChatGPT Plus 是產品成熟度最高的選擇；唯有高度依賴 AI 影片生成的人，才需要另行搭配其他平台。

## 延伸閱讀

- [ChatGPT 主站](https://chatgpt.com/) ｜ [官方定價頁](https://chatgpt.com/pricing)
- [OpenAI Codex 開發者文件](https://developers.openai.com/codex) ｜ [Deep Research 介紹](https://openai.com/index/introducing-deep-research/)
- [Sora 停用說明頁](https://sora.chatgpt.com/sunset)
