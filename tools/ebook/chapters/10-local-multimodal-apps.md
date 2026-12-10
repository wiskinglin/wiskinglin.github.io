# 本機多模態應用：幫雲端大腦裝上免費的耳目口手

談到本機 AI，很多人第一個想到的是聊天模型，但對已經訂閱 20 美元雲端主力方案的人來說，本機顯卡或 Mac 真正投資報酬率最高的用途，往往不是取代雲端大腦，而是接管那些既耗視覺與音訊 Token、又常涉及個人隱私的多模態「粗活」。只要把原始錄音、掃描合約或草圖先在本機零成本轉成乾淨純文字，再把精華交給雲端旗艦模型推理，往往能省下七成以上的額度消耗。

在「聽與說」的語音領域，門檻其實極低，連 6 GB 顯存的筆電或 8 GB 記憶體的入門 Mac 都能輕鬆勝任。語音轉文字方面，純 C/C++ 寫成的 **whisper.cpp** 在 Apple Silicon 上能透過 Metal 與神經網路引擎低耗電高速轉錄；NVIDIA 顯卡與 Python 自動化管線則偏好基於 CTranslate2 的 **Faster-Whisper**，開 INT8 量化跑 `large-v3-turbo` 只佔約 3 到 4 GB 顯存就能秒殺長錄音；不想碰指令列的 Mac 使用者，直接用圖形化的 **MacWhisper** 拖曳音檔或側錄線上會議最省心。語音合成（TTS）方面，僅 8,200 萬參數的 **Kokoro-82M** 佔用不到 2 GB 記憶體，延遲極低且採 Apache 2.0 授權可安心商用，非常適合讓背景代理跑完長任務後直接語音播報；若需要流暢中文語調與短音檔聲音複製，則可選用 **Fish Speech**（商用前須留意其授權條款）。

在「讀文件」的 OCR 與 RAG 前處理領域，本機工具同樣表現亮眼。直接把兩百頁掃描 PDF 塞給雲端模型既昂貴又容易漏看複雜表格，不如先用本機工具轉成結構完整的 Markdown。IBM 開源的 **Docling** 採寬鬆的 MIT 與 Apache 2.0 授權，能精準還原 PDF、Word 與簡報的閱讀順序與表格，在 Mac 上也支援 `mlx-vlm` 加速；面對多欄學術論文與數學公式，Datalab 的 **Marker** 轉換品質特別突出；如果處理大量繁體或簡體中文掃描件，**PaddleOCR** 的中文辨識準確率長期名列前茅，且傳統輕量模式僅需 1 到 2 GB 顯存。

真正把硬體門檻拉開的，是圖片與影片生成。對 6 GB 顯存的既有顯卡來說，透過 **Stable Diffusion WebUI Forge** 跑 SDXL 草稿、或用 **ComfyUI** 搭高度量化模型免費試構圖已經很實用，但一旦跨入完整版 FLUX 精修或 Wan、LTX 等現代開源影片模型，顯存需求會立刻跳到 NVIDIA 16 至 32 GB VRAM，或是 32 至 64 GB 以上統一記憶體的 Mac。在平台選擇上，NVIDIA 生態以節點式工作流 **ComfyUI** 稱霸，對最新社群模型與加速核心支援最快；Apple 生態則有原生離線應用 **Draw Things**，靠自研 Metal 著色器把 Mac 與 iPad 的統一記憶體壓榨到極致，免配環境就能開箱出圖甚至做本機 LoRA 訓練。

串起這條「本機手腳＋雲端大腦」管線後，日常工作流會變得非常俐落：會議錄音在本機轉完逐字稿並順手遮蔽客戶機密，再上雲拆解行動清單；大型 PDF 先在本機轉成乾淨 Markdown，再交給寫程式或研究代理精準檢索；影音企劃先請雲端寫分鏡與提示詞，本機無限次免費抽卡確認構圖，最後真的需要極致畫質時才花錢跑雲端精算。

## 延伸閱讀

- [Draw Things](https://drawthings.ai/) ｜ [ComfyUI](https://www.comfy.org/) ｜ [WebUI Forge](https://github.com/lllyasviel/stable-diffusion-webui-forge)
- [whisper.cpp](https://github.com/ggml-org/whisper.cpp) ｜ [Faster-Whisper](https://github.com/SYSTRAN/faster-whisper) ｜ [MacWhisper](https://www.macwhisper.com/)
- [Kokoro-82M](https://github.com/hexgrad/kokoro) ｜ [Fish Speech](https://github.com/fishaudio/fish-speech)
- [IBM Docling](https://docling-project.github.io/docling/) ｜ [Marker](https://github.com/datalab-to/marker) ｜ [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR)
