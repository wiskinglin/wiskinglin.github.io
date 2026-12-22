# KLIO. Web Effects 互動技術庫（Effect Library）

> **目的**：整理 9 種常見的現代網頁互動特效，拆解它們的底層原理、網路上的真實產品應用，以及在 **KLIO**（零建置、純原生 HTML/CSS/JS、手機優先）網站裡**真正有敘事價值**的落地用法——拒絕無意義的 AI slop 特效。
>
> **互動實作展示頁**：[`mockup.html`](./mockup.html)（所有範例皆直接串接 KLIO 站內真實攝影、硬體檔案與研究報告，支援桌機與 390px 手機觸控）。

---

## 快速總覽：9 種技術 × 網路真實應用 × KLIO 落地場景

| 編號 | 技術名稱 | 核心機制 | 網路真實代表應用 | KLIO 最適合的應用場景 | 手機（390px）必做適配 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | **Clip-path 動態遮罩** | CSS `clip-path` + Lerp 平滑插值 | **NYT Interactive**（專題圖表揭露）、相機評測前後對照 | 實拍原圖對比（Leica 日/夜、Zeiss 廣/長焦、微距） | 改用 `pointerdown/pointermove` + `touch-none` 拖曳 |
| **02** | **Click Physics 按壓回饋** | 彈簧阻尼公式（Hooke's Law）+ 陰影壓扁 + Web Audio | **Linear**（`Cmd+K` / 卡片）、**Stripe Checkout**（按鈕變形） | `CALCUKLIO` 鍵盤、深淺主題開關、報告底部收藏鈕 | 按下立即回饋（`<100ms`），不依賴 hover |
| **03** | **Cursor Reveal 游標透視鏡** | Canvas 圓形裁切遮罩 + 雙圖疊層 | **Vercel / Linear**（Spotlight 聚光卡片）、硬體拆解專題 | 成對實拍圖檢視（整機外觀 ↔ 背面散熱／鏡頭微距） | 支援手指按住滑動，提供鏡片半徑滑桿 |
| **04** | **Particle Vortex 流體粒子場** | Canvas 2D 混合模式（`lighter`）+ 軌道力學 | **Active Theory / Lusion**（品牌首頁氛圍場）、資料星雲 | KLIO 52 篇報告四大主題知識星雲視覺化 | 調降粒子數與 DPR 上限（`<=2`）保 60fps |
| **05** | **Cursor Repel 排斥力場** | 平方反比排斥向量 + 彈性歸位 | **Codrops** 實驗排版、設計工作室品牌宣言 Hero | 品牌標語「KLIO. Think Smart」與 8 大工具羅盤 | 縮小排斥半徑、放大取樣步距避免過密 |
| **06** | **Image Sequence 序列演進軸** | 滾輪／拖曳進度映射影格索引 + 預載 | **Apple 產品頁**（AirPods Pro / MacBook 滾動旋轉拆解） | 小摺疊外螢幕進化史（2020→2024）、20 年手機演進 | 同時支援滑桿、左右滑動與一鍵「自動播放」 |
| **07** | **Spring Physics 二維彈簧吊牌** | 2D 彈簧方程 + 偏心抓取力矩（Torque） | **Apple iOS / SwiftUI** 卡片甩動、**Framer Motion** 互動堆疊 | 「科技玩物與車庫」三大長篇專題實體吊牌 | 390px 改為錯落三點錨點，避免卡片超出邊界 |
| **08** | **3D Product Flip 實體雙面翻轉** | CSS `preserve-3d` + 六面厚度擠出 + 慣性旋轉 | **Apple Card** 卡片預覽、電商 360° 規格卡 | 硬體收藏雙面檔案卡（正面真機 ↔ 背面規格與短評） | 同時提供「點擊翻面」按鈕與手指拖曳旋轉 |
| **09** | **3D Hover Tilt 景深全息卡** | 游標傾角映射 + 多層 `translateZ` + `color-dodge` | **Pokémon TCG / Stripe** 全息卡、**Apple TV** 電影海報 | KLIO 首頁精選深度報告典藏卡 | 手機無 hover，必備「自動懸浮演示」或觸控傾斜 |

