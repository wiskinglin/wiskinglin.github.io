# 本地端多模態應用完整彙整（生圖、生影、語音、OCR／文件處理）

> 最後更新：2026-12-08

本文彙整截至 2026 年底主流的本地端多模態 AI 工具，涵蓋**圖片與影片生成**、**語音辨識（STT）與合成（TTS）**，以及**文件解析與 OCR（RAG 前處理）**三大領域，並完整對照 **NVIDIA 顯示卡（CUDA）** 與 **Apple Silicon（Mac／iPhone／iPad 統一記憶體）** 兩大硬體陣營的支援度、加速引擎、記憶體門檻與授權模式，協助你用「本機零 Token 手腳＋雲端 $20 訂閱核心推理」打造高性價比的 Agent 工作流。

---

## 一、官方網址總覽

| 分類 | 工具名稱 | 官方網站／文件 | 官方開源倉庫／模型頁 |
| :--- | :--- | :--- | :--- |
| **圖片／影片生成** | **Draw Things** | <https://drawthings.ai/> | <https://github.com/drawthingsai> |
| **圖片／影片生成** | **ComfyUI** | <https://www.comfy.org/>（文件：<https://docs.comfy.org/>） | <https://github.com/Comfy-Org/ComfyUI> |
| **圖片生成** | **Stable Diffusion WebUI Forge** | —（以 GitHub 為主） | <https://github.com/lllyasviel/stable-diffusion-webui-forge> |
| **語音轉文字（STT）** | **whisper.cpp** | —（以 GitHub 為主） | <https://github.com/ggml-org/whisper.cpp> |
| **語音轉文字（STT）** | **Faster-Whisper** | —（以 GitHub 為主） | <https://github.com/SYSTRAN/faster-whisper> |
| **語音轉文字（STT）** | **MacWhisper** | <https://www.macwhisper.com/> | 閉源商業軟體（Mac App） |
| **文字轉語音（TTS）** | **Kokoro（Kokoro-82M）** | <https://huggingface.co/hexgrad/Kokoro-82M> | <https://github.com/hexgrad/kokoro> |
| **文字轉語音（TTS）** | **Fish Speech** | <https://fish.audio/> | <https://github.com/fishaudio/fish-speech> |
| **OCR／文件解析** | **Docling（IBM）** | <https://docling-project.github.io/docling/> | <https://github.com/docling-project/docling> |
| **OCR／文件解析** | **Marker（Datalab）** | —（以 GitHub 為主） | <https://github.com/datalab-to/marker> |
| **OCR／文件解析** | **PaddleOCR** | —（以 GitHub 為主） | <https://github.com/PaddlePaddle/PaddleOCR> |

---

## 二、分類工具盤點

### 2.1 本地圖片與影片生成

#### 1. Draw Things
- **定位**：專為 Apple 生態系（Mac / iPhone / iPad）打造的原生離線 AI 生圖與生影應用程式，內建無限畫布、ControlNet、本機 LoRA 訓練與一鍵模型管理，無需手動配置 Python 環境。
- **官方網址**：<https://drawthings.ai/> ｜ GitHub：<https://github.com/drawthingsai>
- **NVIDIA vs. Apple Silicon 支援度與加速引擎**：
  - **NVIDIA CUDA**：不支援（Apple 平台專屬）。
  - **Apple Silicon**：頂級原生支援（M1–M4+ Mac 與 A12 以上 iPhone/iPad）。底層採用自研 **Metal / Metal FlashAttention（MFA）** 計算著色器，並視模型相容性搭配 **CoreML**（ANE／GPU），在 Mac 上能以極高記憶體效率直接執行 SD 1.x/2.x、SDXL、FLUX.1、FLUX.2、Qwen-Image、Cosmos，甚至透過記憶體最佳化執行 Wan 2.2 等開源影片模型。
- **VRAM／記憶體需求**：
  - **8 GB 統一記憶體**（入門 Mac／iPad）：可跑 SDXL 或高度量化（8-bit）模型，較大架構會慢。
  - **16 GB 統一記憶體**：順跑 SDXL 與 6-bit/8-bit 量化版 FLUX／Qwen-Image。
  - **24 GB–32 GB 統一記憶體**：流暢生圖並可跨入本機短片生成（如 Wan 系列）。
  - **36 GB–64 GB+ 統一記憶體**：可跑完整權重、高解析度批次出圖、本機 LoRA 訓練與進階影片工作流。
