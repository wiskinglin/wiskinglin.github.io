# Perplexity AI：強制附來源的研究樞紐與 Comet 瀏覽器

與前面幾家從聊天視窗長出工具的路線不同，Perplexity AI 從第一天起就把自己定位成「答案引擎（Answer Engine）與研究工作台」。它不是先憑模型記憶作答、偶爾才聯網，而是把即時搜尋與檢索增強生成當作預設主幹，每一段論述都強制附上可一鍵回查的行內引用連結，大幅壓低查證幻覺的時間成本。

個人方案結構相當單純：免費版提供無限次基本聯網搜尋，但高階的 Pro Search 每日僅少量體驗、Deep Research 每月限一次，且無法手動挑選模型。主力方案 **Perplexity Pro（$20/月，年繳 $200 折合 $17/月；教育驗證另享 $10/月）** 解鎖了高額度多輪檢索、**手動切換多家前沿模型**（包含自家專精低幻覺檢索的 Sonar，以及 GPT、Claude、Gemini 等主流模型）、高配額 **Deep Research**、產出互動成品的 **Labs**，以及 **Comet AI 瀏覽器**的完整代理能力。至於每月 200 美元的 **Max**，則專為每天大量跑深度研究與自動化管線的重度研究人員設計。

隱私方面有一個實務細節值得先處理：個人版帳號預設開啟「AI Data Retention」，意即提問與上傳檔案可能用於模型改進。若不希望個人調研資料進入訓練集，建議註冊後立刻到設定的 Preferences 分頁手動關閉（注意此設定僅對關閉後的新互動生效；處理高度機密資料仍應評估承諾永不訓練的企業版）。

除了招牌的即時查證，三個延伸功能把 Perplexity 從搜尋框升級成了完整研究管線。**Deep Research** 會在兩到四分鐘內自主拆解子問題、掃描上百份網頁並動態修正方向，交出結構完整的長篇調研報告。**Perplexity Labs**（Pro 以上專屬）進一步結合程式碼執行環境，能把查到的資料直接轉成試算表、視覺化儀表板或可互動的輕量網頁小工具。而基於 Chromium、免費下載的 **Comet 瀏覽器**，在登入 Pro 帳號後除了跨分頁即時比對長文件，還解鎖了 **Browser Agent**，能直接幫你跑跨頁比價、資料蒐集與重複性網頁操作。

在個人工作流裡，Perplexity 並不打算取代你的寫程式編輯器，也未必適合無中生有的長篇創意寫作；它最無可取代的角色是「與外部世界同步的事實樞紐」。實務上最順手的接力方式，是動手寫程式前先用 Perplexity 查證最新套件版本、API 異動與架構選型，把確認過來源的精簡結論餵給寫程式代理，徹底避免寫程式工具因為訓練資料過期而寫出一堆過時語法。如果預算允許配置兩份 20 美元訂閱，「一份主力推理與寫程式平台＋一份 Perplexity Pro 負責聯網查證與研究」，往往是互補度最高的黃金雙軌。

## 延伸閱讀

- [Perplexity AI 主站](https://www.perplexity.ai/) ｜ [Pro 方案說明](https://www.perplexity.ai/pro)
- [Comet AI 瀏覽器](https://www.perplexity.ai/comet) ｜ [Deep Research 介紹](https://www.perplexity.ai/hub/blog/introducing-perplexity-deep-research)
- [Perplexity Labs 介紹](https://www.perplexity.ai/hub/blog/introducing-perplexity-labs)