---

## 逐項技術拆解與真實應用研究

### 01. Clip-path 動態遮罩揭露

- **白話原理**：把兩張圖疊在一起，用 CSS `clip-path`（`inset`、`circle`、`polygon`）只顯示上層的一部分，再搭配平滑插值（Lerp：`cur += (target - cur) * 0.14`）讓遮罩跟隨手指或游標滑動時帶有慣性，不會生硬跳動。
- **網路真實應用**：
  - **The New York Times Interactive**（如巴黎聖母院大火、專題報導）：隨捲動或互動逐步揭露建築剖面、前後對照圖與地圖圖層。
  - **影像與硬體評測媒體**：Before / After 畫質對比、HDR 開關對比、日夜實拍比較。
- **KLIO 落地場景**：`phone-history` Part 4 的 Leica（SHARP R10）與 Zeiss（vivo X300）實拍原圖對照，讀者能直覺滑動比較發色與焦段。
- **核心程式碼骨架**：
  ```js
  curX += (targetX - curX) * 0.14;
  // 雙幕對比
  revealLayer.style.clipPath = `inset(0 0 0 ${curX.toFixed(2)}%)`;
  // 光圈圓鏡
  revealLayer.style.clipPath = `circle(${aperture}% at ${curX}% ${curY}%)`;
  ```
- **避坑提醒**：對比容器務必加 `touch-none`（`touch-action: none`），否則手機手指左右拖曳時會和瀏覽器返回手勢打架。

---

### 02. Click Physics 按壓物理回饋

- **白話原理**：一般網頁按鈕點下去沒有重量感。Click Physics 透過「按下時下陷並壓扁陰影（`<100ms`）」→「放開時用彈簧阻尼公式（`F = -kx - cv`）微幅過衝再回正」，讓數位按鈕擁有類似實體機械鍵帽或撥桿的爽脆觸感。
- **網路真實應用**：
  - **Linear**：`Cmd + K` 指令面板、卡片拖曳與按鈕皆採用高剛性彈簧曲線，讓網頁應用有原生桌面軟體的俐落感。
  - **Stripe Checkout**：付款按鈕點擊後在原地平滑變形為 Loading／打勾狀態（零版面位移），搭配微幅下壓縮放與驗證失敗時的彈簧左右搖晃，降低結帳焦慮。
  - **Apple iOS / Web**：系統開關、按鈕按下微縮（`scale(0.96)`）與彈性回彈。
- **KLIO 落地場景**：
  - `tools/calculator.html`（`CALCUKLIO`）實體鍵帽計算機。
  - `klio-shell.js` 深淺雙主題（黑曜石／象牙紙本）切換開關。
  - 報告底部的「收藏筆記 / 複製連結」微回饋按鈕。
- **避坑提醒**：不要做成誇張的科幻蓄力噴火星（那是 AI slop）；克制的 3–4px 下壓深度與 1.01–1.02 過衝回彈，質感遠勝花俏粒子。

---

### 03. Cursor Reveal 游標光學透視鏡

- **白話原理**：在底層畫出外觀圖，利用 Canvas `ctx.arc()` + `ctx.clip()` 在游標／手指周圍開一個圓形視窗，視窗內繪製第二張細節圖（可微幅放大 `1.06x` 或疊加高對比濾鏡），外框加上鏡頭邊環與準星。
- **網路真實應用**：
  - **Vercel / Linear / Aceternity UI**：暗色介面中的「聚光燈卡片（Spotlight Card）」，游標移動時照亮隱藏的網格線、邊框高光或次要資訊。
  - **精品與工業設計官網**：手錶、汽車、硬體開箱頁用透視鏡檢視內部結構或材質紋理。
