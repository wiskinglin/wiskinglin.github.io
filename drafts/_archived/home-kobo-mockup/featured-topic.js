/* ==========================================================================
   KLIO Featured Topic Module (嵌入式主打主題設定檔)
   首頁只留一個固定槽位，每次換主題只需更新這份獨立設定檔，完全不用改 index.html
   ========================================================================== */
window.KLIO_FEATURED_TOPIC = {
  id: 'phone-history',
  kicker: 'FEATURED · 2026 NOV',
  categoryLabel: '科技玩物與車庫',
  seriesId: 'tech-garage',
  title: '十七支手機的二十年演進',
  desc: '從 2001 年可換彩殼的 Nokia 8310、夏普測試線上的雙軸摺疊與 CCD，一路走到全觸控防水、電競散熱與現代摺疊機。用親手摸過的 17 支手機，拼出二十年的硬體設計史。',
  totalParts: 4,
  ctaLabel: '進入專題 →',
  timelineLabel: '2001 — 2025 · 17 DEVICES',
  stageVisuals: [
    { part: 1, src: '../../assets/images/phone-history/part1/sharp-t923-white-hq.webp', label: 'SHARP WX-T923 · 2009 雙軸 90° 旋轉摺疊' },
    { part: 2, src: '../../assets/images/phone-history/part2/xperia-z1-hq.webp', label: 'Sony Xperia Z1 · 2013 全平衡黑曜石防水' },
    { part: 3, src: '../../assets/images/phone-history/part3/rog-phone-1-hq.webp', label: 'ROG Phone 初代目 · 2018 電競散熱與硬體極限' },
    { part: 4, src: '../../assets/images/phone-history/part4/moto-razr-50-ultra-hq.webp', label: 'Motorola Razr 50 Ultra · 2024 滿版外螢幕小摺疊' }
  ],
  bonusOldFile: '20260319_mobile_pc.html',
  parts: [
    {
      part: 1,
      live: true,
      href: './phone-part1-demo.html',
      era: '2001–2009',
      shortTitle: '在黑色玻璃之前：功能機黃金年代',
      teaser: 'Nokia 8310 · SHARP WX-T923 · WX-T930'
    },
    {
      part: 2,
      live: true,
      href: './phone-part2-demo.html',
      era: '2008–2014',
      shortTitle: '拿掉實體鍵盤之後：全觸控早期摸索',
      teaser: 'Nokia 5800 · Xperia Arc · SH930W · Z1'
    },
    {
      part: 3,
      live: true,
      href: './phone-part3-demo.html',
      era: '2014–2023',
      shortTitle: '直板手機最瘋狂的十年：穩定生態與硬體極限',
      teaser: 'iPhone 6 · MIX 2 · ROG Phone 初代目 · iPhone 12 · realme 11 Pro+'
    },
    {
      part: 4,
      live: true,
      href: './phone-part4-demo.html',
      era: '2024–2025',
      shortTitle: '從滿版小摺疊到方正夏普：摺疊復興與日系回歸',
      teaser: 'Motorola Razr 50 Ultra · vivo X300 · AQUOS R10'
    }
  ]
};