- **免費／開源與付費模式**：
  - 本機離線功能**完全免費**（無廣告、無 Token 限制）；登入免費 Community Account 可享部分雲端算力額度。
  - 進階雲端算力訂閱 **Draw Things+ 為 $8.99／月**（另提供客製化 Enterprise 企業方案）；社群工具庫與擴充套件於 GitHub 開源。

#### 2. ComfyUI
- **定位**：開源多模態視覺生成領域的業界標準節點式（Node-based）工作流引擎，支援最新開源圖片、影片、音訊融合模型與高度客製化自動化管線（可透過 API 串接 Agent）。官方已推出 **Comfy Desktop App**，大幅降低 Windows 與 macOS 的安裝門檻。
- **官方網址**：<https://www.comfy.org/> ｜ 文件：<https://docs.comfy.org/> ｜ GitHub：<https://github.com/Comfy-Org/ComfyUI>
- **NVIDIA vs. Apple Silicon 支援度與加速引擎**：
  - **NVIDIA CUDA**：**主力一線支援**（CUDA + PyTorch + TensorRT / FP8 / FlashAttention / `torch.compile`），對最新社群節點與模型（FLUX.1/2、SDXL、Wan 2.1/2.2、LTX-Video / LTX-2.x 影音同步模型）的相容性與速度都是最佳。
  - **Apple Silicon**：支援透過 **PyTorch MPS（Metal Performance Shaders）** 執行，並有社群擴充（如 `ComfyUI-LTX2-MLX`）開始導入 Apple **MLX** 框架以繞過 MPS 缺乏原生 FP8 kernel 與 `torch.compile` 的限制。優勢是可利用 Mac 大容量統一記憶體載入超大影片模型，但生成速度受限於記憶體頻寬，明顯慢於高階 NVIDIA 桌機卡，且部分節點偶有 MPS 精度或相容性問題。
- **VRAM／記憶體需求**：
  - **FLUX（GGUF / FP8 量化版）**：最低 6–8 GB VRAM（需搭配系統 RAM 卸載）；順跑完整版建議 **16–24 GB VRAM**（或 Mac 32–64 GB 統一記憶體）。
  - **Wan 2.1 / 2.2（14B 影片模型）**：量化＋卸載最低 12–16 GB VRAM 勉強可跑；順跑建議 **24–32 GB+ VRAM**（搭配 64 GB 系統 RAM，或 Mac 64 GB+ 統一記憶體）。
  - **LTX-Video / LTX-2.x**：建議 **16–32 GB+ VRAM**（使用 INT8／量化版可壓至 16 GB 左右）。
- **免費／開源與付費模式**：核心引擎以 **GPL-3.0 完全開源免費**（另提供選配的 Comfy Cloud 雲端算力）；但各模型權重（FLUX、Wan、LTX 等）各有獨立授權條款，商用前須另行確認模型授權。

#### 3. Stable Diffusion WebUI Forge
- **定位**：由 Lvmin Zhang（lllyasviel）基於 AUTOMATIC1111 WebUI（Gradio）重構的高效能介面，專注於極致化低顯存管理與推論加速，適合習慣傳統表單介面、不想拉節點的生圖使用者。
- **官方網址**：<https://github.com/lllyasviel/stable-diffusion-webui-forge>
- **NVIDIA vs. Apple Silicon 支援度與加速引擎**：
  - **NVIDIA CUDA**：**最佳支援**（CUDA + 自研顯存分配與模型卸載引擎），與傳統 A1111 相比可減少約 700 MB–1.5 GB 峰值 VRAM 佔用，在 6 GB–8 GB 中低階顯卡跑 SDXL＋ControlNet 或量化 FLUX 時提速顯著。
  - **Apple Silicon**：可透過 PyTorch **MPS** 運作，但社群最佳化重心在 NVIDIA 顯卡，Mac 使用者通常更推薦直接改用原生 Metal 加速的 Draw Things。
- **VRAM／記憶體需求**：**4–6 GB VRAM** 即可順跑 SD 1.5／SDXL（搭配顯存最佳化），8–12 GB VRAM 以上可流暢搭配多組 ControlNet 或量化版 FLUX。
- **免費／開源與付費模式**：完全開源免費（GPL-3.0 衍生自 A1111 WebUI）。

