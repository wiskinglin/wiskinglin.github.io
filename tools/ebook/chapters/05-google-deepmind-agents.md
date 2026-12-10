# Google 與 DeepMind：統一底座與主動式雲端工程

Google 與 DeepMind 在代理式開發上的佈局，清楚展現了從「編輯器側欄聊天」轉向「代理優先（Agent-First）」的架構收斂。他們沒有讓 IDE 插件、終端機與雲端工具各自演進成互不相容的產品，而是以一套共用核心底座貫穿所有介面，並區分出即時編排與背景維運兩條主線。

在即時編排這端，Google Antigravity 扮演總指揮中心的角色，涵蓋獨立桌機應用、編輯器整合、Python SDK，以及以 Go 語言重寫的終端機介面 `agy`（承接早期 Node.js 版 Gemini CLI 的體驗）。因為桌面端、終端機與雲端執行環境共用同一個核心執行底座（Antigravity Harness），專案規則、MCP 工具、技能包與安全權限在不同介面間能維持一致行為。透過多代理編排機制，工程師可以把跨模組實作、測試與真實瀏覽器畫面驗證拆派給不同角色平行推進，並在同一平台內視任務需求調度 Gemini 或其他前沿模型，避免工作流被單一模型綁死。

在非同步維運這端，Google Labs 推出的 Jules 則深度整合進 GitHub 流程。面對升級套件相依、補齊單元測試或修復已知 Issue 這類繁瑣卻耗時的例行維護，Jules 會把專案複製進隔離的 Google Cloud 虛擬機，在背景完成規劃、改碼與驗證，最後直接開出一張乾淨的 Pull Request，讓工程師只需專注於審查差異與測試證據。

值得留意的是，Google Labs 在研究中指出了一個更深層的轉折：當代理已經具備基本的「自主執行」能力後，下一階段真正拉開體驗差距的是「主動洞察策略（Insight Policy）」——也就是代理能不能精準判斷什麼風險值得立刻打斷人類、該附上哪些證據，以及在沒必要時保持安靜，不製造無謂的干擾。

## 延伸閱讀

- [Google Blog — Google Antigravity 與開發者平台介紹](https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/)
- [Google Antigravity 官方網站](https://antigravity.google/)
- [Google Blog — Jules 非同步程式開發代理介紹](https://blog.google/innovation-and-ai/models-and-research/google-labs/jules/)
- [Google Jules 官方網站](https://jules.google/)
