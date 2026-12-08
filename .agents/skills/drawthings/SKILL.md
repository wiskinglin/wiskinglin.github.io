---
name: drawthings
description: >-
  透過區網內的 Local Draw Things API Server（Z-Image Turbo）生成或編修圖片。
  當使用者要求用 Draw Things 畫圖、產圖、生圖、做配圖或呼叫本機 Z-Image 時觸發。
---

# Local Draw Things 生圖流程（Z-Image Turbo）

透過手機熱點建立的區網，呼叫另一台筆電上的 Draw Things HTTP API（相容 A1111 `/sdapi/v1/*`）產出圖片。

## 環境設定

- **必要 Wi-Fi SSID**：`KING R10`（手機熱點，供兩台筆電互通）
- **伺服器位址**：`http://10.150.95.36:7860`
- **預設模型**：`z_image_turbo_1.0_q8p.ckpt`（Z-Image Turbo，8-bit 量化）

---

## 執行步驟

### Step 1：檢查 Wi-Fi SSID（必做前置檢查）

在發送任何 API 請求前，先確認本機是否連在手機熱點 `KING R10`：

**Windows (PowerShell)：**
```powershell
netsh wlan show interfaces | Select-String -Pattern 'SSID|State|狀態'
```

**macOS：**
```bash
networksetup -getairportnetwork en0
```

- 若目前 SSID **不是 `KING R10`**（或未連線）：**立刻停止**，不要發送 API 請求，直接提醒使用者：「目前 Wi-Fi 不是 `KING R10`，請先切到手機熱點 `KING R10` 讓兩台筆電互通後再繼續。」

### Step 2：確認 Draw Things 伺服器在線

```powershell
Invoke-RestMethod -Uri http://10.150.95.36:7860/ -TimeoutSec 5 | Select-Object model, sampler, steps, width, height
```

- 確認回傳正常（`model` 預期為 `z_image_turbo_1.0_q8p.ckpt`）。
- 若連線失敗或逾時：**停止並提醒使用者**檢查：
  1. 另一台筆電的 Draw Things App 是否已開啟，且「API Server」已啟用。
  2. 另一台筆電是否也連在 `KING R10`。
  3. 手機熱點是否重新分配了 IP（若 IP 變動，請使用者提供新 IP）。

### Step 3：呼叫 API 產圖

**Z-Image Turbo 必要參數規則**（未帶的參數會沿用 App 畫面設定，因此以下欄位務必明確帶上）：

| 參數 | 建議值 | 注意事項 |
| --- | --- | --- |
| `steps` | `8`（6–10） | 蒸餾模型，步數多不會更好 |
| `guidance_scale` | `1` | **固定為 `1`**，調高會過曝或破圖 |
| `sampler` | `"UniPC Trailing"` | 預設取樣器 |
| `shift` | `3` | 預設 shift |
| `width` / `height` | 64 的倍數 | 常用：`1024×1024`、`768×1344`（直）、`1344×768`（橫）、`512×512`（快速測試） |
| `seed` | 整數或 `-1` | `-1` 為隨機；微調時固定 seed |
| `negative_prompt` | `""` | CFG=1 時幾乎無作用，可留空 |

**提示詞建議**：Z-Image 對自然語言長句理解極佳（中英文皆可），直接描述「主體＋場景＋光線＋鏡頭＋風格」；若要在圖中渲染文字，把文字用引號包起來。

**Windows PowerShell 5.1 範例（txt2img）：**
> 注意：PowerShell 5.1 必須用 `[Text.Encoding]::UTF8.GetBytes($body)` 送出，否則中文提示詞會亂碼。Timeout 至少設 `300` 秒（單張 512×512 約 40 秒，1024×1024 更久，且多人請求會排隊）。

```powershell
$outPath = "<輸出圖片完整路徑.png>"
$body = @{
    prompt         = "<自然語言提示詞>"
    width          = 1024
    height         = 1024
    steps          = 8
    guidance_scale = 1
    sampler        = "UniPC Trailing"
    shift          = 3
    seed           = -1
} | ConvertTo-Json -Compress

$r = Invoke-RestMethod -Uri http://10.150.95.36:7860/sdapi/v1/txt2img `
     -Method Post -ContentType 'application/json; charset=utf-8' `
     -Body ([Text.Encoding]::UTF8.GetBytes($body)) -TimeoutSec 300

[IO.File]::WriteAllBytes($outPath, [Convert]::FromBase64String($r.images[0]))
```

**以圖生圖（img2img）**：改打 `/sdapi/v1/img2img`，多帶 `init_images = @([Convert]::ToBase64String([IO.File]::ReadAllBytes($inPath)))` 與 `strength = 0.6`（0~1，越高改動越大）。

### Step 4：驗證輸出

- 確認輸出檔案已建立且檔案大小 > 0 bytes。
- 視需要使用 `read_file` 檢視產出的圖片品質，確認無破圖或構圖偏差後，將檔案路徑、尺寸與使用的 prompt 回報給使用者。
