# 本機 LLM 推論引擎與管理軟體

挑好硬體方向後，下一步是決定用哪一層軟體把模型跑起來、並接進日常的寫程式與代理工作流。整個本機大語言模型生態大致分成三層：底層推論引擎、個人桌面工具，以及偏向多人或併發使用的伺服器與前端介面。

站在最底層的基石是開源的 `llama.cpp`，它以純 C/C++ 編寫、定義了普及度最高的 GGUF 量化格式，同時支援 NVIDIA CUDA 與 Apple Metal，不需要笨重的 Python 環境就能直接啟動相容 OpenAI 規格的 HTTP 伺服器。在 Mac 陣營裡，Apple 官方開源的 `MLX` 與 `mlx-lm` 則是針對統一記憶體量身打造的原生框架，省去了傳統 CPU 與 GPU 之間反覆搬移資料的開銷，在 M 系列晶片上往往能榨出比通用引擎更流暢的推論速度。

對多數個人使用者而言，最順手的入口是站在這些引擎之上的管理工具。**Ollama** 把下載、切換與常駐模型簡化成類似 Docker 的指令體驗，預設開在 `localhost:11434`，除了標準 OpenAI 相容端點，也同時支援 Anthropic Messages API，可以直接讓支援自訂端點的寫程式代理接上本機模型；在 macOS 上更會自動針對相容權重切換至 MLX 加速。偏愛圖形介面的人通常會選擇 **LM Studio**（免費可商用，提供開發者伺服器與 `lms` 命令列工具）或完全開源的 **Jan**，它們在下載前就會先幫你檢查顯存或統一記憶體是否足夠，避免載入過大模型直接當機。若核心需求是把本機 PDF 與筆記變成離線知識庫，**AnythingLLM** 直接把文件解析與向量資料庫打包好，幾乎免設定就能問答。

當使用情境從單人試玩跨入 NVIDIA 高階卡、DGX Spark 或多代理同時併發呼叫時，就輪到生產級推論伺服器上場。**vLLM** 以 PagedAttention 與連續批次處理成為業界標準，完整吃下 CUDA、FP8 與 Blackwell 原生 NVFP4 加速（在 Mac 上亦有社群維護的 `vllm-metal` 外掛）；**SGLang** 則透過 RadixAttention 高度最佳化多輪對話快取復用，特別適合反覆讀取同一段系統提示詞的複雜 Agent 迴圈。若想替團隊或自己架一個像 ChatGPT 一樣好用的網頁前端，在這些推論引擎外面套一層 **Open WebUI**，就能統一管理多個本機與雲端模型並串接 MCP 工具。

把本機模型接進 OpenClaw、Hermes Agent 或 Continue 等工具時，幾乎都走同一套 OpenAI 相容端點（例如 Ollama 的 `http://localhost:11434/v1` 或 LM Studio 的 `http://localhost:1234/v1`）。實務上最常踩到的兩個坑，一是忘了拉高上下文長度（代理會塞入大量工具定義與記憶檔，建議至少調到 32K 到 64K），二是選了未經工具呼叫微調的權重，導致代理動不動就輸出壞掉的格式。另外要留意，像 Cursor 這類請求必須經過雲端組裝上下文的工具，無法直接連本機 `localhost`，需要額外開隧道工具；若想追求純離線零延遲的本機寫程式輔助，直接用 Continue 搭配 1.5B 小模型負責行內自動補全、7B 模型處理局部改寫，手感會乾脆許多。

## 延伸閱讀

- [Ollama 官方網站](https://ollama.com) ｜ [LM Studio](https://lmstudio.ai)
- [llama.cpp 開源專案](https://github.com/ggml-org/llama.cpp) ｜ [Apple MLX](https://github.com/ml-explore/mlx)
- [vLLM 官方文件](https://docs.vllm.ai/) ｜ [SGLang 官方文件](https://docs.sglang.ai/)
- [Open WebUI](https://openwebui.com) ｜ [AnythingLLM](https://anythingllm.com)
