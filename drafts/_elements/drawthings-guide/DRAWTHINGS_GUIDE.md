# Local Draw Things 調用指南（Z-Image Turbo）

區網內的 Draw Things 伺服器，提供與 Stable Diffusion WebUI（A1111）相容的 HTTP API，可直接用 PowerShell / Python / curl 產圖。

| 項目 | 值 |
| --- | --- |
| 伺服器 | `http://10.150.95.36:7860` |
| 模型 | `z_image_turbo_1.0_q8p.ckpt`（Z-Image Turbo，8-bit 量化） |
| 協定 | HTTP（無驗證），JSON 輸入，圖片以 Base64 PNG 回傳 |
| 實測速度 | 512×512、8 steps 約 43 秒（含傳輸，2026-12-08 實測；1024×1024 會更久） |

> [!NOTE]
> 伺服器只在 Draw Things App 開著、且「API Server」啟用時才可用。只能在同一區網（或 VPN）內連線。

---

## 1. 確認伺服器在線

```powershell
Invoke-RestMethod http://10.150.95.36:7860/ | Select-Object model, sampler, steps, width, height
```

`GET /` 會回傳伺服器**目前的完整設定**（JSON）。看到 `model: z_image_turbo_1.0_q8p.ckpt` 就代表正常。

---

## 2. API 端點

| 方法 | 路徑 | 用途 |
| --- | --- | --- |
| `GET` | `/` | 取得目前預設參數 |
| `POST` | `/sdapi/v1/txt2img` | 文字生圖 |
| `POST` | `/sdapi/v1/img2img` | 以圖生圖（需帶 `init_images`） |

回傳格式：

```json
{ "images": ["<base64 PNG>", "..."] }
```

**沒帶的參數會沿用伺服器目前的設定**（也就是 App 畫面上的值），所以建議每次都明確帶上關鍵參數，避免別人改了 App 設定後結果跑掉。

---

## 3. Z-Image Turbo 建議參數

Z-Image Turbo 是蒸餾過的快速模型，參數和一般 SDXL 很不一樣：

| 參數 | 建議值 | 說明 |
| --- | --- | --- |
| `steps` | `8`（6–10） | Turbo 模型，步數多不會更好 |
| `guidance_scale` | `1` | **CFG 固定 1**，調高會過曝、破圖 |
| `sampler` | `"UniPC Trailing"` | 伺服器目前預設 |
| `shift` | `3` | 伺服器目前預設 |
| `width` / `height` | 64 的倍數，建議 768–1280 | 例：`1024×1024`、`768×1344`（直式）、`1344×768`（橫式） |
| `seed` | 整數，`-1` 為隨機 | 固定 seed 可重現結果 |
| `negative_prompt` | 可留空 | CFG=1 時負向提示詞幾乎沒有作用 |
| `batch_count` | `1` | 一次產幾張 |

**提示詞技巧**：Z-Image 對自然語言長句理解很好，中英文皆可。直接描述「主體＋場景＋光線＋鏡頭＋風格」，比堆疊關鍵字有效；也能正確渲染圖中的中英文文字（把文字用引號包起來）。

---

## 4. 範例

### 4.1 PowerShell

```powershell
$body = @{
    prompt         = "一杯熱拿鐵放在木桌上，清晨窗邊自然光，淺景深，商業攝影"
    width          = 1024
    height         = 1024
    steps          = 8
    guidance_scale = 1
    sampler        = "UniPC Trailing"
    seed           = -1
} | ConvertTo-Json

$r = Invoke-RestMethod -Uri http://10.150.95.36:7860/sdapi/v1/txt2img `
     -Method Post -ContentType 'application/json; charset=utf-8' `
     -Body ([Text.Encoding]::UTF8.GetBytes($body)) -TimeoutSec 300

[IO.File]::WriteAllBytes("$PWD\output.png", [Convert]::FromBase64String($r.images[0]))
```

> [!IMPORTANT]
> Windows PowerShell 5.1 預設不是用 UTF-8 送 body，中文提示詞會變亂碼。務必像上面一樣用 `[Text.Encoding]::UTF8.GetBytes()` 轉成位元組再送。

### 4.2 Python

```python
import base64, requests

API = "http://10.150.95.36:7860"

def txt2img(prompt, width=1024, height=1024, seed=-1, out="output.png"):
    payload = {
        "prompt": prompt,
        "width": width,
        "height": height,
        "steps": 8,
        "guidance_scale": 1,
        "sampler": "UniPC Trailing",
        "seed": seed,
    }
    r = requests.post(f"{API}/sdapi/v1/txt2img", json=payload, timeout=300)
    r.raise_for_status()
    with open(out, "wb") as f:
        f.write(base64.b64decode(r.json()["images"][0]))
    return out

txt2img("A minimalist poster with the text \"KLIO\" in bold serif, beige paper texture")
```

### 4.3 curl（Git Bash / macOS / Linux）

```bash
curl -s http://10.150.95.36:7860/sdapi/v1/txt2img \
  -H "Content-Type: application/json" \
  -d '{"prompt":"a red apple on a wooden table","width":1024,"height":1024,"steps":8,"guidance_scale":1,"seed":-1}' \
  | python -c "import sys,json,base64;open('output.png','wb').write(base64.b64decode(json.load(sys.stdin)['images'][0]))"
```

### 4.4 以圖生圖（img2img）

```python
with open("input.png", "rb") as f:
    init = base64.b64encode(f.read()).decode()

payload = {
    "prompt": "same scene, watercolor illustration style",
    "init_images": [init],
    "strength": 0.6,        # 0~1，越高改動越大
    "width": 1024, "height": 1024,
    "steps": 8, "guidance_scale": 1, "seed": -1,
}
r = requests.post(f"{API}/sdapi/v1/img2img", json=payload, timeout=300)
```

---

## 5. 常見問題

| 狀況 | 原因／處理 |
| --- | --- |
| 連線逾時、拒絕連線 | Draw Things App 沒開、API Server 沒啟用，或不在同一區網 |
| 請求卡很久 | 伺服器一次只處理一張，其他人的請求會排隊；`-TimeoutSec` / `timeout` 設長一點（≥300 秒） |
| 圖片過曝、色彩爆掉 | `guidance_scale` 被設成大於 1，改回 `1` |
| 結果和預期設定不同 | 沒帶的參數會沿用 App 目前設定，請明確帶上 `width`、`height`、`steps` 等 |
| 中文提示詞變亂碼 | PowerShell 5.1 需用 UTF-8 位元組送 body（見 4.1） |
| 尺寸怪怪的或報錯 | 寬高必須是 64 的倍數 |

> [!CAUTION]
> 這台伺服器沒有任何驗證，任何在同網段的人都能呼叫。不要把 IP / port 對外公開，也不要用 port forwarding 暴露到網際網路。
