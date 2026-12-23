# 草稿素材：`design-taste-notes`（C 方案：頂級設計工作室的門面心理學）

> 本檔記錄 2026-12-23 以 Playwright 實機量測 5 間設計工作室首頁（1440×900 桌機與 390×844 手機）的第一手數據與觀察筆記，作為 `mockup.html` 與後續五篇排程文章的共同事實底稿。

## 實測數據總表（2026-12-23）

| 工作室 | 網址 | 主字體（實測 loadedFonts / computed） | 首屏策略 | 頁面倍數 (Height/900) | DOM 節點 | 圖片 / 影片 / Canvas | 技術棧偵測 |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **nendo** | https://www.nendo.jp/en/ | 無 WebFont（系統無襯線 + YuGothic） | 純白兩欄作品牆（手繪草圖＋實體作品） | 11.86x | 296 | 45 img / 0 video / 0 canvas | WordPress + jQuery + Masonry |
| **Work & Co** | https://work.co/ | `HelveticaNowDisplay` (56px) + `adobe-garamond-pro` (20px) | 紅條＋白底大字宣言＋客戶引文 | 3.68x | 525 | 6 img / 0 video / 0 canvas | Vite SPA（極簡輕量包） |
| **BASIC/DEPT®** | https://www.basicagency.com/ | `SctoGroteskA`（單一字族貫穿全站） | 全幅 Showreel＋圓形 Watch Reel 按鈕 | 11.03x | 757 | 23 img / 2 video / 60 svg | Next.js + 無障礙讀屏入口 |
| **Locomotive** | https://locomotive.ca/en | `LocomotiveNew` (70px) + `HelveticaNowDisplay` (15px) | 深紅電影感影片＋技術徽章大標 | 7.33x | 603 | 7 img / 1 video / 2 canvas | 自研 Bundle + Three.js + Lenis/Locomotive Scroll |
| **SHIFTBRAIN** | https://shiftbrain.com/ | `TT Norms ExtraLight` (50px) + `YakuHanJP` + `A+EqpB-游ゴシック体 Pr6N M` | 全黑進場遮罩 → 100vh 互動舞台＋HUMAN MODE | 1.00x | 3,614 | 176 img / 59 video / 1 canvas | WordPress + Webpack + Three.js + Locomotive Scroll |

## 關鍵觀察筆記

1. **DOM 節點數差了 12 倍**：`nendo` 只有 296 個節點，連 SVG 和 WebFont 都沒有；`SHIFTBRAIN` 高達 3,614 個節點外加 59 支影片標籤，呈現兩種完全相反的極端哲學。
2. **「懂技術」不等於「塞滿套件」**：`Locomotive` 雖然用了 Three.js（2 個 canvas）和自家平滑捲動引擎，卻把總 DOM 壓在 603 個、外部腳本只有 7 支，工程紀律非常高。
3. **字體選擇直接洩漏商業定位**：
   - 工業／空間大師（nendo）：不搶作品風采，直接用系統字。
   - 數位產品顧問（Work & Co）：現代黑體標題配古典 Garamond 襯線，傳達「理性＋老派專業信任」。
   - 美式品牌大廠（BASIC/DEPT®）：單一幾何無襯線 `SctoGroteskA` 搭配全大寫導覽，強調系統一致與商業規模。
   - 創意技術團隊（Locomotive）：客製細長襯線碰撞工業代碼徽章，故意製造「藝術 × 工程」的衝突感。
   - 日系細節狂（SHIFTBRAIN）：連日文全形標點的間距都特別引入 `YakuHanJP` 來做光學字距修正。
