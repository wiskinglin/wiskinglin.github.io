# Anthropic：從終端實驗到高速迭代的 Claude Code

Claude Code 的起點非常樸素。創始人 Boris Cherny 當初只是做了一個內部小實驗：給模型一個終端機 Bash 工具，觀察它能不能自己摸索本機環境、讀檔並把問題解掉。這個實驗後來沒有走向獨立開發一個全新 IDE，而是刻意留在終端機裡。原因很務實——命令列工具能無縫嵌進工程師既有的編輯器、Git 與工具鏈，不需要強迫任何人換環境，同時又能透過 MCP 與自訂指令保留極高的改裝彈性。

在架構上，團隊也避開了傳統繁重的向量索引。他們發現與其預先建立一套容易過期的 RAG 資料庫，不如讓代理像資深工程師一樣，直接透過終端機搜尋工具主動探索程式碼庫，必要時再派出獨立的子代理（Subagents）處理局部調查，避免主對話視窗被大量搜尋雜訊塞滿。在日常節奏裡，團隊習慣先用規劃模式（Plan Mode）對齊修改藍圖，確認方向無誤後才動手寫碼，並把專案慣例精簡地記在 `CLAUDE.md`，搭配 Hooks 生命週期腳本做強制防呆。這套做法在 Anthropic 內部迅速普及，不只工程師使用，連非技術部門也開始用來整理檔案，進而催生出桌面代理 Claude Cowork。

工程架構之外，產品負責人 Cat Wu 在多次深度訪談中補上了另一塊關鍵拼圖：當寫程式的邊際成本驟降，產品團隊該怎麼運作？

在 Anthropic，動輒半年的產品路線圖與長篇規格書已經退場，取而代之的是以週甚至天為單位的「研究預覽版（Research Previews）」。團隊刻意卸下「一次做到完美」的包袱，把能跑通核心概念的原型盡早推到真實使用者面前，直接測試模型能力的實際邊界。當實作不再昂貴，產品經理最稀缺的能力變成兩件事：一是決定「什麼不該做」的產品品味，二是建立嚴謹的評測迴圈（Evals），讓系統能夠量測並修正最後那最棘手的 5% 錯誤。

更有趣的是他們「為下一代模型預留空間」的思維。團隊會刻意在今天先做出現行模型還不夠完美、但互動雛形已經成立的功能；等到下一代模型補上能力缺口時，產品體驗就會自然躍升，而不必等模型問世後才從頭設計。這種高度默契的推進節奏，也仰賴技術負責人與產品經理之間極低的溝通摩擦——前者拉出半年後的願景，後者鋪出今天就能落地的路徑，先做出來再快速修正。

## 延伸閱讀

- [Anthropic — How we Claude Code](https://www.youtube.com/watch?v=IlqJqcl8ONE)
- [The Pragmatic Engineer — Building Claude Code with Boris Cherny](https://www.youtube.com/watch?v=julbw1JuAz0)
- [Lenny's Podcast — How Anthropic's Product Team Moves Faster Than Anyone (Cat Wu)](https://www.youtube.com/watch?v=e72aZmwQiHk)
- [Claude Code 官方文件](https://code.claude.com/docs)
