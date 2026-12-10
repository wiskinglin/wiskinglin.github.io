# 一線工程師的逆風共識：別迷信黑箱框架與複雜多代理

除了大型模型廠的願景展示，在 AI Engineer World's Fair 與 Code Summit 上，許多已經把代理推上正式環境的一線架構師卻給出了相當冷靜、甚至有點反直覺的實戰經驗：不要把系統交給不透明的重型框架，把控制流、上下文與執行環境掌握在自己手裡。

HumanLayer 的 Dex Horthy 借鏡經典的 12-Factor App，提出了廣受共鳴的《12-Factor Agents》。他指出，正式環境裡最容易失控的，就是放任代理跑一個動輒五十步的「魔法迴圈」。比較可靠的工程做法，是只把模型當成「把自然語言轉成結構化工具呼叫」的零件，真正的流程分支、狀態機與重試上限（例如報錯回灌最多重試三次）則交由確定性程式碼接管。與其打造一個無所不能的大代理，拆成三到十步、職責單一的小代理再組裝，穩定度高出許多；甚至可以把「詢問人類核准」也設計成一個標準工具呼叫，讓代理能隨時暫停、從 Slack 或排程自然喚醒。

Devin 團隊共同創辦人 Walden Yan 則在《Don't Build Multi-Agents》一文中，潑了當時一窩蜂追捧「平行多代理架構」一盆冷水。他點出寫程式任務在硬拆成多個獨立子代理時，經常因為「資訊孤島」翻車：彼此看不到對方一路上發現的細節，只靠摘要傳遞就像玩傳話遊戲，結果兩個子代理各自做了不同的命名與資料結構假設，最後合併起來介面完全兜不攏。他的解法回歸「上下文工程（Context Engineering）」——強耦合的任務寧可維持單線性、共享完整執行軌跡，並在逼近視窗上限時透過專門的壓縮機制（Context Compaction）精煉歷史，只在任務彼此真正獨立時才平行拆分。

到了基礎設施層，Vercel 團隊點出了另一個現實瓶頸：當一位工程師開始同時啟動十個以上的代理時，卡住進度的往往不是模型速度，而是本機筆電的 CPU、記憶體與相依套件互相打架。解法是把「編排」留在熟悉的本機介面，把吃資源的建置、測試與隔離環境卸載到雲端沙盒或乾淨的 Git Worktree 中。換句話說，平行開發的上限，取決於你能多快開出互不污染的隔離環境。

## 延伸閱讀

- [AI Engineer — 12-Factor Agents 演講影片 (Dex Horthy)](https://www.youtube.com/watch?v=8kMaTybvDUw)
- [HumanLayer — 12-Factor Agents 開源原則與範例](https://github.com/humanlayer/12-factor-agents)
- [Cognition — Don't Build Multi-Agents (Walden Yan)](https://cognition.com/blog/dont-build-multi-agents)
