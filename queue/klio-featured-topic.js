/* ==========================================================================
   KLIO Featured Topic Module (首頁主打專題設定檔)
   發佈時請移至 assets/js/klio-featured-topic.js
   每次換主打專題只需更新這份設定檔，無需修改 index.html；
   各篇是否已上線會自動比對 window.KLIO_REPORTS 中的檔名 slug。
   ========================================================================== */
window.KLIO_FEATURED_TOPIC = {
  id: 'phone-history',
  kicker: 'FEATURED · 2026',
  categoryLabel: '科技玩物與車庫',
  seriesId: 'tech-garage',
  title: '十七支手機，二十年手感',
  desc: '從 2001 年可換彩殼的 Nokia 8310、夏普測試線上的雙軸摺疊與 CCD，一路走到全觸控防水、電競散熱與現代摺疊機。用親手摸過的 17 支手機，拼出二十年的硬體設計史。',
  totalParts: 4,
  ctaLabel: '進入專題 →',
  timelineLabel: '2001 — 2025 · 17 DEVICES',
  stageVisuals: [
    { part: 1, src: './assets/images/phone-history/part1/sharp-t923-white-hq.webp', label: 'SHARP WX-T923 · 2009 雙軸 90° 旋轉摺疊' },
    { part: 2, src: './assets/images/phone-history/part2/xperia-z1-hq.webp', label: 'Sony Xperia Z1 · 2013 全平衡黑曜石防水' },
    { part: 3, src: './assets/images/phone-history/part3/rog-phone-1-hq.webp', label: 'ROG Phone 初代目 · 2018 電競散熱與硬體極限' },
    { part: 4, src: './assets/images/phone-history/part4/moto-razr-50-ultra-hq.webp', label: 'Motorola Razr 50 Ultra · 2024 滿版外螢幕小摺疊' }
  ],
  bonusOldFile: '20260319_mobile_pc.html',
  parts: [
    {
      part: 1,
      slug: 'phone_history_part1',
      era: '2001–2009',
      shortTitle: '在黑色玻璃之前：還能換殼與轉螢幕的年代',
      teaser: 'Nokia 8310 · SHARP WX-T923 · WX-T930',
      statusText: '待發布'
    },
    {
      part: 2,
      slug: 'phone_history_part2',
      era: '2008–2014',
      shortTitle: '拿掉實體鍵盤之後：從觸控筆到防水黑曜石',
      teaser: 'Nokia 5800 · Xperia Arc · SH930W · Z1',
      statusText: '待發布'
    },
    {
      part: 3,
      slug: 'phone_history_part3',
      era: '2014–2023',
      shortTitle: '直板手機最狂的十年：從蘋果神話到電競行李箱',
      teaser: 'iPhone 6 · MIX 2 · ROG Phone 初代目 · iPhone 12 · realme 11 Pro+',
      statusText: '待發布'
    },
    {
      part: 4,
      slug: 'phone_history_part4',
      era: '2024–2025',
      shortTitle: '直板走完之後：小摺疊、大眼蔡司與回到夏普',
      teaser: 'Motorola Razr 50 Ultra · vivo X300 · AQUOS R10',
      statusText: '待發布'
    }
  ]
};
