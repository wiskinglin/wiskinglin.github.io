# 主題 2：本機硬體裝置與應用 App 完整盤點（Hardware → Local Apps）

> **最後更新**：2026-12-10
> **本資料夾定位**：從**硬體裝置規格（NVIDIA 顯卡 / Apple Silicon / DGX Spark）**出發，完整盤點能在本地端跑起來的 **LLM 推論 App**（LM Studio、Ollama、llama.cpp、vLLM、MLX…）與 **多模態應用 App**（Draw Things、ComfyUI、Forge、Whisper、TTS、OCR…），作為往上延伸到 [`03-agent-frameworks-and-skills/`](../03-agent-frameworks-and-skills/) 的底層基礎。

---

## 一、資料夾內容總覽（由下而上：硬體 → 應用 App）

| 層級 | 檔案 | 涵蓋內容 |
| :--- | :--- | :--- |
| **硬體裝置層** | [hardware-devices.md](./hardware-devices.md) | 雙 RTX 3060 6GB、Mac mini（64GB）、Mac Studio（M 系列大記憶體）、NVIDIA DGX Spark（GB10）規格對照、經濟算帳與現實定位 |
| **本地 LLM 應用層** | [local-llm-apps.md](./local-llm-apps.md) | Ollama、LM Studio、llama.cpp、Open WebUI、vLLM、SGLang、MLX-LM 等推論引擎與桌面 App 盤點，以及 NVIDIA vs. Apple Silicon 路線對照 |
| **本地多模態應用層** | [local-multimodal-apps.md](./local-multimodal-apps.md) | Draw Things、ComfyUI、Stable Diffusion Forge、Whisper 語音轉文字、本機 TTS、OCR／文件解析工具，與「本機手腳＋雲端大腦」混搭方式 |

---

## 二、往下一步（主題 3）的延伸關係

當本機硬體與應用 App 就位後（例如用 Ollama / LM Studio 開出 OpenAI 相容端點，或用 Draw Things / Whisper / OCR 提供本機工具），就能往上接入 [`03-agent-frameworks-and-skills/`](../03-agent-frameworks-and-skills/) 中的 Agent 框架、工作資料夾規範與自訂 `SKILL.md`。