---

### 2.2 本地語音（STT 轉錄 ／ TTS 合成）

#### 4. whisper.cpp
- **定位**：由 Georgi Gerganov（ggml-org）開發的純 C/C++ 輕量級 Whisper 語音辨識引擎，無須安裝肥大的 Python 環境，支援 CLI、伺服器模式與多平台嵌入，是自動化腳本與跨平台轉錄的萬用底座。
- **官方網址**：<https://github.com/ggml-org/whisper.cpp>
- **NVIDIA vs. Apple Silicon 支援度與加速引擎**：
  - **NVIDIA CUDA**：原生支援 **CUDA** 後端加速，搭配 GGML/GGUF 量化模型（如 Q5/Q8）推論極快。
  - **Apple Silicon**：**頂級原生支援**，內建 **Metal**（GPU 加速）並支援匯出 **CoreML** 模型直接跑在 Apple Neural Engine（ANE）上，省電且極速。
- **VRAM／記憶體需求**：極低。`small`／`medium` 僅需 **1–2 GB**；`large-v3` 或 `large-v3-turbo` 量化版約 **2–4 GB** VRAM／統一記憶體，一般筆電與 RTX 3060 6GB 皆能輕鬆秒殺。
- **免費／開源與付費模式**：完全開源免費（MIT License）。

#### 5. Faster-Whisper
- **定位**：由 SYSTRAN 基於 **CTranslate2** 推論引擎重寫的 Python 版 Whisper，主打比 OpenAI 官方版快最高 4 倍、記憶體佔用大幅降低，並原生支援 INT8 量化與 VAD（語音活動偵測）過濾靜音，是 NVIDIA 平台與 Python Agent 管線的首選 STT 套件。
- **官方網址**：<https://github.com/SYSTRAN/faster-whisper>
- **NVIDIA vs. Apple Silicon 支援度與加速引擎**：
  - **NVIDIA CUDA**：**主力一線支援**（CTranslate2 + CUDA + cuDNN，支援 FP16 / INT8 混合精度，批次處理與長音檔轉錄速度極快）。
  - **Apple Silicon**：CTranslate2 本身缺乏原生 Metal GPU 後端，在 Mac 上主要走 **CPU（INT8 多執行緒）** 執行；若在 Mac 追求純 GPU 加速，通常會改用 `whisper.cpp` 或 Apple 原生的 `mlx-whisper`。
- **VRAM／記憶體需求**：`large-v3` / `large-v3-turbo` 在 CUDA INT8 模式下僅需約 **3–4 GB VRAM**，FP16 模式約 **4.5–5 GB VRAM**，RTX 3060 6GB 即可全速順跑。
- **免費／開源與付費模式**：完全開源免費（MIT License）。

#### 6. MacWhisper
- **定位**：專為 macOS 設計的圖形化語音轉錄應用程式（底層整合 Whisper 等本機模型），主打拖曳音檔／影片即轉錄、自動錄製線上會議（Zoom / Teams / Meet）、說話者辨識與多格式字幕匯出，適合不想碰指令列的 Mac 使用者。
- **官方網址**：<https://www.macwhisper.com/>
- **NVIDIA vs. Apple Silicon 支援度與加速引擎**：
  - **NVIDIA CUDA**：不支援（macOS 專屬）。
  - **Apple Silicon**：**原生高度最佳化**（Metal GPU + CoreML / ANE），M1–M4 系列 Mac 可在背景低耗電高速轉錄。
- **VRAM／記憶體需求**：**8 GB 統一記憶體** 即可順跑多數模型；若要同時開啟會議錄音並載入 `large-v3` 等大型模型，建議 **16 GB 以上統一記憶體**。
- **免費／開源與付費模式**：閉源商業軟體。提供**永久免費版**（支援基礎檔案轉錄與內建模型）；**MacWhisper Pro** 官網直購／Gumroad 為一次性買斷終身授權（個人版約 **€64–€65**，含終身更新），解鎖大型 Pro 模型、批次處理與完整會議錄音功能（Mac App Store 版「Whisper Transcription」則另提供訂閱制方案）。

