# 本機 AI 硬體裝置盤點與算帳：RTX 3060 6GB vs. Mac mini / Mac Studio vs. NVIDIA DGX Spark

> **最後更新**：2026-12-10
> **搭配閱讀**：看完硬體規格定位後，請接著看 [local-llm-apps.md](./local-llm-apps.md) 與 [local-multimodal-apps.md](./local-multimodal-apps.md) 了解各裝置實際能跑哪些應用 App。

---

## 一、主流個人本機 AI 硬體規格對照

| 項目 | 手上現有：雙 RTX 3060 6GB | Mac mini（64GB 統一記憶體） | Mac Studio（M 系列大記憶體） | NVIDIA DGX Spark（GB10） |
| :--- | :--- | :--- | :--- | :--- |
| **預算區間（概估）** | 既有設備（免額外購機） | 約 8～10 萬台幣（\$2,700 美元左右） | 20 萬起跳（大記憶體版本） | 約 15～20+ 萬台幣（\$4,700 美元起） |
| **記憶體 / VRAM** | 單卡 6GB VRAM（分散在兩台機器） | 16 GB ～ 64 GB 統一記憶體 | 64 GB ～ 256 / 512 GB 統一記憶體 | 128 GB 統一記憶體（標配） |
| **記憶體頻寬** | 受限單卡容量與跨機網路延遲 | 約 150+ GB/s | 約 400 ～ 1,200 GB/s | 約 273 GB/s |
| **作業系統與生態** | Windows / Linux + CUDA | macOS + Apple MLX / llama.cpp | macOS + Apple MLX / llama.cpp | 原生 Linux + CUDA（vLLM / SGLang） |
| **最適合跑的應用 App** | Whisper 語音轉文字、本機 Embedding、OCR、輕量生圖、測試沙盒 | 24/7 掛 OpenClaw / Hermes、Ollama / LM Studio 跑 27B 級別日常模型、Draw Things | 高速跑中大型 Dense / MoE 模型（LM Studio / MLX）、Draw Things / ComfyUI 創作主力機 | 原生 CUDA 推論（vLLM / SGLang）、硬體 FP8 / NVFP4 跑大型 MoE、24/7 Linux 容器伺服器 |
| **主要痛點** | 6GB 塞不下穩跑 Tool Calling 的 14B/32B 模型；跨兩台分散式推論設定麻煩且慢 | 64GB 扣掉系統大約穩跑 27B～32B，複雜跨檔 Agent 推論明顯輸雲端旗艦 | 高容量版本價格爆表；macOS 跑重度 Linux Docker 不如原生 Linux 順 | 頻寬不算高、不是日常桌面主力機 |

---

## 二、先算最殘酷的經濟帳（10～20 萬買不買？）

- **15 萬台幣 ÷ \$20 美元／月（約 650 元）＝ 230 個月（超過 19 年）**。
- 就算升級到 **\$100 美元／月（約 3,250 元）** 的重度 Agent 方案，15 萬也夠付 **近 4 年**；且雲端每半年模型就進化一輪，本機硬體三年後折舊剩不到一半。
- **結論**：單純為了「省月費」買 10～20 萬本機幾乎不可能回本。真的會買通常只有三個理由：
  1. **資料絕對不能上雲**（NDA、機密文件、企業內網限制）。
  2. **24/7 背景無限跑 Agent**（掛 OpenClaw / Hermes 半夜狂跑不想撞雲端 Rate Limit）。
  3. **硬體折騰的興趣預算**（像買相機、改車一樣的玩具錢）。

---

## 三、手上兩台 RTX 3060 6GB 的務實定位：「零 Token 本機手腳」

- **為什麼別硬串跑大模型**：6GB VRAM 卡在尷尬點，連能穩跑 Tool Calling 的 14B/32B 模型都放不下；跨兩台電腦做分散式推論設定麻煩，網路延遲會讓 Agent 多輪思考（特別是 Prefill 階段）慢到無法忍受。
- **最佳分工策略**：
  - **本機（RTX 3060 6GB）當「零 Token 成本的手腳」**：跑語音轉文字（Whisper）、本機文件檢索（Embedding）、OCR、輕量生圖（Draw Things / ComfyUI）或當測試沙盒。
  - **雲端（\$20 訂閱 ＋ Colab 200 CU）當「大腦與重算力」**：複雜多檔推理交給雲端主力模型，偶發的大顯存需求交給 Google Colab A100。