- **KLIO 落地場景**：KLIO 的 `phone-history` 與 `laptop-history` 本身就整理了成對的 `-hq.webp`（整機）與 `-detail.webp` / `-back.webp`（微距與背面），放進透視鏡完全不浪費素材。

---

### 04. Particle Vortex 流體粒子星雲

- **白話原理**：在 HTML5 `<canvas>` 維護上千個極座標粒子，每一幀用半透明底色覆蓋產生拖尾，並用 `globalCompositeOperation = 'lighter'` 讓重疊處自然發光；按住畫面時施加強向心收縮力，放開時恢復軌道。
- **網路真實應用**：
  - **Active Theory、Lusion** 等 Awwwards 常勝設計工作室：用作首頁 Hero 的氛圍背景與互動實驗。
  - **AI / 數據平台首頁**：用來象徵資料流、算力叢集或知識網絡。
- **KLIO 落地場景**：作為「KLIO 52 篇報告 × 四大專題」的知識圖譜視覺入口，粒子顏色直接對應全站語意色（AI 藍 `#60a5fa`、商業綠 `#34d399`、車庫金 `#d4af37`、生活琥珀 `#f59e0b`）。
- **避坑提醒**：絕對不要拿來蓋住正文閱讀區；只適合做首頁視覺槽或專題過場，且裝置像素比（DPR）應限制在 `Math.min(devicePixelRatio, 2)` 以防手機發燙掉幀。

---

### 05. Cursor Repel 游標排斥與磁感力場

- **白話原理**：把文字（透過離屏 Canvas 取樣像素點）或網格微針當作大量獨立質點，當游標進入半徑內時，依距離施加平方反比推力讓質點散開或旋轉對齊，離開後靠彈性係數歸位。
- **網路真實應用**：
  - **Codrops / 互動品牌活動頁**：動態排斥字體（Kinetic Typography）用於展覽主視覺與互動海報。
  - **開發者工具著陸頁**：背景微點陣列（Dot Matrix）隨游標產生漣漪，增加靜態頁面的生命力。
- **KLIO 落地場景**：品牌標語「KLIO. Think Smart, Look Amazing」互動開頭，或 `tools/index.html` 8 大本地工具的磁感背景。

---

### 06. Image Sequence 序列影格時間軸

- **白話原理**：把一組連續照片（或影片拆出的影格）預先載入記憶體，將滑鼠滾輪、頁面捲動位置或手指拖曳距離線性映射到影格編號（`0..N-1`），即時繪製在 `<canvas>` 上並同步切換旁白文字。
- **網路真實應用**：
  - **Apple 產品頁（AirPods Pro、iPhone、Mac Pro）**：業界最經典範例——不用 `<video>`（避免手機解碼延遲與無法精準回拉），而是把 100–300 張影格畫在 sticky `<canvas>` 上，讓使用者邊捲動邊拆解產品。
  - **汽車官網（Porsche / Tesla）**：360° 繞車檢視與車體結構透視。
- **KLIO 落地場景**：
  - `phone-history/part4/flip-era/`：四代小摺疊外螢幕進化（2020 Z Flip → 2024 Razr 50 Ultra），用滾輪或拉桿直接看到外螢幕從 1.1 吋長大到 4.0 吋。
  - 20 年手機演進史時間軸（2001 Nokia 8310 → 2025 AQUOS R10）。
- **避坑提醒**：多圖切換若影格數少（例如 4–8 張實拍），可在相鄰兩張圖之間做透明度淡入淡出（Crossfade）+ 輕微位移縮放，視覺會比硬切流暢許多。

---

### 07. Spring Physics 二維彈簧與力矩卡片