#### 7. Kokoro（Kokoro-82M）
- **定位**：僅 8,200 萬參數（82M）卻擁有媲美大型模型自然度的超輕量開源 TTS 模型，推論速度極快、延遲極低，非常適合嵌入即時語音助手或本機 Agent 播報管線。
- **官方網址**：<https://huggingface.co/hexgrad/Kokoro-82M> ｜ GitHub：<https://github.com/hexgrad/kokoro>
- **NVIDIA vs. Apple Silicon 支援度與加速引擎**：
  - **NVIDIA CUDA**：支援標準 PyTorch **CUDA**（甚至純 CPU 也能高速執行）。
  - **Apple Silicon**：**極佳原生支援**，社群已提供 `mlx-audio` / `mlx-community` 的 **MLX** 版本以及 `kokoro-swift`（CoreML / Metal），可直接在 Mac 甚至行動裝置上無縫執行。
- **VRAM／記憶體需求**：極低，僅約 **1–2 GB** VRAM 或統一記憶體，8 GB Mac 或任何入門 NVIDIA 顯卡皆可與其他本機模型同時常駐。
- **免費／開源與付費模式**：程式碼與模型權重皆採 **Apache 2.0 授權**，完全免費且可安心商用。

#### 8. Fish Speech（Fish Audio）
- **定位**：主打高品質多語系（含流暢中文／英文／日文）與 Zero-Shot 聲音複製（僅需數秒參考音檔即可克隆音色與情感語氣）的 LLM 架構開源 TTS 框架。
- **官方網址**：<https://fish.audio/> ｜ GitHub：<https://github.com/fishaudio/fish-speech>
- **NVIDIA vs. Apple Silicon 支援度與加速引擎**：
  - **NVIDIA CUDA**：**主力一線支援**（PyTorch CUDA + `torch.compile` 加速），推論穩定度與即時率最佳。
  - **Apple Silicon**：可透過 PyTorch **MPS** 或社群整合方案執行，但尚未像 Kokoro 一樣具備全面一線原生的 MLX 最佳化，生成速度與記憶體效率略遜於 NVIDIA CUDA 環境。
- **VRAM／記憶體需求**：v1.5 基礎版在 FP16／量化狀態約需 **4–6 GB VRAM／統一記憶體**（RTX 3060 6GB 與 8–16 GB Mac 皆可勝任）；若使用更大型的高階進階模型則需更高記憶體配置。
- **免費／開源與付費模式**：程式碼開源，但模型權重依版本受 **Fish Audio Community / Research License**（或早期 CC-BY-NC-SA-4.0）規範，**個人研究與非商業使用免費**，商業部署須另行取得商業授權或使用 Fish Audio 付費雲端 API。

---

### 2.3 本地視覺／文件手腳（OCR & RAG 前處理）

#### 9. Docling（IBM）
- **定位**：由 IBM Research 開發的現代化企業級文件解析工具，專為 Generative AI 與 RAG 管線設計。能將複雜排版的 PDF、DOCX、PPTX、HTML、圖片精準解析閱讀順序、表格與圖表，輸出乾淨的 **Markdown** 或結構化 **JSON**，並內建支援多款輕量 VLM（如 Granite Docling）。
- **官方網址**：<https://docling-project.github.io/docling/> ｜ GitHub：<https://github.com/docling-project/docling>
- **NVIDIA vs. Apple Silicon 支援度與加速引擎**：
  - **NVIDIA CUDA**：完整支援 **PyTorch CUDA** 加速版面分析、表格結構辨識與 OCR。
  - **Apple Silicon**：**原生支援極佳**，支援 PyTorch **MPS**，且針對 Granite Docling 等輕量 VLM 提供 **`mlx-vlm`** 原生加速，在 Mac 上處理複雜 PDF 速度流暢。
- **VRAM／記憶體需求**：輕量級！標準版面分析與 258M–500M 參數等級 VLM 僅需 **2–6 GB** VRAM／統一記憶體，RTX 3060 6GB 與 16 GB Mac 都能輕鬆高速批次轉換。
- **免費／開源與付費模式**：核心程式採 **MIT License**，IBM 提供的 Granite Docling 模型採 **Apache 2.0**，完全免費且對商用極度友善（另提供 IBM watsonx 企業託管方案）。

