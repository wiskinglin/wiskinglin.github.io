window.KLIO_REPORTS_CATEGORIES = [
  { id: 'all', label: '全部報告' },
  { id: 'tech', label: '科技與 AI' },
  { id: 'business', label: '商業與市場' },
  { id: 'life', label: '生活與設計' }
];

window.KLIO_REPORTS_SERIES = [
  {
    "id": "ai-dev",
    "label": "AI實戰與開發",
    "description": "看 AI 怎麼接手寫程式、做簡報、跑測試，以及本機工作流與算力應用的實戰紀錄。"
  },
  {
    "id": "business-solo",
    "label": "商業與一人公司",
    "description": "聊商業模式、產品定價、團隊管理，以及小團隊與一人公司如何打造護城河。"
  },
  {
    "id": "tech-garage",
    "label": "科技玩物與車庫",
    "description": "手機、筆電、電視、遊戲機到汽機車，寫每天摸得到、開出門的硬體與移動觀察。"
  },
  {
    "id": "life-design",
    "label": "思考生活與設計",
    "description": "整理閱讀筆記、投資防呆、日常習慣實驗，以及視覺排版與生活設計的心得。"
  }
];

window.KLIO_SERIES_CHAINS = {
  "phone-history": {
    "label": "十七支手機，二十年手感",
    "seriesId": "tech-garage",
    "items": [
      {
        "part": 1,
        "slug": "phone_history_part1",
        "title": "在黑色玻璃之前：還能換殼與轉螢幕的年代",
        "sub": "Nokia 8310 · SHARP WX-T923 · SHARP WX-T930"
      },
      {
        "part": 2,
        "slug": "phone_history_part2",
        "title": "拿掉實體鍵盤之後：從觸控筆到防水黑曜石",
        "sub": "Nokia 5800 · Sony Xperia Arc · SHARP SH930W · Sony Xperia Z1"
      },
      {
        "part": 3,
        "slug": "phone_history_part3",
        "title": "從蘋果神話到電競行李箱",
        "sub": "iPhone 6 · OPPO R11s Plus · 小米 MIX 2 · ROG Phone · iPhone 12 · Reno 4 · realme 11 Pro+"
      },
      {
        "part": 4,
        "slug": "phone_history_part4",
        "title": "小摺疊、大眼蔡司與回到夏普",
        "sub": "Motorola Razr 50 Ultra · vivo X300 · SHARP AQUOS R10"
      }
    ]
  }
};