- **白話原理**：每個卡片綁定一個錨點 `(ax, ay)`，拖曳時記錄滑鼠速度與「抓取點偏離卡片中心」的力臂距離產生旋轉力矩（Torque）；放開後由二維彈簧方程式 `a = (-k·Δx - c·v) / m` 驅動回彈與擺盪。
- **網路真實應用**：
  - **Apple iOS 系統手勢與卡片堆疊**：拖曳放開後依初速度慣性飛出或彈回，讓介面有物理重量。
  - **Framer Motion / React Spring 作品集**：可把玩的貼紙、通行證、名片牆。
- **KLIO 落地場景**：KLIO「科技玩物與車庫」三大長篇連載（十七支手機、十二台車移動車庫、電玩與 PC 編年史）的互動卡片牆。
- **避坑提醒**：只動畫 `transform: translate3d(...) rotate(...)`，絕不改 `top/left`；手機版需重新計算錨點座標，確保三張卡都在 390px 視窗內可抓得到。

---

### 08. 3D Product Flip 真厚度雙面檔案卡

- **白話原理**：在父層設 `perspective: 1400px` 與 `transform-style: preserve-3d`，用 6 個面（正面 `translateZ(+12px)`、背面 `rotateY(180deg) translateZ(+12px)`、加上上下左右 4 條 24px 寬金屬側邊）拼出有真實厚度的實體盒，搭配 `backface-visibility: hidden` 與慣性插值旋轉。
- **網路真實應用**：
  - **Apple Card / 金融卡產品頁**：立體金屬卡片旋轉展示正反面雷射雕刻質感。
  - **電商與博物館數位典藏**：正面看文物／商品外觀，翻到背面看規格表、年份與策展筆記。
- **KLIO 落地場景**：單一硬體收藏檔案卡（ROG Phone 初代目、Motorola Razr 50 Ultra、SHARP AQUOS R10、ThinkPad X260），一面看實機、一面看重點規格與一句編輯短評，非常適合嵌在長篇硬體文章中當作「重點摘要卡」。

---

### 09. 3D Hover Tilt 五層景深與全息箔片

- **白話原理**：根據游標在卡片上的相對座標 `(nx, ny)` 算出 `rotateX` / `rotateY` 傾角，卡片內的元素分別放在不同 `translateZ` 深度（例如背景框 `-12px`、標籤 `+20px`、主標題 `+46px`）產生真實立體視差，最上層再疊加 `mix-blend-mode: color-dodge` 虹彩漸層與徑向高光。
- **網路真實應用**：
  - **Pokémon TCG 線上閃卡展示 / 數位收藏卡**：隨角度變換彩虹金屬箔反光。
  - **Apple TV / Disney+ 海報卡片**：游標移上時微傾並帶出層次高光，強化焦點感。
  - **Stripe / SaaS 價格與方案卡片**：用細膩景深凸顯主打方案。
- **KLIO 落地場景**：首頁精選深度報告典藏卡（如《AI 生圖排版實戰》、《小國 AI 避險策略》、《AI 算力的能源賽局》），並附上直連報告頁的入口。
- **避坑提醒**：手機沒有 hover，務必提供「自動懸浮演示」或觸控滑動傾斜，同時尊重系統 `prefers-reduced-motion: reduce` 設定。

---

## KLIO 採用原則（從這份技術庫挑效果進正式站時）

1. **先有內容問題，再選特效**：要對比兩張照片才用 `01 Clip-path`；要讓工具按鈕好按才用 `02 Click Physics`；要看多代硬體演進才用 `06 Image Sequence`。絕不為了「看起來很酷」硬塞。
2. **零外部依賴優先**：所有核心數學（Lerp、Hooke's Law 彈簧、CSS 3D、Canvas 2D、Web Audio）都能用原生 JS 幾十行寫完，符合 KLIO 純靜態零建置架構，五年後依然能開。
3. **只動 GPU 合成屬性**：所有動畫只操作 `transform`、`opacity`、`clip-path` 或 `<canvas>`，避免觸發瀏覽器 Layout Reflow。
4. **手機 390px 第一公民**：所有游標效果必須有對應的 `pointer` 觸控方案或自動演示開關。