#### 10. Marker（Datalab / Vik Paruchuri）
- **定位**：由 Vik Paruchuri（Datalab）打造的高速高精度 PDF 轉 Markdown／JSON／HTML 工具，底層整合自研的 **Surya** OCR 與版面偵測模型，特別擅長處理學術論文的多欄排版、數學公式（LaTeX）與複雜表格。
- **官方網址**：<https://github.com/datalab-to/marker>
- **NVIDIA vs. Apple Silicon 支援度與加速引擎**：
  - **NVIDIA CUDA**：**最佳支援**（PyTorch CUDA），單張中階顯卡即可達成高速批次轉換。
  - **Apple Silicon**：支援透過 PyTorch **MPS** 或 CPU 執行（支援 `--mode fast` / `--mode balanced` 等模式切換），部分元件在 Mac 上可能需要微調環境變數以發揮穩定效能。
- **VRAM／記憶體需求**：基礎單一工作執行緒約需 **3–5 GB VRAM**，RTX 3060 6GB 可穩定運作（調整 batch size 即可避免爆顯存）；Mac 建議 **16 GB 以上統一記憶體**。
- **免費／開源與付費模式**：程式碼採 **Apache 2.0**；模型權重採改良版 **AI Pubs OpenRAIL-M 授權**——個人、研究與**營收／融資低於 500 萬美元**的新創與企業可**免費商用**，超過門檻則需向 Datalab 購買企業授權或改用其付費雲端 API。

#### 11. PaddleOCR
- **定位**：百度飛槳（PaddlePaddle）維護的工業級多語系 OCR 與文件結構化套件（支援超過 100 種語言，**繁體／簡體中文辨識準確率長期位居開源前段班**）。除經典輕量的 PP-OCR 與 PP-Structure 外，更推出整合視覺語言模型的 **PaddleOCR-VL**，將圖片與掃描 PDF 直接轉為 AI 可讀結構化資料。
- **官方網址**：<https://github.com/PaddlePaddle/PaddleOCR>
- **NVIDIA vs. Apple Silicon 支援度與加速引擎**：
  - **NVIDIA CUDA**：**主力一線支援**（PaddlePaddle CUDA / TensorRT），無論傳統 PP-OCR 或 PaddleOCR-VL 皆能發揮最高效能。
  - **Apple Silicon**：傳統輕量 PP-OCR 可在 macOS 上以 CPU／輕量推論引擎流暢執行；較大型的 **PaddleOCR-VL**（約 0.9B 參數起）原以 CUDA 為主，但社群已支援透過 `llama.cpp` / GGUF 走 **Metal** 在 Apple Silicon 上本機推論。
- **VRAM／記憶體需求**：
  - 傳統 **PP-OCR / PP-Structure**：極輕量，純 CPU 或 **1–2 GB VRAM** 即可飛快運作。
  - **PaddleOCR-VL**：建議預留 **6–8 GB 以上** VRAM 或統一記憶體。
- **免費／開源與付費模式**：採 **Apache 2.0 完全開源免費**，無營收上限限制，商業部署最無後顧之憂。

---

## 三、硬體分級實務對照：RTX 3060 6GB 本機手腳 vs. 高階創作平台

多數開發者手邊可能是一台配有 **RTX 3060 6GB**（筆電或舊桌機）的電腦，或考慮升級 **Apple Silicon 大統一記憶體 Mac（32 GB–64 GB+）**／**高階 NVIDIA 顯卡（16 GB–32 GB VRAM）**。以下清楚切分「零 Token 即可順跑的實用工具」與「真的需要砸硬體的重度創作工具」：

