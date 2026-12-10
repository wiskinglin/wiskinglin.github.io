# 本地端大語言模型（Local LLM）推論與管理應用總覽

> **最後更新：2026-12-08**  
> 本筆記彙整截至 2026 年底主流本地端大語言模型（Local LLM）推論引擎、桌面管理工具與伺服器框架，完整涵蓋 **NVIDIA 顯卡（CUDA）** 與 **Apple Silicon（Mac Metal / MLX）** 兩大硬體陣營，並整理硬體選型對照與 Agent 工具串接實務。

---

## 一、官方網址總覽

| 工具名稱 | 定位分類 | 官方網站 | 官方 GitHub / 文件 | 授權與收費模式 |
| :--- | :--- | :--- | :--- | :--- |
| **Ollama** | 跨平台 CLI / 本機模型執行環境 | [ollama.com](https://ollama.com) | [github.com/ollama/ollama](https://github.com/ollama/ollama) | MIT 開源免費（另有雲端選配服務） |
| **LM Studio** | 跨平台桌面 GUI＋開發者伺服器 | [lmstudio.ai](https://lmstudio.ai) | [github.com/lmstudio-ai](https://github.com/lmstudio-ai) | 閉源免費（個人與企業商用皆免費） |
| **llama.cpp** | 跨平台 C/C++ 底層推論引擎 | — | [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) | MIT 開源免費 |
| **Open WebUI** | 自架全功能網頁對話與管理介面 | [openwebui.com](https://openwebui.com) | [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) | 原始碼可用（BSD-3-Clause 衍生條款，保留品牌免費；去品牌／大型企業需授權） |
| **vLLM** | 高吞吐生產級推論伺服器 | [docs.vllm.ai](https://docs.vllm.ai/) | [github.com/vllm-project/vllm](https://github.com/vllm-project/vllm) | Apache-2.0 開源免費 |
| **SGLang** | 高效能結構化生成與推論伺服器 | [docs.sglang.ai](https://docs.sglang.ai/) | [github.com/sgl-project/sglang](https://github.com/sgl-project/sglang) | Apache-2.0 開源免費 |
| **Apple MLX / mlx-lm** | Apple Silicon 原生機器學習／LLM 框架 | — | [github.com/ml-explore/mlx](https://github.com/ml-explore/mlx) / [github.com/ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm) | MIT 開源免費 |
| **Jan** | 離線優先開源桌面聊天與 API 應用 | [jan.ai](https://jan.ai/) | [github.com/janhq/jan](https://github.com/janhq/jan) | Apache-2.0 開源免費 |
| **AnythingLLM** | 全方位本機 RAG 知識庫與工作區應用 | [anythingllm.com](https://anythingllm.com) | [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) | MIT 開源免費（桌面版與自架版皆免費） |

> **相關硬體與串接生態參考連結**：  
> NVIDIA DGX Spark：[nvidia.com/en-us/solutions/dgx-spark](https://www.nvidia.com/en-us/solutions/dgx-spark/) ｜ vLLM Apple Silicon 外掛：[github.com/vllm-project/vllm-metal](https://github.com/vllm-project/vllm-metal) ｜ Continue：[continue.dev](https://continue.dev) ｜ Cursor：[cursor.com](https://cursor.com) ｜ OpenClaw：[openclaw.ai](https://openclaw.ai)

---

## 二、核心工具逐一盤點

### 1. Ollama
- **定位**：最普及的本機 LLM 執行環境與指令列工具（類似模型界的 Docker），主打一行指令下載、執行與常駐本機推論服務。
- **官方網址**：[ollama.com](https://ollama.com) ｜ [github.com/ollama/ollama](https://github.com/ollama/ollama)
- **支援硬體**：
  - **NVIDIA**：完整支援 CUDA 加速（Windows / Linux）。
  - **Apple Silicon**：支援 Metal 與原生 **Apple MLX** 雙引擎架構，針對相容模型自動切換至 MLX 以提升 Mac 推論與 Prefill 速度。
- **支援格式**：GGUF（透過 `llama.cpp` 跨平台執行，支援自訂 `Modelfile` 匯入）、Safetensors / MLX（macOS 原生加速）。
- **OpenAI 相容 API 與 Tool Calling**：
  - 預設監聽 `http://localhost:11434`，提供完整 OpenAI 相容端點（`/v1/chat/completions`、`/v1/embeddings`）。
  - 同步相容 **Anthropic Messages API**（`/v1/messages`），可直接讓 Claude Code 等工具透過環境變數接上本機模型。
  - 支援原生多輪 Tool / Function Calling（需搭配支援工具呼叫的模型如 Qwen、Llama、Gemma 等）。
- **免費／開源**：核心軟體採 **MIT 授權**完全開源免費。

### 2. LM Studio
- **定位**：體驗最精緻的跨平台桌面端 Local LLM 管理軟體，整合模型搜尋、硬體記憶體相容性提示、圖形化聊天、開發者伺服器與 Headless CLI（`lms` / `llmster`）。
- **官方網址**：[lmstudio.ai](https://lmstudio.ai) ｜ [github.com/lmstudio-ai](https://github.com/lmstudio-ai)
- **支援硬體**：
  - **NVIDIA**：完整支援 CUDA 加速（亦支援 Vulkan / ROCm）。
  - **Apple Silicon**：原生支援 Metal（GGUF）與 **Apple MLX**（`mlx-engine`），可直接下載與執行 MLX 量化模型。
- **支援格式**：GGUF、Apple MLX。
- **OpenAI 相容 API 與 Tool Calling**：
  - 內建本機伺服器（預設 `http://localhost:1234/v1`），完整支援 OpenAI 相容端點、結構化輸出與原生 Tool Calling。
  - 提供 `lms` CLI（如 `lms server start`、`lms load`）與官方 Python / TypeScript SDK，適合腳本化與 Agent 開發。
- **免費／開源**：**閉源但免費**，官方政策明確開放個人與企業內部商用免費（Free for Work）；惟各模型權重仍須遵守其自身授權。

### 3. llama.cpp
- **定位**：整個本地端輕量推論生態系的 C/C++ 底層基石，無需 Python 環境即可編譯運行，內建高效能 HTTP 伺服器 `llama-server`。
- **官方網址**：[github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)（由 `ggml-org` 維護）
- **支援硬體**：
  - **NVIDIA**：原生 CUDA 最佳化（支援多卡切分、FlashAttention、KV Cache 量化）。
  - **Apple Silicon**：原生 Metal GPU 加速與統一記憶體零拷貝支援（亦涵蓋 Vulkan、ROCm、純 CPU 混合推論）。
- **支援格式**：GGUF 標準制定者，支援極細粒度的量化格式（Q2_K、Q4_K_M、Q6_K、Q8_0、IQ 系列等）。
- **OpenAI 相容 API 與 Tool Calling**：`llama-server` 原生提供 OpenAI 相容 API（`/v1/chat/completions`、`/v1/embeddings`）與 Tool / Function Calling 解析，並內建輕量 Web UI。
- **免費／開源**：**MIT 授權**完全開源免費。

### 4. Open WebUI
- **定位**：功能最齊全的自架網頁版 AI 前端與團隊管理介面（類 ChatGPT 介面），本身不負責底層模型推論，而是統一串接 Ollama、vLLM、LM Studio 或雲端 OpenAI 相容 API。
- **官方網址**：[openwebui.com](https://openwebui.com) ｜ [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui)
- **支援硬體**：純前端／應用層服務（Docker 或 Python 執行），硬體加速完全取決於後端串接的推論引擎（NVIDIA CUDA 或 Apple Silicon 皆可透過後端使用）。
- **支援格式**：不直接載入模型檔；支援所有透過 Ollama API 或 OpenAI 相容 API 提供的模型格式。
- **OpenAI 相容 API 與 Tool Calling**：完整支援串接 OpenAI 相容後端，並內建 RAG 文件上傳、網頁搜尋、自訂 Python Tools / Functions 與 MCP 工具整合。
- **免費／開源**：採 **Source-available 授權**（基於 BSD-3-Clause 加入品牌保留條款）。保留「Open WebUI」品牌供個人與一般內部使用免費；若需白牌化（去品牌）或超大型企業合規部署則需購買 Enterprise 授權。

### 5. vLLM
- **定位**：業界標準的高吞吐、生產級 LLM 推論伺服器，主打 PagedAttention 與 Continuous Batching，適合多人併發、Agent 多工呼叫與伺服器部署。
- **官方網址**：[docs.vllm.ai](https://docs.vllm.ai/) ｜ [github.com/vllm-project/vllm](https://github.com/vllm-project/vllm)
- **支援硬體**：
  - **NVIDIA**：核心主力平台，完整支援 CUDA、FlashInfer、多卡 Tensor Parallelism，以及 Blackwell 世代的原生 FP4 硬體加速。
  - **Apple Silicon**：透過官方社群維護的硬體外掛 **[vllm-metal](https://github.com/vllm-project/vllm-metal)**，以 Apple MLX 為底層運算引擎，支援在 macOS 上運行併發服務與 PagedAttention Metal 核心。
- **支援格式**：Hugging Face Safetensors（FP16 / BF16）、**FP8**、**NVFP4**（NVIDIA Blackwell 限定）、AWQ、GPTQ、實驗性 GGUF。
- **OpenAI 相容 API 與 Tool Calling**：原生提供完整 OpenAI 相容伺服器，支援 `--enable-auto-tool-choice` 與多種 `--tool-call-parser`（如 `llama3_json`、`hermes`、`mistral`、`qwen` 等）及結構化輸出。
- **免費／開源**：**Apache-2.0 授權**完全開源免費。

### 6. SGLang
- **定位**：專為複雜 Agent 工作流、多輪對話快取復用（RadixAttention）與結構化輸出最佳化的高效能推論框架，在多步驟代理與高併發場景表現亮眼。
- **官方網址**：[docs.sglang.ai](https://docs.sglang.ai/) ｜ [github.com/sgl-project/sglang](https://github.com/sgl-project/sglang)
- **支援硬體**：
  - **NVIDIA**：核心主力平台，深度最佳化 CUDA、FlashInfer / CUTLASS 核心與 Blackwell NVFP4 推論。
  - **Apple Silicon**：提供原生 **MLX / Metal 後端**（`SGLANG_USE_MLX=1` 與 `sgl-kernel` Metal 編譯路徑），可在 macOS 上啟動本機推論伺服器。
- **支援格式**：Safetensors（FP16 / BF16）、**FP8**、**NVFP4**（NVIDIA 限定）、AWQ、GPTQ，以及 macOS 下的 MLX 相容格式。
- **OpenAI 相容 API 與 Tool Calling**：完整支援 OpenAI 相容 API、透過 `--tool-call-parser` 啟用各模型家族的 Function Calling，並內建 Model Gateway 路由能力。
- **免費／開源**：**Apache-2.0 授權**完全開源免費。

### 7. Apple MLX / mlx-lm
- **定位**：Apple 官方開源的陣列運算框架（MLX）與專屬大語言模型套件（`mlx-lm`），專為 Apple Silicon 統一記憶體架構量身打造，免除 CPU/GPU 之間的資料搬移開銷。
- **官方網址**：[github.com/ml-explore/mlx](https://github.com/ml-explore/mlx) ｜ [github.com/ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm)
- **支援硬體**：
  - **NVIDIA**：**不支援**（專為 Apple Silicon 設計；雖有實驗性 CUDA 陣列後端探討，但實務 LLM 部署僅用於 Mac）。
  - **Apple Silicon**：**原生最佳化主力**（M1 / M2 / M3 / M4 / M5 全系列），充分發揮統一記憶體與 GPU / Neural Accelerator 效能。
- **支援格式**：**MLX 原生格式**（Safetensors＋MLX 4-bit / 8-bit 區塊量化，Hugging Face 上已有大量 `mlx-community` 現成權重），支援本機 LoRA / QLoRA 微調。
- **OpenAI 相容 API 與 Tool Calling**：`mlx_lm.server` 內建輕量級 OpenAI 相容 API 伺服器，支援對話與工具呼叫格式；若需更完整企業級併發控制，可搭配 `vllm-metal` 或 LM Studio / Ollama 的 MLX 引擎。
- **免費／開源**：**MIT 授權**完全開源免費。

### 8. Jan
- **定位**：由 Menlo Research 維護的 100% 離線優先開源桌面 AI 應用（ChatGPT 開源桌面替代品），介面簡潔且內建模型市集與本機 API 伺服器。
- **官方網址**：[jan.ai](https://jan.ai/) ｜ [github.com/janhq/jan](https://github.com/janhq/jan)
- **支援硬體**：
  - **NVIDIA**：支援 CUDA / Vulkan GPU 加速（Windows / Linux）。
  - **Apple Silicon**：支援 Metal（GGUF）與原生 **MLX** 框架加速。
- **支援格式**：GGUF、MLX（亦可透過設定串接雲端 API 作為備援）。
- **OpenAI 相容 API 與 Tool Calling**：內建本機 API 伺服器（預設 `http://localhost:1337`），相容 OpenAI API 規格，支援串接外部工具與 MCP 擴充。
- **免費／開源**：**Apache-2.0 授權**完全開源免費。

### 9. AnythingLLM
- **定位**：主打「開箱即用本機 RAG（檢索增強生成）」的全方位工作區應用，內建文件解析、向量資料庫（LanceDB）與多模型串接，不需自己寫程式即可把 PDF／筆記轉成私有知識庫。
- **官方網址**：[anythingllm.com](https://anythingllm.com) ｜ [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm)
- **支援硬體**：
  - **NVIDIA**：桌面版內建推論引擎支援 CUDA，亦可外接 Ollama / LM Studio / vLLM。
  - **Apple Silicon**：支援 macOS 原生桌面版 Metal 加速，或外接 Ollama / LM Studio 的 MLX 後端。
- **支援格式**：內建 GGUF 本機執行能力；外接後端時不限格式（同時支援本機 Embedding 模型）。
- **OpenAI 相容 API 與 Tool Calling**：提供開發者 API 與內建 `@agent` 代理模式（支援網頁抓取、SQL 查詢、自訂 Agent Skills 與 MCP 工具呼叫）。
- **免費／開源**：**MIT 授權**開源免費（桌面版與 Docker 自架版皆免費，另有付費託管雲服務）。

### 核心工具規格快查表

| 工具 | NVIDIA (CUDA) | Apple Silicon | 主要支援格式 | OpenAI API | Tool Calling | 授權／費用 |
| :--- | :---: | :---: | :--- | :---: | :---: | :--- |
| **Ollama** | 原生支援 | Metal + MLX | GGUF、MLX / Safetensors | 支援（＋Anthropic API） | 支援 | MIT 開源免費 |
| **LM Studio** | 原生支援 | Metal + MLX | GGUF、MLX | 支援 | 支援 | 閉源免費（含商用） |
| **llama.cpp** | 原生支援 | Metal | GGUF | 支援（`llama-server`） | 支援 | MIT 開源免費 |
| **Open WebUI** | 依後端而定 | 依後端而定 | 依後端（API 串接） | 支援（前端聚合） | 支援（Tools / MCP） | Source-available（保留品牌免費） |
| **vLLM** | 核心主力 | `vllm-metal` (MLX) | Safetensors、FP8、NVFP4、AWQ/GPTQ | 支援 | 支援 | Apache-2.0 開源免費 |
| **SGLang** | 核心主力 | MLX / Metal 後端 | Safetensors、FP8、NVFP4、AWQ/GPTQ | 支援 | 支援 | Apache-2.0 開源免費 |
| **Apple MLX / mlx-lm** | 不支援 | 原生最佳化主力 | MLX（4-bit / 8-bit Safetensors） | 支援（`mlx_lm.server`） | 支援 | MIT 開源免費 |
| **Jan** | CUDA / Vulkan | Metal + MLX | GGUF、MLX | 支援（Port 1337） | 支援（含 MCP） | Apache-2.0 開源免費 |
| **AnythingLLM** | 內建＋外接 | 內建＋外接 | GGUF＋外接不限 | 支援（含 `@agent`） | 支援（Skills / MCP） | MIT 開源免費 |

---

## 三、NVIDIA 顯卡 vs. Apple Silicon 路線對照表

本地端 LLM 推論速度受兩大物理指標主導：**「記憶體容量（VRAM / Unified Memory）」決定裝得下多大的模型與上下文（KV Cache）**；**「記憶體頻寬（GB/s）」決定單人生成文字的速度（Decode tokens/s）**；而 **「算力（Tensor Core TFLOPS）」則決定長提示詞的讀取速度（Prefill / TTFT）與多人併發吞吐**。

| 硬體路線與代表機型 | 可用記憶體容量 | 記憶體頻寬 | 主力引擎與量化格式 | 實際跑得動的模型規模 | 核心優勢 | 主要瓶頸與限制 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **現有低顯存筆電／桌機**<br>（例：RTX 3060 6GB） | 6 GB GDDR6 | ~336 GB/s | Ollama / LM Studio / `llama.cpp`<br>（CUDA + GGUF Q4_K_M） | • Embedding 模型（極快）<br>• 1.5B–4B 小模型（分類／路由／自動補全）<br>• **7B–8B Q4_K_M 為實務極限**（僅約 4.5–5 GB，留給 KV Cache 空間極小） | 零額外購機成本；6GB 內全載入 GPU 時單人生成速度極快（常達 40–60+ tok/s）；非常適合當雲端 Agent 的「免費本機手腳」 | 無法承載 14B+ 模型或 32K+ 長上下文；一旦溢出到系統 RAM 速度會驟降至個位數；複雜多輪 Tool Calling 易失準 |
| **中高階 Mac 統一記憶體**<br>（Mac mini M4 Pro 64GB） | 64 GB LPDDR5x<br>（預設約 48 GB 可供 GPU） | **273 GB/s** | Apple MLX (`mlx-lm`) / LM Studio / Ollama<br>（MLX 4-bit / GGUF） | • 14B–32B 4-bit 模型（極順暢）<br>• 70B 4-bit（約 40 GB，可載入但偏慢）<br>• MoE 模型如 Qwen3 / Mixtral 表現極佳 | 性價比高的大容量統一記憶體；體積小、極度靜音、待機功耗低，適合 24/7 常駐跑個人 Agent | **頻寬僅 273 GB/s**：載入 32B–70B 密集模型時 Decode 速度較慢（70B 僅個位數 tok/s）；長上下文 Prefill 算力明顯弱於 NVIDIA 獨顯 |
| **高階 Mac Studio**<br>（M4 Max 128GB / M2·M3 Ultra 192–512GB） | 128 GB – 512 GB 統一記憶體 | **410–546 GB/s**（Max）<br>**800–819 GB/s**（Ultra） | Apple MLX / `vllm-metal` / LM Studio / Ollama | • 70B 4-bit / 8-bit 順暢運行<br>• 超大型 MoE（如 DeepSeek 671B 量化版需 512GB Ultra） | 消費級市場唯一能以單機低功耗裝下 100B–600B+ 模型權重的方案；Ultra 級別 800+ GB/s 頻寬讓單人體驗極佳 | 缺乏原生 FP4/FP8 Tensor Core；高併發批次處理與超長 Context Prefill（數萬 tokens 提示詞）仍落後同價位 NVIDIA 算力卡 |
| **NVIDIA 消費級高階顯卡**<br>（例：RTX 4090 24GB / RTX 5090 32GB） | 24 GB – 32 GB GDDR6X / GDDR7 | ~1,008 GB/s（4090）<br>~1,792 GB/s（5090） | vLLM / SGLang / Ollama / `llama.cpp`<br>（CUDA + FP8 / NVFP4 / GGUF） | • 14B–32B（4-bit / NVFP4）極速運行<br>• 支援高併發、長上下文與即時編碼輔助 | **極致 Prefill 算力與頻寬**：長上下文首字延遲（TTFT）極低；RTX 5090 原生支援 Blackwell **NVFP4** 加速 | 單卡顯存上限 24–32 GB，裝不下 70B+ 大模型；滿載功耗高（450W–575W）、發熱與風扇噪音明顯 |
| **NVIDIA 桌面 AI 工作站**<br>（**DGX Spark / GB10**） | **128 GB LPDDR5x** 統一記憶體 | **273 GB/s** | NVIDIA AI Stack、**vLLM**、**SGLang**、TensorRT-LLM<br>（CUDA + 原生 **NVFP4**） | • 最高可運行 **~200B 參數**等級的 FP4 量化模型<br>• 70B 級別模型搭配長上下文與多 Agent 迴圈 | 結合「128 GB 大統一記憶體」與「Blackwell **NVFP4 Tensor Core**（500 TFLOPS dense / 1 PetaFLOP sparse）」；約 240W 桌面體積、完整 CUDA 企業級工具鏈 | 頻寬與 Mac mini M4 Pro 同為 273 GB/s，純單人無批次的大型密集模型 Decode 仍受頻寬天花板限制，其最大威力在 **NVFP4 算力、長 Prompt Prefill、批次推論與微調** |

### 關鍵實務解讀
1. **RTX 3060 6GB 的正確定位**：別強求它當主力大腦。6GB 顯存扣除系統佔用後，實務上跑 **Embedding（如 `nomic-embed-text` / `bge-m3`）**、**1.5B–3B 程式碼補全（`qwen2.5-coder:1.5b`）** 或 **7B–8B Q4_K_M** 做資料分類、摘要、路由才是最佳解；複雜推理直接交給雲端模型。
2. **Mac mini 64GB vs. Mac Studio**：Mac mini M4 Pro 64GB 雖然裝得下 70B 模型，但受限於 273 GB/s 頻寬，實務甜蜜點落在 **14B–32B 密集模型** 或 **啟用參數小（Active Parameters 3B–12B）的 MoE 模型**。若目標是順跑 70B+，記憶體頻寬翻倍以上的 Mac Studio（M4 Max / Ultra）才是分水嶺。
3. **DGX Spark（128GB）與 Mac 的本質差異**：兩者都有 128 GB 統一記憶體且 DGX Spark 與 Mac mini M4 Pro 頻寬同為 273 GB/s，但 DGX Spark 內建 Blackwell **NVFP4** 算力核心並直通完整 **CUDA / vLLM / SGLang** 生態，因此在「讀取數萬字程式碼／Agent 記憶檔（Prefill）」、「多代理併發呼叫」與「本機微調」上大幅領先 Mac。

---

## 四、與 Agent 工具串接用法

大多數現代 Agent 與 IDE 工具都支援透過 **OpenAI-compatible API** 連接本機推論伺服器。串接前請先準備好本機端點：

- **Ollama 啟動與端點**：
  ```bash
  ollama pull qwen2.5-coder:7b
  ollama serve
  # OpenAI 相容 Base URL: http://localhost:11434/v1（API Key 填任意字串如 "ollama"）
  # Anthropic 相容 Base URL: http://localhost:11434（供 Claude Code 等工具使用）
  ```
- **LM Studio 啟動與端點**：
  在 UI 的 **Developer / Local Server** 頁籤點擊 **Start Server**，或使用 CLI：
  ```bash
  lms load <model-name>
  lms server start
  # OpenAI 相容 Base URL: http://localhost:1234/v1（API Key 填 "lm-studio" 或 "not-needed"）
  ```

> **Agent 串接兩大黃金守則**：  
> 1. **拉高 Context Length**：自主代理會塞入大量工具定義（Tool Schemas）與記憶檔（如 `MEMORY.md`），請務必在 Ollama（`num_ctx`）或 LM Studio 模型設定中將上下文至少調至 **32K–64K**，否則工具呼叫極易截斷失敗。  
> 2. **選用原生支援 Tool Calling 的模型**：優先選用 Qwen 2.5 / Qwen 3（含 Coder 系列）、Llama 3.1/3.3、Hermes 系列等經工具呼叫微調的權重。

### 1. 串接 OpenClaw
OpenClaw 原生支援透過互動式精靈或設定檔對接 Ollama 與 LM Studio：
- **方式 A（互動式指令）**：執行 `openclaw onboard`，選擇 `Ollama` 或 `LM Studio`，填入 `http://localhost:11434/v1` 或 `http://localhost:1234/v1` 與對應模型 ID。
- **方式 B（非互動指令或 `config.yaml`）**：
  ```yaml
  providers:
    local_openai:
      api: openai-completions
      baseUrl: http://localhost:1234/v1   # Ollama 改為 http://localhost:11434/v1
      apiKey: not-needed
      model: qwen2.5
  ```
  設定完成後執行 `openclaw gateway restart` 套用。

### 2. 串接 Hermes Agent
在 Hermes Agent（Nous Research）的桌面設定或設定檔中，將供應商類型設為 **Custom / OpenAI-Compatible**：
- **Base URL**：`http://localhost:11434/v1`（Ollama）或 `http://localhost:1234/v1`（LM Studio）
- **API Key**：`ollama` 或 `dummy-key`
- **Model Name**：完全對應本機已載入的模型標籤（Tag / Model ID）

### 3. 串接 Cursor（需注意網路架構限制）
- **重要限制**：Cursor 的自訂模型請求會經過其雲端伺服器組裝上下文，因此**無法直接連線 `http://localhost:11434` 或 `1234`**，必須提供**公開 HTTPS 網址**。
- **實務作法**：
  1. 使用 `ngrok http 11434`（或 `1234`）或 Cloudflare Tunnel 將本機埠映射為公開 HTTPS URL（例：`https://xxxx.ngrok-free.app`）。
  2. 開啟 **Cursor Settings → Models**，啟用 **Override OpenAI Base URL**，填入 `https://xxxx.ngrok-free.app/v1`。
  3. **OpenAI API Key** 填入任意佔位字串（如 `sk-local`），並在模型清單新增與本機一致的模型名稱。
  *(註：考量安全與延遲，Cursor 仍以雲端主力模型為主；若追求純離線零延遲本機寫程式，建議改用下方的 Continue。)*

### 4. 串接 Continue（VS Code / JetBrains 純本機直連）
Continue 直接在 IDE 本機端運作，**無需 Tunnel 即可直連 `localhost`**。編輯 `~/.continue/config.yaml`：
```yaml
name: Local LLM Config
version: 0.0.1
schema: v1
models:
  # 主力對話與編輯（可改 provider: lmstudio 與 apiBase: http://localhost:1234/v1）
  - name: Qwen2.5 Coder 7B
    provider: ollama
    model: qwen2.5-coder:7b
    apiBase: http://localhost:11434
    roles:
      - chat
      - edit
      - apply

  # 低顯存必備：用 1.5B 小模型專責行內自動補全（極速、不卡頓）
  - name: Qwen2.5 Coder 1.5B Autocomplete
    provider: ollama
    model: qwen2.5-coder:1.5b
    apiBase: http://localhost:11434
    roles:
      - autocomplete
```

### 5. 串接 Open WebUI
- **對接 Ollama**：透過 Docker 啟動 Open WebUI 時帶入環境變數 `OLLAMA_BASE_URL=http://host.docker.internal:11434`，系統會自動偵測所有本機已下載模型。
- **對接 LM Studio / vLLM / SGLang**：進入 **Admin Panel → Settings → Connections → OpenAI API**，新增本機端點（如 `http://host.docker.internal:1234/v1`）與任意 API Key，即可在統一網頁介面中自由切換各後端模型，並搭配內建 RAG 知識庫與工具使用。

---

## 五、選型建議總結

| 使用者情境與現有設備 | 推薦工具組合 | 核心原因與實務策略 |
| :--- | :--- | :--- |
| **新手入門／想快速試玩各類開源模型** | **LM Studio**（GUI）或 **Jan**（全開源） | 內建硬體記憶體檢測，避免載入過大模型當機；Windows CUDA 與 Mac MLX 皆開箱即用。 |
| **已有低顯存顯卡（如 RTX 3060 6GB）** | **Ollama** + **Continue**（或 **AnythingLLM**） | 本機負責免費 Embedding、1.5B 程式碼補全與 7B 隱私摘要；複雜寫程式與長線推理交給雲端訂閱方案，打造「混合架構」。 |
| **Apple Silicon 使用者（Mac mini 64GB / Mac Studio）** | **LM Studio (MLX)** / **Ollama (MLX)** / **`mlx-lm`** | 善用 Apple 統一記憶體與 MLX 原生加速，主力運行 14B–32B 密集模型或高效率 MoE 模型，靜音常駐對接 OpenClaw / Hermes Agent。 |
| **需要私有文件問答（本機 RAG）** | **AnythingLLM**（輕量桌面）或 **Open WebUI + Ollama**（多人／進階） | 免手寫向量資料庫與切片管線，直接把本機 PDF、Markdown、內部資料變成離線知識庫。 |
| **NVIDIA 高階卡／DGX Spark／團隊併發伺服器** | **vLLM** 或 **SGLang**（搭配 **Open WebUI**） | 徹底釋放 CUDA、FP8 / NVFP4 Tensor Core 與 Continuous Batching / RadixAttention 效能，支援多代理高併發與超長上下文推論。 |


---

## 參考資料（官方來源）

- **[官方網站 / 開源]** Ollama — [ollama.com](https://ollama.com) ｜ [github.com/ollama/ollama](https://github.com/ollama/ollama)
- **[官方網站 / 開源]** LM Studio — [lmstudio.ai](https://lmstudio.ai) ｜ [github.com/lmstudio-ai](https://github.com/lmstudio-ai)
- **[官方開源]** llama.cpp — [github.com/ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)
- **[官方網站 / 開源]** Open WebUI — [openwebui.com](https://openwebui.com) ｜ [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui)
- **[官方文件 / 開源]** vLLM — [docs.vllm.ai](https://docs.vllm.ai/) ｜ [github.com/vllm-project/vllm](https://github.com/vllm-project/vllm)
- **[官方文件 / 開源]** SGLang — [docs.sglang.ai](https://docs.sglang.ai/) ｜ [github.com/sgl-project/sglang](https://github.com/sgl-project/sglang)
- **[官方開源]** Apple MLX / mlx-lm — [github.com/ml-explore/mlx](https://github.com/ml-explore/mlx) ｜ [github.com/ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm)
- **[官方網站 / 開源]** Jan — [jan.ai](https://jan.ai/) ｜ [github.com/janhq/jan](https://github.com/janhq/jan)
- **[官方網站 / 開源]** AnythingLLM — [anythingllm.com](https://anythingllm.com) ｜ [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm)
