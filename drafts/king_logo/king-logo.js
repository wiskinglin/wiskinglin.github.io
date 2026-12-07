/* KING 點陣 Logo 按鈕（提案 31：粗黑字＋金箔閃爍＋金 K）
 * 用法：
 *   <a class="king-logo" href="./index.html" aria-label="KING 回首頁"></a>
 *   <script src="king-logo.js"></script>   // 自動掛載所有 .king-logo
 * 尺寸由 CSS 決定（預設 128×40）。主題讀 <html data-theme="dark|light">，切換即時換色。
 */
(function () {
  'use strict';

  var FONT = 'Archivo Black';
  var PALETTE = {
    dark:  { fg: '#f4f1ea', gold: '#d4af37' },
    light: { fg: '#14110c', gold: '#b8891b' }
  };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function theme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function injectFont() {
    if (document.querySelector('link[data-king-font]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.setAttribute('data-king-font', '');
    l.href = 'https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap';
    document.head.appendChild(l);
  }

  function injectStyle() {
    if (document.getElementById('king-logo-style')) return;
    var s = document.createElement('style');
    s.id = 'king-logo-style';
    s.textContent =
      '.king-logo{display:inline-block;width:128px;height:40px;line-height:0;border-radius:8px;' +
      'transition:transform .12s ease;-webkit-tap-highlight-color:transparent;touch-action:manipulation;cursor:pointer}' +
      '.king-logo canvas{width:100%;height:100%;display:block}' +
      '.king-logo:active{transform:scale(.94)}' +
      '.king-logo:focus-visible{outline:2px solid #d4af37;outline-offset:3px}' +
      '@media (prefers-reduced-motion:reduce){.king-logo{transition:none}}';
    document.head.appendChild(s);
  }

  function mount(a) {
    if (a.__king) return;
    a.__king = true;
    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    a.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var W = 0, H = 0, dots = [], minX = 0, step = 2, visible = true, px = -999, py = -999, hasPtr = false;

    function build() {
      var r = a.getBoundingClientRect();
      W = Math.floor(r.width); H = Math.floor(r.height);
      if (!W || !H) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      step = H <= 48 ? 2 : 3;

      var off = document.createElement('canvas');
      off.width = W; off.height = H;
      var o = off.getContext('2d');
      var cap = H * 0.68;
      var font = function (c) { return '400 ' + (c / 0.72) + 'px "' + FONT + '", "Arial Black", "Helvetica Neue", sans-serif'; };
      o.font = font(cap);
      var tw = o.measureText('KING').width;
      if (tw > W * 0.84) { cap *= (W * 0.84) / tw; o.font = font(cap); tw = o.measureText('KING').width; }
      var capH = o.measureText('K').actualBoundingBoxAscent || cap;
      var left = Math.round(W * 0.06), bl = H / 2 + capH / 2;
      var x = left, widths = [];
      'KING'.split('').forEach(function (ch, i) {
        o.fillStyle = 'rgb(' + ((i + 1) * 60) + ',0,0)';
        o.strokeStyle = o.fillStyle; o.lineJoin = 'round'; o.lineWidth = Math.max(1.2, capH * 0.07);
        o.fillText(ch, x, bl); o.strokeText(ch, x, bl);
        x += o.measureText(ch).width;
      });
      var data = o.getImageData(0, 0, W, H).data;
      dots = []; minX = 1e9;
      for (var y = 0; y < H; y += step) {
        for (var xx = 0; xx < W; xx += step) {
          var p = (y * W + xx) * 4;
          if (data[p + 3] > 110) {
            dots.push({ ox: xx, oy: y, x: xx, y: y, vx: 0, vy: 0, k: Math.round(data[p] / 60) === 1, h: Math.random() * 6.28 });
          }
        }
      }
      draw(performance.now() / 1000);
    }

    function draw(t) {
      if (!W) return;
      var pal = PALETTE[theme()];
      ctx.clearRect(0, 0, W, H);
      var cx = px, cy = py;
      if (!hasPtr) {
        var u = (t % 6) / 1.6;
        if (!reduced && u <= 1) { cx = -W * 0.15 + W * 1.3 * u; cy = H * (0.5 + 0.18 * Math.sin(u * 6)); } else { cx = cy = -999; }
      }
      var R = H * 0.9, sc = H / 100, s = step * 0.95;
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        var dx = d.x - cx, dy = d.y - cy, dist = Math.hypot(dx, dy);
        if (dist < R && dist > 0.1) {
          var f = (1 - dist / R) * 7 * sc;
          d.vx += dx / dist * f; d.vy += dy / dist * f;
        }
        d.vx += (d.ox - d.x) * 0.09; d.vy += (d.oy - d.y) * 0.09;
        d.vx *= 0.8; d.vy *= 0.8; d.x += d.vx; d.y += d.vy;
        ctx.globalAlpha = reduced ? 1 : 0.88 + 0.12 * Math.sin(t * 3 + d.h * 5);
        ctx.fillStyle = d.k ? pal.gold : pal.fg;
        ctx.fillRect(d.x - s / 2, d.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    }

    // 按壓反饋：點陣往中心內縮，再彈回
    function press() {
      for (var i = 0; i < dots.length; i++) {
        dots[i].vx += (W * 0.35 - dots[i].x) * 0.12;
        dots[i].vy += (H / 2 - dots[i].y) * 0.12;
      }
      if (reduced) draw(0);
    }

    function setPtr(e) {
      var r = canvas.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top; hasPtr = true;
    }
    a.addEventListener('pointermove', setPtr);
    a.addEventListener('pointerdown', function (e) { setPtr(e); press(); });
    a.addEventListener('pointerleave', function () { hasPtr = false; px = py = -999; });
    a.addEventListener('keydown', function (e) { if (e.key === 'Enter') press(); });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(a);
    }
    window.addEventListener('resize', build);
    if (window.MutationObserver) {
      new MutationObserver(function () { if (reduced) draw(0); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }

    function loop(ms) {
      if (visible && !document.hidden) draw(ms / 1000);
      requestAnimationFrame(loop);
    }
    var ready = (document.fonts && document.fonts.load) ? document.fonts.load('400 40px "' + FONT + '"').catch(function () {}) : Promise.resolve();
    ready.then(function () {
      build();
      if (!reduced) requestAnimationFrame(loop);
    });
  }

  function init() {
    injectFont(); injectStyle();
    Array.prototype.forEach.call(document.querySelectorAll('.king-logo'), mount);
  }
  window.KingLogo = { mount: mount, init: init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