| 比較維度 | 🟢 手上 RTX 3060 6GB 也能順跑的「零 Token 本機手腳」 | 🔴 需要 Mac 大統一記憶體（32–64 GB+）或高階 NV 卡（16–32 GB VRAM）的創作工具 |
| :--- | :--- | :--- |
| **核心定位** | **資料前處理、聽寫、播報、輕量配圖草稿**（讓雲端 Agent 免去昂貴的多模態 Token 消耗） | **高解析度商業生圖、開源 AI 影片生成、本機 LoRA 訓練、完整權重工作流** |
| **語音轉錄（STT）** | • **Faster-Whisper**（CUDA INT8 跑 `large-v3-turbo`，僅佔 3–4 GB VRAM）<br>• **whisper.cpp**（GGUF 量化版，1–4 GB 輕鬆秒殺） | （STT 幾乎不需要高階硬體；若要在 Mac 上同時開會議錄音＋多工處理，16 GB Mac + MacWhisper 即綽綽有餘） |
| **語音合成（TTS）** | • **Kokoro-82M**（僅 1–2 GB VRAM，極速且可商用）<br>• **Fish Speech v1.5**（4–6 GB VRAM，支援中文與聲音複製） | • 超大參數戲劇化／多角色語音模型（如數十 B 級別語音大模型） |
| **OCR／文件解析** | • **Docling**（2–6 GB VRAM，PDF/DOCX/PPTX 轉乾淨 Markdown）<br>• **Marker**（3–5 GB VRAM，論文公式與多欄版面神器）<br>• **PaddleOCR**（傳統 PP-OCR 僅 1–2 GB，繁中辨識極強） | • 同時並行多個高解析度文件批次管線，或跑全精度未量化的大型多模態文件 VLM（建議 12–16 GB+ VRAM） |
| **圖片生成** | • **WebUI Forge** 跑 SD 1.5 / SDXL（＋輕量 ControlNet）<br>• **ComfyUI** 跑高度量化版（GGUF Q4 / NF4）FLUX 草稿（需開啟系統 RAM 卸載，速度偏慢但可出圖） | • **ComfyUI** 跑完整版 **FLUX.1 / FLUX.2**、多組 ControlNet＋IP-Adapter 高解析度精修（建議 NV 16–24 GB VRAM 或 Mac 32–64 GB）<br>• **Draw Things** 於 Mac 36–64 GB 跑本機 LoRA 訓練與批次高品質出圖 |
| **影片生成** | ❌ **不建議硬跑**（6 GB VRAM 跑現代開源影片模型極易 OOM 或慢到無法實用） | • **ComfyUI** 跑 **Wan 2.1 / 2.2（14B）**、**LTX-Video / LTX-2.x**（建議 NV 24–32 GB VRAM＋64 GB RAM，以速度取勝；或 Mac 64 GB+ 統一記憶體透過 Draw Things / MLX 以容量取勝） |
| **硬體選購建議** | **現有 6 GB 顯卡完全夠當 Agent 的「耳、目、口」**，零成本立刻上線省 Token！ | 追求**生圖／生影極速與最新節點相容性** → 選 **NVIDIA 16–32 GB VRAM**；追求**靜音低耗電、開箱即用（Draw Things）與超大統一記憶體載入能力** → 選 **Apple Silicon 32–64 GB+ Mac**。 |

---

## 四、與雲端 Agent 工作流的搭配方式（本機手腳＋雲端大腦）

若你手上已有雲端 **$20／月訂閱方案**（例如 Claude Pro、ChatGPT Plus、Google AI Pro 或 Cursor / Windsurf 等 Coding Agent），最聰明的省錢與提效策略不是「用本機硬扛所有推理」，而是**把消耗大量多模態 Token 或涉及敏感隱私的「粗活」留在零成本本機處理，再把精煉後的純文字／草稿交給雲端大腦做核心推理**。

### 4.1 典型混搭工作流架構

```text
[原始多模態檔案：長會議錄音 / 掃描合約 PDF / 網頁截圖 / 視覺需求]
         │
         ▼  (零 Token、資料不出本機、RTX 3060 6GB 或一般 Mac 即可完成)
┌──────────────────────────────────────────────────────────┐
│ 本機端「多模態手腳」層（透過 CLI / MCP / Local API 呼叫）   │
│  • 聽（STT）：Faster-Whisper / whisper.cpp / MacWhisper   │
│  • 讀（OCR）：Docling / Marker / PaddleOCR → 乾淨 Markdown│
│  • 說（TTS）：Kokoro-82M / Fish Speech → 本機語音播報     │
│  • 畫（Draft）：WebUI Forge / Draw Things → 概念構圖草稿  │
└──────────────────────────────────────────────────────────┘
         │
         ▼  (僅傳送精煉後的純文字 Markdown、字幕檔或定案 Prompt)
┌──────────────────────────────────────────────────────────┐
│ 雲端「核心大腦」層（$20 訂閱方案 / 旗艦推理模型）           │
│  • 會議逐字稿 → 行動清單、決策摘要、寄信草稿               │
│  • 解析後 Markdown → 跨文件深度比對、法務／財報推理、寫程式│
│  • 生圖／生影企劃 → 撰寫精準分鏡、英文提示詞與 ComfyUI JSON│
└──────────────────────────────────────────────────────────┘
```