window.KLIO_REPORTS = [
  {
    "file": "20261229_studio_homepage_psychology.html",
    "date": "2026-12-29",
    "title": "頂級設計工作室的門面心理學：五間日歐美官網怎麼在 10 秒內贏得信任",
    "summary": "為什麼有的工作室連特殊字體都不用，有的卻拉下全黑布幕等你三秒？從靈感書籤挑出 5 間日歐美頂尖官網，用版面骨架拆解它們在 10 秒內贏得信任的方式。",
    "category": "life",
    "categoryLabel": "思考生活與設計",
    "cover": "",
    "series": "life-design",
    "cardType": "design-taste-gallery",
    "isEditorial": true
  },
  {
    "file": "ebook_ch01_spacex_grok_bot",
    "href": "./tools/ebook/#01-spacex-grok-bot",
    "date": "2026-12-20",
    "title": "SpaceX 單月萬筆 PR 的工程護欄",
    "summary": "單月合併逾 11,000 筆 PR 卻將回滾率壓在 0.5%：用靜態型別與自訂 Lint 取代長篇提示詞，零 Token 直接攔截錯誤。",
    "category": "tech",
    "categoryLabel": "AI實戰與開發",
    "cover": "./assets/images/ebook-covers/ch01-spacex-grok-bot.webp",
    "mobileFocal": "80% 25%",
    "series": "ai-dev",
    "cardType": "ebook-spotlight",
    "ebookChapter": "01",
    "ebookPart": "第一篇 · 大廠實戰"
  },
  {
    "file": "ebook_ch08_hardware_devices",
    "href": "./tools/ebook/#08-hardware-devices",
    "date": "2026-12-17",
    "title": "本機 AI 硬體盤點與經濟算帳",
    "summary": "從既有 6 GB 筆電顯卡、Mac mini M4 Pro 到 NVIDIA DGX Spark，算清記憶體頻寬與十九年雲端月費的真實取捨。",
    "category": "tech",
    "categoryLabel": "AI實戰與開發",
    "cover": "./assets/images/ebook-covers/ch08-hardware-devices.webp",
    "mobileFocal": "76% 35%",
    "series": "ai-dev",
    "cardType": "ebook-spotlight",
    "ebookChapter": "08",
    "ebookPart": "第二篇 · 本機硬體"
  },
  {
    "file": "ebook_ch12_workspace_and_skills",
    "href": "./tools/ebook/#12-workspace-and-skills",
    "date": "2026-12-15",
    "title": "跨工具不漂移的 AGENTS.md 與 Skill 規範",
    "summary": "同時混用多套 AI 編輯器時，用單一真相源與按需載入的技能資料夾，讓工作流不隨模型換代重練。",
    "category": "tech",
    "categoryLabel": "AI實戰與開發",
    "cover": "./assets/images/ebook-covers/ch12-workspace-and-skills.webp",
    "mobileFocal": "72% 32%",
    "series": "ai-dev",
    "cardType": "ebook-spotlight",
    "ebookChapter": "12",
    "ebookPart": "第三篇 · 框架與技能"
  },
  {
    "file": "ebook_ch14_plans_overview",
    "href": "./tools/ebook/#14-plans-overview",
    "date": "2026-12-12",
    "title": "五大 AI 訂閱方案與預算混搭",
    "summary": "Claude、ChatGPT、Gemini、Grok 與 Perplexity 攤開比對：同樣每月 20 美元，誰給最深寫碼代理，誰打包 5 TB 空間與 A100 算力。",
    "category": "tech",
    "categoryLabel": "AI實戰與開發",
    "cover": "./assets/images/ebook-covers/ch14-plans-overview.webp",
    "mobileFocal": "78% 45%",
    "series": "ai-dev",
    "cardType": "ebook-spotlight",
    "ebookChapter": "14",
    "ebookPart": "第四篇 · 訂閱指南"
  },
  {
    "file": "20261210_laptop_history.html",
    "date": "2026-12-10",
    "title": "在輕薄與算力之間擺盪：2010–2026 十六年筆電演進紀錄",
    "summary": "十六年換了十台筆電，外加一台大平板與模組化迷你主機。從澳洲打工淋過啤酒的 ThinkPad、9.98 mm 超薄 Swift 7、2021 礦潮雙 RTX 3060，一路繞回今年專跑本機 AI 的 MacBook Air M2。",
    "category": "tech",
    "categoryLabel": "科技玩物與車庫",
    "cover": "./assets/laptop-history/images/macbook-m2-13-hq.webp",
    "series": "tech-garage",
    "cardType": "laptop-caliper",
    "isEditorial": true
  },
  {
    "file": "20261207_mobility_garage.html",
    "date": "2026-12-07",
    "title": "十二台車的移動車庫：2000–2026 二十五年移動紀錄",
    "summary": "40 歲生日禮物 Tesla Model Y Juniper、陪伴 6 年的 CR-V 5 代、看到心情就好的 G35 Coupe，以及從奔騰 G3 到 JET SL、勁戰五代、GSR 125 的 12 台汽機車移動編年史。",
    "category": "life",
    "categoryLabel": "科技玩物與車庫",
    "cover": "./assets/mobility-garage/images/12-tesla-modely-juniper.jpg",
    "series": "tech-garage",
    "cardType": "garage-showroom"
  },
  {
    "file": "20261130_phone_history_part4.html",
    "date": "2026-11-30",
    "title": "小摺疊、大眼蔡司與回到夏普",
    "summary": "走過一輪主流手機規格極限後，最後停在滿版小摺疊的機構樂趣、蔡司與徠卡之爭，與方正夏普。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "assets/images/phone-history/part4/moto-razr-50-ultra-hq.webp",
    "series": "tech-garage",
    "collection": "phone-history",
    "collectionTitle": "十七支手機，二十年手感",
    "part": 4,
    "totalParts": 4,
    "era": "2024–2025",
    "isEditorial": true
  },
  {
    "file": "20261130_phone_history_part3.html",
    "date": "2026-11-30",
    "title": "從蘋果神話到電競行李箱",
    "summary": "十年間換過七支智慧型手機，親眼看主流陣營定型、也摸過廠商最不計成本的硬體實驗。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "assets/images/phone-history/part3/rog-phone-1-hq.webp",
    "series": "tech-garage",
    "collection": "phone-history",
    "collectionTitle": "十七支手機，二十年手感",
    "part": 3,
    "totalParts": 4,
    "era": "2014–2023",
    "isEditorial": true
  },
  {
    "file": "20261130_phone_history_part2.html",
    "date": "2026-11-30",
    "title": "拿掉實體鍵盤之後：從觸控筆到防水黑曜石",
    "summary": "四支風格迥異的早期觸控機，陪著手掌重新學會怎麼跟一塊玻璃相處。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "assets/images/phone-history/part2/xperia-z1-hq.webp",
    "series": "tech-garage",
    "collection": "phone-history",
    "collectionTitle": "十七支手機，二十年手感",
    "part": 2,
    "totalParts": 4,
    "era": "2008–2014",
    "isEditorial": true
  },
  {
    "file": "20261130_phone_history_part1.html",
    "date": "2026-11-30",
    "title": "在黑色玻璃之前：還能換殼與轉螢幕的年代",
    "summary": "NT$ 14,800 的 8310 滑雪與三塊錢簡訊，到夏普測試線上的雙軸旋轉與 800 萬畫素 CCD。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "assets/images/phone-history/part1/sharp-t923-white-hq.webp",
    "series": "tech-garage",
    "collection": "phone-history",
    "collectionTitle": "十七支手機，二十年手感",
    "part": 1,
    "totalParts": 4,
    "era": "2001–2009",
    "isEditorial": true
  },
  {
    "file": "20260828_managertoday_book.html",
    "date": "2026-08-28",
    "title": "輝達早年三堂課：策略聚焦與扁平組織文化",
    "summary": "黃仁勳在《輝達之道》公開輝達早期的三大失誤。這家晶片公司靠白板推演、退出紅海市場與扁平組織，建立起高透明度的決策文化。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&amp;w=2070&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260819_managertoday_72760.html",
    "date": "2026-08-19",
    "title": "企業 AI 轉型：從個人工具進化為組織能力",
    "summary": "調查顯示，61.9% 企業導入人工智慧（AI）後仍說不出實質產出，關鍵在於只提升了個人速度，卻沒改變組織運作模式。這篇筆記拆解轉型卡關的結構主因、管理層決策框架，以及兼顧資安的私有雲落地路徑。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&amp;w=2070&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260819_managertoday_56777.html",
    "date": "2026-08-19",
    "title": "高管面試提問術：從真實失誤檢視候選人當責力",
    "summary": "傳統優缺點提問常換來背稿回答，高階面試該改問真實失誤。這篇拆解認錯勇氣、復盤深度與系統修正三個指標，並附上四層追問矩陣。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&amp;w=2070&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260819_managertoday_56708.html",
    "date": "2026-08-19",
    "title": "失衡 KPI 的反噬：從老子制度觀解析雙軌考核",
    "summary": "只看個人關鍵績效指標（KPI），員工自然會為了衝刺數字而放生團隊協作。這篇筆記從《道德經》的制度觀切入，拆解雙軌考核的防弊設計與適用邊界。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&amp;w=2070&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260817_ai_trend_sovereignty.html",
    "date": "2026-08-17",
    "title": "小國 AI 避險策略：主權邊界與微型獨角獸",
    "summary": "面對美中算力競逐，臺灣得靠半導體守住人工智慧（AI）主權邊界。這篇筆記同時檢視 Claude 隱形浮水印的合規盲點，並拆解兩人創下 4 億美元營收的微型獨角獸結構。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1800&auto=format&fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260805_ai_infrastructure.html",
    "date": "2026-08-05",
    "title": "AI 算力的能源賽局：從18層寶塔到台股供電鏈",
    "summary": "對比黃仁勳的五層蛋糕與華為十八層寶塔，拆解摩爾定律放緩下的軟硬協同與電力約束，並盤點台達電等台股能源供應鏈的實質訂單。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1555066931-bf19f8fd1085?q=80&w=1800&auto=format&fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260708_ai_image_prompt_style_guide.html",
    "date": "2026-07-08",
    "title": "AI 生圖排版實戰：18 組海報風格提示詞解析",
    "summary": "這份筆記整理創作者「我是龐德」授權的 18 組人工智慧（AI）生圖提示詞，拆解五層排版結構與模型差異，涵蓋日系海報、拼貼與九宮格指令。",
    "category": "life",
    "categoryLabel": "生活與設計",
    "cover": "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1800&auto=format&fit=crop",
    "series": "life-design"
  },
  {
    "file": "20260707_ai_leadership_compass.html",
    "date": "2026-07-07",
    "title": "AI 時代的領導羅盤：重塑組織分工與長期判斷力",
    "summary": "實作門檻降低後，組織的瓶頸變成「該做什麼」與「如何長期維護」。這篇筆記從產品分工、透明治理到複利投資，整理出一套判斷力的實戰框架。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&amp;w=2064&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260702_pm_ai_prd.html",
    "date": "2026-07-02",
    "title": "產品開發的人機邊界：AI 輔助決策與共識分工原則",
    "summary": "產品團隊用 AI 寫需求文件，常省了寫稿時間卻換來開發返工。讓 AI 處理數據歸納與邊界檢查，把使用者訪談和團隊共識留給人類，才能守住產品方向。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&amp;w=800&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260702_lucky_habits.html",
    "date": "2026-07-02",
    "title": "機緣科學：建立結構化彈性的五個日常習慣",
    "summary": "注意力配置與日常習慣，決定了你能接住多少好運。史丹佛教授蒂娜．希莉格提出五項日常練習，幫個人預留結構彈性，及早修補累積成必然之厄的系統漏洞。",
    "category": "life",
    "categoryLabel": "生活與設計",
    "cover": "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&amp;w=800&amp;auto=format&amp;fit=crop",
    "series": "life-design"
  },
  {
    "file": "20260702_jensen_ai_lessons.html",
    "date": "2026-07-02",
    "title": "AI 決策會診框架：以多模型證偽校準判斷盲點",
    "summary": "輝達執行長黃仁勳主張將人工智慧（AI）用於未知領域，透過策略提問與多模型交叉會診逼出盲點，把人機協作變成鍛鍊決策判斷力的工具。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&amp;w=2064&amp;auto=format&amp;fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260702_codex_ai_ppt.html",
    "date": "2026-07-02",
    "title": "AI 簡報自動化實務：資訊分離與可編輯工作流",
    "summary": "網頁對話視窗缺乏本機上下文，複製貼上只會徒增對齊成本。這篇筆記拆解本機代理人的三層資訊分離原則與六步驟工作流，並對比圖片與原生簡報的修改代價。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&amp;w=800&amp;auto=format&amp;fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260702_ai_context_risk.html",
    "date": "2026-07-02",
    "title": "AI 幕僚的決策盲點：去脈絡化風險與權責邊界",
    "summary": "人工智慧（AI）能寫出工整的策略建議，但缺少現場脈絡的提案容易引發組織摩擦。主管必須用決策地圖劃出人機邊界，自己扛下取捨與後果。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&amp;w=800&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260701_self_discipline.html",
    "date": "2026-07-01",
    "title": "永續自律的心理機制：擺脫意志力耗損的五個跡象",
    "summary": "能撐過數年的自律，不在嚴苛的課表裡，而在每天的小選擇中。把動機從外在強迫轉為內在認同，忙亂時懂得彈性降載，就不會把意志力燒乾。",
    "category": "life",
    "categoryLabel": "生活與設計",
    "cover": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&amp;w=800&amp;auto=format&amp;fit=crop",
    "series": "life-design"
  },
  {
    "file": "20260701_pm_ai_disruption.html",
    "date": "2026-07-01",
    "title": "AI 時代的產品經理轉型：從寫規格走向定場景",
    "summary": "人工智慧（AI）能在數小時內產出文件與原型。產品經理的價值正從寫規格與管流程，轉向定義使用場景、商業判斷與數據整頓。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&amp;w=2070&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260701_midlife_transition.html",
    "date": "2026-07-01",
    "title": "中年轉型指南：放下舊頭銜，以小步實驗重塑職涯",
    "summary": "中年轉型卡關，癥結在於舊頭銜養成的慣性。這篇筆記拆解角色重設的四個階段，對比全職切離與雙軌並行的財務代價，最後附上三個明天就能開始的日常提問。",
    "category": "life",
    "categoryLabel": "生活與設計",
    "cover": "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?q=80&amp;w=800&amp;auto=format&amp;fit=crop",
    "series": "life-design"
  },
  {
    "file": "20260616_loop_engineering.html",
    "date": "2026-06-16",
    "title": "迴圈工程典範轉移：從手動提示到自主開發系統",
    "summary": "開發者正在把工作重心從「單次下提示」轉向「設計能自己跑測試、自己修錯的自主迴圈」。這篇筆記拆解迴圈系統的六個核心組件、最小可行架構，以及導入前該守住的四項門檻與三道風險防線。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1800&auto=format&fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260616_anthropic_fable5.html",
    "date": "2026-06-16",
    "title": "美國管制模型出口：Fable 5 下架與主權變局",
    "summary": "美國政府以防範網路越獄為由，命令 Anthropic 限時下架前沿模型，牽動股東通報爭議、開源突圍與各國主權 AI 戰略重組。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1800&auto=format&fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260611_tech_business_strategy.html",
    "date": "2026-06-11",
    "title": "場景敘事的定價權：從輝達簡報到宏碁行李箱",
    "summary": "輝達開出 650 萬年薪找簡報設計師，宏碁風尚行李箱三年營收破兩億並分割獨立；這兩個案例揭示科技業如何靠場景敘事重奪定價權。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&amp;w=2072&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260611_nvidia_pc_cpu.html",
    "date": "2026-06-11",
    "title": "輝達 Spark 晶片解析：本地算力改寫電腦版圖",
    "summary": "輝達與聯發科聯手推出消費端處理器 RTX Spark，將 Blackwell 繪圖核心與 128 GB 統一記憶體放進同一顆晶片，讓個人電腦在本地端就能跑出 1000 TOPS 算力，直接挑戰 Intel 與 AMD 的 x86 主導地位。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?q=80&amp;w=2072&amp;auto=format&amp;fit=crop",
    "series": "tech-garage"
  },
  {
    "file": "20260611_apple_wwdc26.html",
    "date": "2026-06-11",
    "title": "蘋果 OS 27 系統整合：端側運算與排程架構解析",
    "summary": "蘋果在 OS 27 把人工智慧（AI）推論寫進原生應用底層，並重寫中央處理器（CPU）排程與介面透明度控制，讓裝置在本地端兼顧隱私與操作流暢度。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&amp;w=2072&amp;auto=format&amp;fit=crop",
    "series": "tech-garage"
  },
  {
    "file": "20260610_promate.html",
    "date": "2026-06-10",
    "title": "豐藝集團雙軌分析：通路代理與醫療系統整合的協同機制",
    "summary": "豐藝電子靠高週轉的零組件代理撐起營收規模，子公司勁豐電子則用高毛利的醫療觸控系統守住獲利。這篇筆記對比兩家公司的財務軌跡，拆解母子公司如何共享採購議價力，以及這套雙軌模式碰到的市場邊界。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&amp;w=2070&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260610_cloudflare.html",
    "date": "2026-06-10",
    "title": "Cloudflare 邊緣運算：儲存分層與限制解析",
    "summary": "拆解 Cloudflare R2、D1、Workers KV 與 Durable Objects 的計費模型與系統上限，梳理邊緣儲存分層與非同步架構的實務筆記。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=1800&auto=format&fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260528_emba1142.html",
    "date": "2026-05-28",
    "title": "高階決策知識圖譜：台科大 EMBA 核心課程解析",
    "summary": "這份筆記整理台科大 EMBA 六大核心課程，涵蓋策略個案、組織理論、行為財務、談判賽局、多邊平台與倒 V 研究設計。重點在於拆解經理人從宏觀判讀到微觀落地的決策順序。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&amp;w=2070&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260512_zipcar.html",
    "date": "2026-05-12",
    "title": "Zipcar 商業模式淬鍊：定價重構與營運數據實證",
    "summary": "拆解 Zipcar 2000 年試營運數據：創辦團隊調降年費、改以小時計費，在成本壓力與人事重組下驗證汽車共享模型。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?q=80&w=1800&auto=format&fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260508_github_ecosystem.html",
    "date": "2026-05-08",
    "title": "GitHub 生態演進：從提示詞審計到自主代理架構",
    "summary": "記錄 2026 年 GitHub 開源生態的實務轉向：開發重心正從單一模型微調，移往系統提示詞審計、多代理協作與邊緣輕量模型，同時檢視本地部署的硬體門檻與資安邊界。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?q=80&w=1800&auto=format&fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260423_ai_analysis.html",
    "date": "2026-04-23",
    "title": "AI 工具選型解析：訂閱門檻、硬體成本與預算配置",
    "summary": "拆解通用對話、程式開發與影音生成工具的真實帳單，算清雲端訂閱與本地硬體的五年成本。這份筆記幫你按任務需求與隱私邊界，配出不浪費的 AI 工具預算。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260422_lobster_ai.html",
    "date": "2026-04-22",
    "title": "算力補貼與新青安：低利紅利背後的結構風險",
    "summary": "雲端算力補貼與新青安房貸都靠低月付吸引人入場，卻在習慣養成後推高退出成本。本文透過三組現金流試算，檢視補貼退場後的財務壓力與退路設計。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1800&auto=format&fit=crop",
    "relatedFiles": [
      "20260423_ai_analysis.html",
      "20260319_market.html"
    ]
  },
  {
    "file": "20260416_nash_equilibrium.html",
    "date": "2026-04-16",
    "title": "賽局理論推演：純策略與混合策略奈許均衡求解",
    "summary": "拆解 3×3 非合作賽局的雙邊報酬矩陣，先透過最佳回應找出唯一的純策略均衡。接著剔除嚴格劣勢策略降維，再利用無異條件算出兩組混合策略奈許均衡。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&amp;w=2071&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260416_designjob.html",
    "date": "2026-04-16",
    "title": "設計訂閱制拆解：一人公司高毛利架構與產能極限",
    "summary": "一人設計公司 Designjoy 靠零會議、單一佇列與高定價訂閱制，創下逾 200 萬美元年營收；拆解這套模式背後的時間套利與產能極限。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1555421689-d68471e189f2?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260414_localPWA.html",
    "date": "2026-04-14",
    "title": "瀏覽器離線推論架構：網頁端 AI 技術與商業解析",
    "summary": "整理瀏覽器結合 WebGPU 與漸進式網頁應用（PWA）的離線推論架構，記錄雙層快取、算力調優、白盒防禦與端側 AI 的商業邊界。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260411_theonecompany.html",
    "date": "2026-04-11",
    "title": "單人 AI 創業：瀏覽器推論架構與跨國訂閱實戰",
    "summary": "瀏覽器原生 AI 把軟體推論的邊際成本降到零。這篇筆記從技術架構、台美日市場定位與首月損益平衡，拆解單人訂閱制的實作做法。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1589758438368-0ad531db3366?q=80&w=1800&auto=format&fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260411_perfect_food.html",
    "date": "2026-04-11",
    "title": "跨境機能食品戰局：美日台三地的營養工程與在地轉譯",
    "summary": "美、日、台機能食品正透過蛋白強化、減糖工藝與法規轉譯，滲透進日常飲食。這篇筆記對比三地市場的技術路徑，整理出品牌跨區突圍的三個切入點。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "relatedFiles": [
      "20260320_StarbucksGame.html",
      "20260327_CokePepsi_Game.html"
    ]
  },
  {
    "file": "20260408_os.html",
    "date": "2026-04-08",
    "title": "全球作業系統格局重塑：架構選型與商業變現指南",
    "summary": "記憶體漲價與終端 AI 正在改寫作業系統版圖。這篇筆記拆解五大系統的市佔消長、四類開發框架的報酬率，以及小團隊如何設計商業變現路徑。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1800&auto=format&fit=crop",
    "series": "tech-garage"
  },
  {
    "file": "20260408_NodeJS_Deep_Research_Report.html",
    "date": "2026-04-08",
    "title": "Node.js 架構解析：底層機制、選型與應用邊界",
    "summary": "拆解 Node.js 的 V8 與 libuv 雙核心機制，比較三大執行環境與主流框架的選型取捨。從企業實戰案例出發，畫出 Node.js 在高併發系統中的能力邊界與生產風險。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1537498425277-c283d32ef9db?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260407_US_Iran_War_Economic_Impact.html",
    "date": "2026-04-07",
    "title": "美伊衝突經濟衝擊：霍爾木茲封鎖下的全球通膨推演",
    "summary": "美伊衝突引發霍爾木茲海峽封鎖，全球逾兩成油氣供應受阻。這份觀察筆記拆解能源斷鏈與航運成本如何推升通膨，並推演未來三種經濟情境。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "relatedFiles": [
      "20260319_market.html",
      "20260805_ai_infrastructure.html"
    ]
  },
  {
    "file": "20260407_AI_Anime_Character_Design.html",
    "date": "2026-04-07",
    "title": "AI 動漫角色設定：從概念打樣到商業管線的實務邊界",
    "summary": "拆解 AI 動漫角色設定的兩條技術路線，檢視獨立遊戲原型與虛擬主播拆圖的控制精度、算力門檻與商用版權邊界。",
    "category": "life",
    "categoryLabel": "生活與設計",
    "cover": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1800&auto=format&fit=crop",
    "series": "life-design"
  },
  {
    "file": "20260331_TaiwanCars2026.html",
    "date": "2026-03-31",
    "title": "台灣日系車廠戰局：法規重塑下的雙軌定價策略",
    "summary": "面對耗能標準收緊、35% 自製率上路與貨物稅展延，五大日系車廠在 2026 至 2027 年靠油電護盤與進口高階化，守住台灣車市的定價主導權。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1800&auto=format&fit=crop",
    "series": "tech-garage"
  },
  {
    "file": "20260331_Agent.html",
    "date": "2026-03-31",
    "title": "AI 產品團隊協作矩陣：標準化節點契約與規模邊界",
    "summary": "把產品團隊拆成人工智慧（AI）協作節點能壓低溝通雜訊，但團隊照單全收後，交接牆與文件膨脹會跟著浮現。這篇筆記整理各職能的輸入輸出契約、導入衝突，以及依團隊規模裁剪流程的邊界。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1800&auto=format&fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260327_gtc-2026.html",
    "date": "2026-03-27",
    "title": "輝達 GTC 算力新局：機櫃系統協同與電力經濟學",
    "summary": "代理式 AI 推論需求浮現，算力競爭正轉向機櫃能效與電力上限。這篇筆記拆解輝達新世代架構、軟體生態鎖定與供應鏈的物理瓶頸。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260327_Family711Cafe.html",
    "date": "2026-03-27",
    "title": "超商咖啡雙雄賽局：數位寄杯與點數生態的護城河",
    "summary": "台灣超商咖啡市場走入高原期。統一超商與全家靠精品分級、隨機促銷與數位寄杯，把單杯買賣變成高轉換成本的會員生態戰。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1556740714-a8395b3bf30f?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260327_CreditCard_JPTrip.html",
    "date": "2026-03-27",
    "title": "信用卡配置重組：星展哩程清算與富士山自駕試算",
    "summary": "銀行把回饋重心移往點數生態圈與限額登錄，單靠一張卡已經行不通。這篇筆記記錄 2026 年的信用卡淨回饋重組、星展五萬哩清算步驟，以及松山飛羽田的富士山雙人自駕財務試算。",
    "category": "life",
    "categoryLabel": "生活與設計",
    "cover": "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&amp;w=800&amp;auto=format&amp;fit=crop",
    "series": "life-design"
  },
  {
    "file": "20260327_CokePepsi_Game.html",
    "date": "2026-03-27",
    "title": "百年可樂戰爭：品牌認知溢價與雙占博弈的邊界",
    "summary": "可樂雙雄明明在盲測與廣告上互相消耗，卻靠品牌認知撐住溢價。這篇筆記拆解兩家公司如何跳脫定價囚徒困境，把戰場從市佔率轉向資本回報。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260327_Ateam_v2.html",
    "date": "2026-03-27",
    "title": "產品團隊協作矩陣：標準化交付介面與權責架構",
    "summary": "把跨部門協作拆成標準化的輸入與輸出介面，每個團隊角色就像獨立運作的代理節點。這篇手札整理十二個核心職能的交付規格，以及三個月的導入步驟。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1800&auto=format&fit=crop",
    "series": "ai-dev"
  },
  {
    "file": "20260326_human_folly.html",
    "date": "2026-03-26",
    "title": "人類愚行錄：大腦認知偏誤與投資防呆機制",
    "summary": "大腦的演化預設值常在金融市場誘發決策偏誤與生理劫持。這篇筆記拆解背後的心理與神經機制，並整理五階段投資防呆檢查表，用事前制度取代臨場意志力。",
    "category": "life",
    "categoryLabel": "生活與設計",
    "cover": "https://images.unsplash.com/photo-1777498269579-06a4f2606968?q=80&w=1800&auto=format&fit=crop",
    "series": "life-design"
  },
  {
    "file": "20260326_WebUX.html",
    "date": "2026-03-26",
    "title": "網頁設計雙軌重構：機器體驗層與五大風格選型矩陣",
    "summary": "記錄數位介面如何從視覺展示轉向人類意圖與機器可讀的雙軌架構，並整理五大設計風格的選型取捨、效能代價與法規紅線。",
    "category": "life",
    "categoryLabel": "生活與設計",
    "cover": "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260326_2026.html",
    "date": "2026-03-26",
    "title": "全球數位流量重組：從連結經濟邁向解答經濟",
    "summary": "整理 2026 年第一季台灣、日本與美國的非社群網頁流量，看生成式人工智慧（AI）如何把搜尋從「導流轉接站」變成「直接給答案的終點」，以及內容網站的應對方向。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1800&auto=format&fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260320_StarbucksGame.html",
    "date": "2026-03-20",
    "title": "台灣咖啡雙雄賽局：路易莎與星巴克的錯位均衡",
    "summary": "台灣咖啡市場不再拼低價。路易莎與星巴克改用數位寄杯與會員生態圈，走出一條各自獲利的錯位路線。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260319_mobile_pc.html",
    "date": "2026-03-19",
    "title": "輕薄終端三十年演進：從結構減重到低功耗協作",
    "summary": "輕薄筆電與手機走了三十年，設計重心正從結構減重轉向低功耗協作。這篇筆記整理機身材料、散熱瓶頸與晶片能效如何決定終端型態，以及下一波人機互動的邊界。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1537498425277-c283d32ef9db?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "tech-garage"
  },
  {
    "file": "20260319_market.html",
    "date": "2026-03-19",
    "title": "美台資本市場十年轉向：從流動性驅動到算力定價",
    "summary": "從 2020 到 2030 年，美台資本市場正從流動性狂歡轉向算力定價。這篇筆記拆解科技巨頭的重資產賭注與台積電的單極共生，並整理 AI 變現檢驗與資產配置對策。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "business-solo"
  },
  {
    "file": "20260319_automobile.html",
    "date": "2026-03-19",
    "title": "台灣車市的動力轉折：從關稅保護到純電供應鏈重組",
    "summary": "油耗法規與電動化政策逼著台灣車廠改寫產品線，市場正從純油跨入油電與純電並行的過渡期。這份筆記記錄本土品牌的轉型代價、平價油電的價格戰，以及台灣三電供應鏈如何從代工走向底層輸出。",
    "category": "business",
    "categoryLabel": "商業與市場",
    "cover": "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "tech-garage"
  },
  {
    "file": "20260319_ai.html",
    "date": "2026-03-19",
    "title": "代理式智能與混合算力：從單輪對話到系統級執行",
    "summary": "記錄 2023 至 2026 年人工智慧（AI）如何從單輪對話跨入系統級自主代理，並整理混合算力架構、成本變化與企業導入風險。",
    "category": "tech",
    "categoryLabel": "科技與 AI",
    "cover": "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&amp;w=2000&amp;auto=format&amp;fit=crop",
    "series": "ai-dev"
  }
];
