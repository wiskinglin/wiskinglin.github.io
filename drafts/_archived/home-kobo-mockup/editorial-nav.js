/* ==========================================================================
   KLIO Editorial Series Navigation (Draft Prototype)
   保留原本 .ed-closing 左右對稱排版，直接把 .ed-next-issue 升級為可點擊連結，
   並加上極簡上方麵包屑與文末延伸閱讀。
   ========================================================================== */
(function () {
  var scriptEl = document.currentScript;
  var currentPart = parseInt((scriptEl && scriptEl.getAttribute('data-part')) || '1', 10);

  var seriesData = {
    id: 'phone-history',
    title: '十七支手機的二十年演進',
    seriesId: 'tech-garage',
    seriesLabel: '科技玩物與車庫',
    parts: [
      {
        part: 1,
        live: true,
        href: './phone-part1-demo.html',
        shortTitle: '功能機黃金年代（2001–2009）',
        title: '在黑色玻璃之前：彩殼、雙軸與 CCD 的功能機時代（2001–2009）',
        models: 'Nokia 8310 · SHARP WX-T923 · SHARP WX-T930'
      },
      {
        part: 2,
        live: true,
        href: './phone-part2-demo.html',
        shortTitle: '全觸控早期摸索（2008–2014）',
        title: '拿掉實體鍵盤之後：從紅黑 5800 到黑色 Z1，全觸控早期的四次摸索（2008–2014）',
        models: 'Nokia 5800 · Xperia Arc · SHARP SH930W · Xperia Z1'
      },
      {
        part: 3,
        live: true,
        href: './phone-part3-demo.html',
        shortTitle: '直板手機最瘋狂的十年（2014–2023）',
        title: '直板手機最瘋狂的十年：七支手機看懂穩定生態與硬體極限（2014–2023）',
        models: 'iPhone 6 · OPPO R11s Plus · 小米 MIX 2 · ROG Phone 初代目 · iPhone 12 · Reno 4 · realme 11 Pro+'
      },
      {
        part: 4,
        live: true,
        href: './phone-part4-demo.html',
        shortTitle: '摺疊復興與日系回歸（2024–2025）',
        title: '從滿版小摺疊到方正夏普：直板成熟之後的機構、蔡司大眼與日系回歸（2024–2025）',
        models: 'Motorola Razr 50 Ultra · vivo X300 · SHARP AQUOS R10'
      }
    ],
    relatedOld: [
      {
        title: '輕薄終端三十年演進：從行動運算到現代裝置',
        meta: '科技與 AI · 2026-03-19',
        href: '../../reports/20260319_mobile_pc.html'
      },
      {
        title: 'Apple WWDC 26 觀察：裝置端智慧與生態策略',
        meta: '科技與 AI · 2026-06-11',
        href: '../../reports/20260611_apple_wwdc26.html'
      },
      {
        title: '2026 台灣車市觀察：油電與純電的結構轉折',
        meta: '科技與 AI · 2026-03-31',
        href: '../../reports/20260331_TaiwanCars2026.html'
      }
    ]
  };

  function injectStyles() {
    if (document.getElementById('klio-ed-nav-style')) return;
    var style = document.createElement('style');
    style.id = 'klio-ed-nav-style';
    style.textContent = [
      '.ed-series-bar {',
      '  position: sticky;',
      '  top: var(--klio-header-height, 64px);',
      '  z-index: 38;',
      '  background: color-mix(in srgb, var(--ed-bg, #09090c) 88%, transparent);',
      '  backdrop-filter: blur(12px);',
      '  -webkit-backdrop-filter: blur(12px);',
      '  border-bottom: 1px solid var(--ed-rule, rgba(244,241,234,0.12));',
      '}',
      '.ed-series-bar-inner {',
      '  max-width: var(--ed-wrap, 1380px);',
      '  margin: 0 auto;',
      '  padding: 9px var(--ed-pad, 24px);',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  gap: 12px;',
      '  font-size: 0.82rem;',
      '}',
      '.ed-breadcrumb {',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 7px;',
      '  flex-wrap: wrap;',
      '  color: var(--ed-ink-muted, #8b857c);',
      '}',
      '.ed-breadcrumb a {',
      '  color: var(--ed-ink-2, #c2bcb2);',
      '  text-decoration: none;',
      '  transition: color 0.15s ease;',
      '}',
      '.ed-breadcrumb a:hover { color: var(--ed-accent, #d4af37); }',
      '.ed-breadcrumb-sep { opacity: 0.45; }',
      '.ed-breadcrumb-current { color: var(--ed-ink, #f4f1ea); font-weight: 600; }',
      '.ed-quick-links { display: flex; align-items: center; gap: 16px; font-size: 0.8rem; }',
      '.ed-quick-links a { color: var(--ed-ink-2, #c2bcb2); text-decoration: none; transition: color 0.15s ease; }',
      '.ed-quick-links a:hover { color: var(--ed-accent, #d4af37); }',
      /* In-place upgrade for original .ed-next-issue */
      '.ed-next-issue-col { display: flex; flex-direction: column; gap: 16px; }',
      'a.ed-next-issue {',
      '  display: block; text-decoration: none; color: inherit;',
      '  transition: border-color 0.2s ease, transform 0.2s ease;',
      '}',
      'a.ed-next-issue:hover { border-top-color: var(--ed-accent, #d4af37); transform: translateX(4px); }',
      'a.ed-next-issue:hover .next-title { color: var(--ed-accent, #d4af37); }',
      '.ed-next-issue .next-title { transition: color 0.2s ease; }',
      '.ed-prev-inline {',
      '  display: inline-flex; align-items: center; gap: 6px;',
      '  font-size: 0.84rem; color: var(--ed-ink-muted, #8b857c); text-decoration: none;',
      '  transition: color 0.15s ease; width: fit-content;',
      '}',
      '.ed-prev-inline:hover { color: var(--ed-accent, #d4af37); }',
      /* Related Old Notes Strip */
      '.ed-related-strip {',
      '  padding: 20px 22px; margin-bottom: 56px; border-radius: 10px;',
      '  border: 1px solid var(--ed-rule, rgba(244,241,234,0.12));',
      '  background: var(--ed-bg-soft, #111116);',
      '}',
      '.ed-related-strip-head {',
      '  display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px;',
      '}',
      '.ed-related-strip-title { font-family: var(--ed-mono, monospace); font-size: 0.74rem; font-weight: 700; letter-spacing: 0.08em; color: var(--ed-accent, #d4af37); margin: 0; }',
      '.ed-related-strip-links { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }',
      '@media (max-width: 820px) { .ed-related-strip-links { grid-template-columns: 1fr; } }',
      '.ed-related-old-card {',
      '  display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border-radius: 8px;',
      '  border: 1px solid var(--ed-rule, rgba(244,241,234,0.12)); text-decoration: none; color: var(--ed-ink, #f4f1ea);',
      '  transition: border-color 0.15s ease;',
      '}',
      '.ed-related-old-card:hover { border-color: var(--ed-accent, #d4af37); }',
      '.ed-related-old-meta { font-family: var(--ed-mono, monospace); font-size: 0.7rem; color: var(--ed-ink-muted, #8b857c); }',
      '.ed-related-old-title { font-size: 0.86rem; font-weight: 600; line-height: 1.4; }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function mountNav() {
    injectStyles();

    var parts = seriesData.parts;
    var cur = parts.find(function (p) { return p.part === currentPart; }) || parts[0];
    var prev = parts.find(function (p) { return p.part === currentPart - 1; });
    var next = parts.find(function (p) { return p.part === currentPart + 1; });

    // 1. Clean Top Breadcrumb + Quiet Prev/Next Text Links (No pill button clutter)
    var mainEl = document.querySelector('main.ed-main');
    if (mainEl && !document.querySelector('.ed-series-bar')) {
      var quickHtml = '';
      if (prev && prev.live) {
        quickHtml += '<a href="' + prev.href + '">← 上一篇</a>';
      }
      if (next && next.live) {
        quickHtml += '<a href="' + next.href + '">下一篇 →</a>';
      }

      var bar = document.createElement('nav');
      bar.className = 'ed-series-bar';
      bar.setAttribute('aria-label', '文章路徑導覽');
      bar.innerHTML =
        '<div class="ed-series-bar-inner">' +
          '<div class="ed-breadcrumb">' +
            '<a href="./index-mockup.html">← 回首頁</a>' +
            '<span class="ed-breadcrumb-sep">/</span>' +
            '<a href="./index-mockup.html?series=' + seriesData.seriesId + '">' + seriesData.seriesLabel + '</a>' +
            '<span class="ed-breadcrumb-sep">/</span>' +
            '<span class="ed-breadcrumb-current">' + seriesData.title + '（第 ' + cur.part + '/' + parts.length + ' 篇）</span>' +
          '</div>' +
          (quickHtml ? '<div class="ed-quick-links">' + quickHtml + '</div>' : '') +
        '</div>';
      mainEl.parentNode.insertBefore(bar, mainEl);
    }

    // 2. Preserve original .ed-closing symmetrical layout; upgrade .ed-next-issue in place
    var closingFooter = document.querySelector('main.ed-main > footer.ed-wrap');
    if (closingFooter) {
      var nextBox = closingFooter.querySelector('.ed-next-issue');
      if (nextBox && !nextBox.dataset.upgraded) {
        var colWrap = document.createElement('div');
        colWrap.className = 'ed-next-issue-col';

        var nextEl;
        if (next && next.live) {
          nextEl = document.createElement('a');
          nextEl.className = 'ed-next-issue';
          nextEl.href = next.href;
          nextEl.dataset.upgraded = '1';
          nextEl.innerHTML =
            '<p class="next-label">下一篇・第 ' + next.part + ' 篇／共 ' + parts.length + ' 篇 →</p>' +
            '<p class="next-title">' + next.title + '</p>' +
            '<p class="next-sub">' + next.models + '</p>';
        } else if (next) {
          nextEl = document.createElement('div');
          nextEl.className = 'ed-next-issue';
          nextEl.dataset.upgraded = '1';
          nextEl.innerHTML =
            '<p class="next-label">下一篇・第 ' + next.part + ' 篇／共 ' + parts.length + ' 篇（' + (next.statusText || '進行中') + '）</p>' +
            '<p class="next-title">' + next.title + '</p>' +
            '<p class="next-sub">' + next.models + '</p>';
        }

        if (nextEl) colWrap.appendChild(nextEl);

        if (prev && prev.live) {
          var prevLink = document.createElement('a');
          prevLink.className = 'ed-prev-inline';
          prevLink.href = prev.href;
          prevLink.textContent = '← 回上一篇：' + prev.shortTitle;
          colWrap.appendChild(prevLink);
        }

        nextBox.parentNode.replaceChild(colWrap, nextBox);
      } else if (!nextBox && prev && prev.live) {
        var teaserCard = closingFooter.querySelector('.p4-teaser-card');
        if (teaserCard && !teaserCard.dataset.upgraded) {
          teaserCard.dataset.upgraded = '1';
          var teaserCol = document.createElement('div');
          teaserCol.className = 'ed-next-issue-col';
          teaserCard.parentNode.replaceChild(teaserCol, teaserCard);
          teaserCol.appendChild(teaserCard);

          var prevOnlyLink = document.createElement('a');
          prevOnlyLink.className = 'ed-prev-inline';
          prevOnlyLink.href = prev.href;
          prevOnlyLink.textContent = '← 回上一篇：' + prev.shortTitle;
          teaserCol.appendChild(prevOnlyLink);
        }
      }

      // 3. Clean Related Old Notes Strip underneath
      if (!closingFooter.querySelector('.ed-related-strip')) {
        var relatedHtml = seriesData.relatedOld.map(function (item) {
          return (
            '<a class="ed-related-old-card" href="' + item.href + '">' +
              '<span class="ed-related-old-meta">' + item.meta + '</span>' +
              '<span class="ed-related-old-title">' + item.title + '</span>' +
            '</a>'
          );
        }).join('');

        var strip = document.createElement('div');
        strip.className = 'ed-related-strip';
        strip.innerHTML =
          '<div class="ed-related-strip-head">' +
            '<h3 class="ed-related-strip-title">延伸閱讀 · FURTHER READING</h3>' +
            '<a href="./index-mockup.html?series=' + seriesData.seriesId + '" style="font-size:0.8rem;color:var(--ed-ink-muted);text-decoration:none;">看更多「' + seriesData.seriesLabel + '」→</a>' +
          '</div>' +
          '<div class="ed-related-strip-links">' + relatedHtml + '</div>';

        closingFooter.appendChild(strip);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountNav);
  } else {
    mountNav();
  }
})();
