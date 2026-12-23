// Temporary Christmas theme. Does nothing unless FLAGS.christmas is true.
(function () {
  if (!(window.FLAGS && window.FLAGS.christmas)) return;
  var root = document.documentElement;
  root.classList.add('xmas');

  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'css/christmas.css';
  link.onload = function () { window.__readCols && window.__readCols(); };
  document.head.appendChild(link);

  // countdown badge in the hero kicker
  var k = document.querySelector('.kicker');
  if (k) {
    var now = new Date(), d = now.getDate(), label;
    if (now.getMonth() === 11 && d < 25) { var n = 25 - d; label = n + (n === 1 ? ' day' : ' days') + ' to Christmas'; }
    else if (now.getMonth() === 11 && d === 25) label = 'Merry Christmas!';
    else label = 'Happy New Year!';
    k.insertAdjacentHTML('afterbegin', '<span class="xmas-greet">🎄 ' + label + '</span>');
  }

  // Santa climbing up and down a rope under the nav
  var santa = document.createElement('div');
  santa.className = 'xmas-santa';
  santa.setAttribute('aria-hidden', 'true');
  santa.innerHTML = '<i class="rope"></i><div class="climber"><svg viewBox="0 0 80 120" xmlns="http://www.w3.org/2000/svg">' +
    '<defs>' +
    '<linearGradient id="xr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0434f"/><stop offset=".55" stop-color="#d21f2e"/><stop offset="1" stop-color="#9c1020"/></linearGradient>' +
    '<linearGradient id="xf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dcd6c8"/></linearGradient>' +
    '<radialGradient id="xs" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffd9b8"/><stop offset="1" stop-color="#e9a47e"/></radialGradient>' +
    '<linearGradient id="xb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a362c"/><stop offset="1" stop-color="#17100c"/></linearGradient>' +
    '</defs>' +
    '<g class="pack"><rect x="55" y="52" width="15" height="26" rx="6" fill="#7c0f1d" stroke="#000" stroke-opacity=".25"/><rect x="58" y="60" width="9" height="9" rx="2" fill="#f5c542"/><text x="62.5" y="67.6" text-anchor="middle" font-size="8" font-weight="700" font-family="Bricolage Grotesque,sans-serif" fill="#7c0f1d">S</text></g>' +
    '<path d="M46 50L56 60" stroke="#5e0a15" stroke-width="3" stroke-linecap="round"/>' +
    '<g class="lg r"><path d="M50 80L42 92L46 106" stroke="#97101f" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M38 103L52 103L53 113Q40 116 32 112Q32 106 38 103Z" fill="url(#xb)"/><rect x="38" y="98" width="12" height="6" rx="3" fill="url(#xf)"/></g>' +
    '<g class="arm r"><path d="M50 54Q44 44 31 34" stroke="#97101f" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M36 38L33 36" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="29.5" cy="33" r="4.6" fill="#2b211d"/></g>' +
    '<g class="lg l"><path d="M46 80L34 90L38 104" stroke="#d21f2e" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M30 101L44 101L45 111Q32 114 24 110Q24 104 30 101Z" fill="url(#xb)"/><rect x="30" y="96" width="12" height="6" rx="3" fill="url(#xf)"/><path d="M24 110Q32 113 45 111" stroke="#000" stroke-opacity=".35" stroke-width="1.6" fill="none"/></g>' +
    '<path d="M36 50Q33 70 37 85L59 85Q62 66 55 50Q45 42 36 50Z" fill="url(#xr)" stroke="#000" stroke-opacity=".18"/>' +
    '<path d="M36.5 50Q33.5 70 37.5 85" stroke="url(#xf)" stroke-width="4.2" fill="none" stroke-linecap="round"/>' +
    '<rect x="35" y="82" width="25" height="6" rx="3" fill="url(#xf)"/>' +
    '<path d="M35.5 70L58 70" stroke="#201815" stroke-width="5"/><rect x="38" y="66.5" width="7" height="7" rx="1.5" fill="#f5c542" stroke="#b8860b" stroke-width="1"/><rect x="40" y="68.5" width="3" height="3" fill="#201815"/>' +
    '<g class="arm l"><path d="M44 56Q36 44 28 30" stroke="url(#xr)" stroke-width="8.5" fill="none" stroke-linecap="round"/><path d="M31 34L29 31" stroke="#fff" stroke-width="9.5" stroke-linecap="round"/><circle cx="26.5" cy="27.5" r="4.9" fill="#2b211d"/><path d="M24 26Q26 24.5 28.5 26" stroke="#5a4a43" stroke-width="1" fill="none"/></g>' +
    '<circle cx="39" cy="34" r="11" fill="url(#xs)"/><ellipse cx="45" cy="35" rx="2.2" ry="3.2" fill="#e49a74"/>' +
    '<circle cx="27.5" cy="35.5" r="3.3" fill="#f08f8f" stroke="#c96a6a" stroke-width=".6"/>' +
    '<path d="M29 36Q27 56 40 61Q54 58 50 35Q43 44 34 41Q30 40 29 36Z" fill="url(#xf)" stroke="#000" stroke-opacity=".15"/>' +
    '<path d="M34 50Q38 54 43 50M36 56Q40 58 45 54" stroke="#cfc8b8" stroke-width="1" fill="none" stroke-linecap="round"/>' +
    '<path d="M26.5 40Q28 33 36 37Q40 40 33 43Q27 44 26.5 40Z" fill="url(#xf)" stroke="#000" stroke-opacity=".15"/>' +
    '<path d="M31 31.5Q33.5 29.5 36 31.5" stroke="#2b211d" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M30.5 27.5Q34 25.5 38 27" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '<circle cx="35.5" cy="36" r="3" fill="#f08f8f" opacity=".45"/>' +
    '<path d="M28 27C28 11 39 3 51 6C61 9 67 18 66 31C61 23 55 21 49 27Z" fill="url(#xr)" stroke="#000" stroke-opacity=".18"/>' +
    '<g transform="rotate(-8 39 27)"><rect x="25" y="23" width="29" height="8" rx="4" fill="url(#xf)" stroke="#000" stroke-opacity=".15"/></g><circle cx="66" cy="32" r="5.2" fill="url(#xf)" stroke="#000" stroke-opacity=".15"/>' +
    '</svg></div><div class="tag"><i></i><span>git push<br>--tags 🎁</span></div>';
  document.body.appendChild(santa);

  // snow (skipped for reduced motion). Flakes that land on the headline words pile up on them.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c = document.createElement('canvas');
  c.className = 'xmas-snow';
  c.setAttribute('aria-hidden', 'true');
  document.body.appendChild(c);
  var x = c.getContext('2d'), w, h, dpr, flakes = [], piles = [], STEP = 2;
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    c.width = w * dpr; c.height = h * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    piles = [];
  }
  size(); addEventListener('resize', size);
  var count = innerWidth < 700 ? 40 : 90;
  for (var j = 0; j < count; j++) flakes.push({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.2, s: .25 + Math.random() * .6, p: Math.random() * 6.28 });

  // the headline words are the "ledges" (viewport coordinates, re-read every frame so scrolling works)
  // Ledges: headline words (real letter outlines) and card boxes (flat tops).
  var items = null, mctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  function buildItems() {
    var out = [];
    document.querySelectorAll('h1, h2').forEach(function (hd) {
      var tw = document.createTreeWalker(hd, NodeFilter.SHOW_TEXT), nd, re = /\S+/g, m;
      while ((nd = tw.nextNode())) {
        var cs = getComputedStyle(nd.parentNode);
        re.lastIndex = 0;
        while ((m = re.exec(nd.data))) {
          var rg = document.createRange(); rg.setStart(nd, m.index); rg.setEnd(nd, m.index + m[0].length);
          var r = rg.getBoundingClientRect();
          var cw = Math.ceil(r.width) + 8, fs = parseFloat(cs.fontSize);
          if (!(r.width > 2)) continue;
          var cv = mctx.canvas; cv.width = cw; cv.height = Math.ceil(fs * 1.6);
          mctx.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
          if ('letterSpacing' in mctx) mctx.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
          var asc = mctx.measureText(m[0]).fontBoundingBoxAscent || fs * .9;
          mctx.textBaseline = 'alphabetic'; mctx.fillStyle = '#000';
          mctx.fillText(m[0], 0, asc);
          var img = mctx.getImageData(0, 0, cv.width, cv.height).data;
          var n = Math.ceil(r.width / STEP), top = new Float32Array(n);
          for (var col = 0; col < n; col++) {
            var best = -1;
            for (var xx = col * STEP; xx < Math.min(cw, col * STEP + STEP) && best < 0; xx++)
              for (var yy = 0; yy < cv.height; yy++) if (img[(yy * cw + xx) * 4 + 3] > 110) { best = yy; break; }
            top[col] = best; // px below the range top, -1 = no glyph in this column
          }
          out.push({ rg: rg, rv: nd.parentNode.closest('.reveal'), top: top, max: fs * (hd.tagName === 'H1' ? .06 : .07), p: new Float32Array(n), n: n });
        }
      }
    });
    document.querySelectorAll('.row, .sheet, .tw').forEach(function (el) {
      var r = el.getBoundingClientRect(), n = Math.ceil(r.width / STEP);
      if (n > 1) out.push({ el: el, rv: el.closest('.reveal'), top: new Float32Array(n), max: 7, p: new Float32Array(n), n: n });
    });
    return out;
  }
  function ledges() {
    if (!items) items = buildItems();
    var out = [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (it.rv && !it.rv.classList.contains('in')) continue;
      var r = (it.rg || it.el).getBoundingClientRect();
      if (r.bottom < 0 || r.top > h || r.width < 4 || Math.ceil(r.width / STEP) !== it.n) continue;
      out.push({ l: r.left, r: r.right, y: r.top, top: it.top, p: it.p, max: it.max, n: it.n });
    }
    return out;
  }
  function reset() { items = null; }
  addEventListener('resize', reset);
  addEventListener('load', reset);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reset);

  function frame(t) {
    x.clearRect(0, 0, w, h);
    var L = ledges();
    x.shadowColor = 'rgba(0,0,0,.25)'; x.shadowBlur = 2;
    x.fillStyle = 'rgba(255,255,255,.88)';
    flakes.forEach(function (f) {
      var py = f.y; f.y += f.s * 1.8;
      var px = f.x + Math.sin(t / 1500 + f.p) * 6;
      for (var i = 0; i < L.length; i++) {
        var e = L[i];
        if (px < e.l || px > e.r) continue;
        var col = Math.min(e.n - 1, Math.max(0, ((px - e.l) / STEP) | 0));
        if (e.top[col] < 0) continue; // gap between letters: falls through
        var surf = e.y + e.top[col] - e.p[col];
        if (surf < 76) continue;
        if (py + f.r < surf && f.y + f.r >= surf) {
          if (e.p[col] < e.max) {
            for (var d = -3; d <= 3; d++) { var cc = col + d; if (cc >= 0 && cc < e.n && e.top[cc] >= 0) e.p[cc] = Math.min(e.max, e.p[cc] + (d ? .12 : .3) * f.r / (1 + Math.abs(d))); }
          }
          f.y = h + 10; break;
        }
      }
      if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
      x.beginPath(); x.arc(px, f.y, f.r, 0, 6.283); x.fill();
    });
    // draw piles hugging the letter tops
    x.fillStyle = '#fff'; x.shadowBlur = 3; x.strokeStyle = 'rgba(40,40,40,.22)'; x.lineWidth = 1;
    x.save(); x.beginPath(); x.rect(0, 72, w, h); x.clip();
    L.forEach(function (e) {
      var i = 0;
      while (i < e.n) {
        if (e.p[i] < .4 || e.top[i] < 0) { i++; continue; }
        var j = i; while (j < e.n && e.p[j] >= .4 && e.top[j] >= 0) j++;
        x.beginPath();
        x.moveTo(e.l + i * STEP, e.y + e.top[i] + 1);
        for (var k = i; k < j; k++) { var edge = Math.min(1, Math.min(k - i + 1, j - k) / 3); x.lineTo(e.l + k * STEP, e.y + e.top[k] - e.p[k] * edge); }
        for (var k2 = j - 1; k2 >= i; k2--) x.lineTo(e.l + k2 * STEP, e.y + e.top[k2] + 1);
        x.closePath(); x.fill(); x.stroke();
        i = j;
      }
    });
    x.restore();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