### 4.2 四大高回報實務場景

1. **會議與訪談自動化（STT 本機 → 摘要上雲）**
   - **本機做**：用 **Faster-Whisper**（Windows/Linux NV 卡）或 **MacWhisper / whisper.cpp**（Mac）將 1–2 小時錄音免費轉成帶時間軸的純文字逐字稿，順手在腳本中將客戶姓名／機密代號做去識別化。
   - **雲端做**：把乾淨的文字檔丟給雲端 $20 Agent，請它整理會議紀要、拆解 Jira/Linear 任務或寫成週報。省下昂貴的音訊 API 費用，且不易觸發檔案大小上限。

2. **RAG 與大型 PDF／掃描件深度研讀（OCR 本機 → 推理上雲）**
   - **本機做**：用 **Docling**（通用辦公文件＋表格）、**Marker**（論文公式）或 **PaddleOCR**（繁體中文掃描件）將數百頁 PDF 批次轉成結構保留完整的 Markdown，並切塊（Chunking）存入本機資料夾或向量庫。
   - **雲端做**：讓 Coding Agent 或雲端模型直接讀取精準的 Markdown 段落（取代直接上傳整份掃描 PDF 消耗大量視覺 Token 且容易漏看表格），回答準確率更高、Token 消耗大減 70% 以上。

3. **視覺與短影音創作管線（雲端寫腳本 → 本機出草稿／量產）**
   - **雲端做**：用雲端頂級模型發想腳本、拆分分鏡，並生成結構化的英文 Prompt 或 ComfyUI 工作流參數。
   - **本機做**：透過 **Draw Things**（Mac/iPad）或 **WebUI Forge / ComfyUI**（NV 卡）無限次免費「抽卡」測試構圖與風格草稿，確認方向後，再決定要在本機高階硬體精修，或是只針對最終定案的 1–2 張圖／片段花費雲端商業 API 算力。

4. **全天候免盯螢幕的語音回報 Agent（雲端推理 → 本機 TTS 播報）**
   - **雲端做**：Agent 在背景跑完長任務（如程式碼審查、自動化測試或每日新聞彙整）後產出簡短中文／英文結論。
   - **本機做**：透過本地腳本呼叫 **Kokoro-82M**（超低延遲、僅佔 1–2 GB 記憶體）或 **Fish Speech**（自然中文語調），直接念出執行結果，打造零 API 費用的個人語音助理體驗。


---

## 參考資料（官方來源）

- **[官方網站 / 開源]** Draw Things — [drawthings.ai](https://drawthings.ai/) ｜ [github.com/drawthingsai](https://github.com/drawthingsai)
- **[官方網站 / 文件]** ComfyUI — [comfy.org](https://www.comfy.org/) ｜ [docs.comfy.org](https://docs.comfy.org/) ｜ [github.com/Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)
- **[官方開源]** Stable Diffusion WebUI Forge — [github.com/lllyasviel/stable-diffusion-webui-forge](https://github.com/lllyasviel/stable-diffusion-webui-forge)
- **[官方開源]** whisper.cpp — [github.com/ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp)
- **[官方開源]** Faster-Whisper — [github.com/SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper)
- **[官方網站]** MacWhisper — [macwhisper.com](https://www.macwhisper.com/)
- **[官方模型 / 開源]** Kokoro-82M — [huggingface.co/hexgrad/Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) ｜ [github.com/hexgrad/kokoro](https://github.com/hexgrad/kokoro)
- **[官方網站 / 開源]** Fish Speech — [fish.audio](https://fish.audio/) ｜ [github.com/fishaudio/fish-speech](https://github.com/fishaudio/fish-speech)
- **[官方文件 / 開源]** IBM Docling — [docling-project.github.io/docling](https://docling-project.github.io/docling/) ｜ [github.com/docling-project/docling](https://github.com/docling-project/docling)
- **[官方開源]** Datalab Marker — [github.com/datalab-to/marker](https://github.com/datalab-to/marker)
- **[官方開源]** PaddleOCR — [github.com/PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR)
