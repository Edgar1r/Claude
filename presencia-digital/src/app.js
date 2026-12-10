// pdInit(root, pre): root = element holding one language's page,
// pre = id prefix for that language ('' on the normal pages).
window.pdInit = function (root, pre) {
  'use strict';
  var byId = function (i) { return document.getElementById(pre + i); };
  var dataEl = byId('pd-data');
  if (!dataEl) return;
  var D = JSON.parse(dataEl.textContent);
  var P = D.pricing, T = D.text;
  var money = function (n) { return '$' + n.toLocaleString('en-US'); };
  var waLink = function (msg) { return 'https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent(msg); };

  // ── Quote builder ────────────────────────────────────────────
  var q = byId('quote-form');
  if (q) {
    var out = {
      lines: byId('q-lines'),
      once: byId('q-once'),
      monthly: byId('q-monthly'),
      careNote: byId('q-care-note'),
      reviewsNote: byId('q-reviews-note'),
      send: byId('q-send'),
      careYes: q.querySelector('input[name="care"][value="yes"]'),
      careNo: q.querySelector('input[name="care"][value="no"]'),
      careYesAmt: byId('q-care-amt'),
      reviews: q.querySelector('input[name="reviews"]'),
      crm: q.querySelector('input[name="crm"]'),
    };

    // Returns { setup, care: number|null (null = care not offered), careIncluded, reviewsIncluded }
    function describe(base) {
      var pk = P.packages[base];
      if (pk) return { setup: pk.setup, care: P.memberships[pk.membership], reviewsIncluded: base !== 'arranque' };
      var a = P.alacarte;
      if (base === 'googleOnly') return { setup: a.googleOnly, care: a.googleOnlyCare };
      if (base === 'webCare') return { setup: a.webWithCare, care: a.webCareMonthly, careIncluded: true };
      if (base === 'webOnce') return { setup: a.webOneTime, care: null };
      return { setup: 0, care: null };
    }

    function render() {
      var base = q.querySelector('input[name="base"]:checked').value;
      var d = describe(base);
      var lines = [];
      var once = d.setup, monthly = 0;
      if (base === 'arranque' && P.bundleDiscount) {
        lines.push([T.bundleLine, money(d.setup + P.bundleDiscount)]);
        lines.push([T.discountLine, '-' + money(P.bundleDiscount)]);
      } else {
        lines.push([T.bases[base], money(d.setup)]);
      }

      // Care / membership
      var careLocked = d.care === null || d.careIncluded;
      out.careYes.disabled = out.careNo.disabled = careLocked;
      if (d.careIncluded) { out.careYes.checked = true; }
      if (d.care === null) { out.careNo.checked = true; }
      out.careYesAmt.textContent = d.care === null ? '' : '+' + money(d.care) + T.perMonth;
      out.careNote.textContent = d.careIncluded ? T.careIncluded : d.care === null ? T.careNone : out.careNo.checked ? T.careNoNote : '';
      if (d.care !== null && out.careYes.checked) {
        monthly += d.care;
        lines.push([T.careLine, money(d.care) + T.perMonth]);
      }

      // Reviews add-on
      out.reviews.disabled = !!d.reviewsIncluded;
      if (d.reviewsIncluded) out.reviews.checked = false;
      out.reviewsNote.textContent = d.reviewsIncluded ? T.reviewsIncluded : '';
      if (out.reviews.checked) {
        monthly += P.alacarte.reviewsMonthly;
        lines.push([T.reviewsLine, money(P.alacarte.reviewsMonthly) + T.perMonth]);
      }

      // CRM add-on
      if (out.crm.checked) {
        once += P.alacarte.crmSetup;
        lines.push([T.crmLine, money(P.alacarte.crmSetup)]);
      }

      out.lines.innerHTML = '';
      lines.forEach(function (l) {
        var row = document.createElement('div');
        row.className = 'q-line';
        var a = document.createElement('span'); a.textContent = l[0];
        var b = document.createElement('span'); b.textContent = l[1];
        row.appendChild(a); row.appendChild(b);
        out.lines.appendChild(row);
      });
      out.once.textContent = money(once);
      out.monthly.textContent = monthly ? money(monthly) + T.perMonth : T.none;

      var msg = T.waIntro + '\n' + lines.map(function (l) { return '• ' + l[0] + ': ' + l[1]; }).join('\n') +
        '\n\n' + T.waOnce + ': ' + money(once) + '\n' + T.waMonthly + ': ' + (monthly ? money(monthly) + T.perMonth : '$0');
      out.send.href = waLink(msg);
    }

    q.addEventListener('change', render);
    // Package-card buttons preselect the package in the builder.
    root.querySelectorAll('[data-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var input = q.querySelector('input[name="base"][value="' + btn.getAttribute('data-pick') + '"]');
        if (input) { input.checked = true; render(); }
      });
    });
    render();
  }

  // ── Live search demo ─────────────────────────────────────
  var demo = root.querySelector('.demo');
  if (demo) {
    var slides = demo.querySelectorAll('.demo-slide');
    var tabs = demo.querySelectorAll('.demo-tab');
    var pauseBtn = demo.querySelector('.demo-pause');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cur = 0, timers = [], playing = !reduce, visible = false;
    var clear = function () { timers.forEach(clearTimeout); timers = []; };
    function show(i) {
      clear();
      cur = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('active', k === cur); s.classList.remove('show'); });
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === cur)); });
      var sl = slides[cur], q = sl.getAttribute('data-q'), out = sl.querySelector('.q-text');
      if (reduce) { out.textContent = q; sl.classList.add('show'); return; }
      out.textContent = '';
      var n = 0;
      (function type() {
        out.textContent = q.slice(0, n++);
        if (n <= q.length) timers.push(setTimeout(type, 55 + Math.random() * 45));
        else timers.push(setTimeout(function () {
          sl.classList.add('show');
          if (playing && visible) timers.push(setTimeout(function () { show(cur + 1); }, 4200));
        }, 450));
      })();
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { show(+t.getAttribute('data-i')); }); });
    pauseBtn.addEventListener('click', function () {
      playing = !playing;
      pauseBtn.textContent = pauseBtn.getAttribute(playing ? 'data-pause' : 'data-play');
      if (playing) show(cur + 1);
    });
    if (reduce) pauseBtn.hidden = true;
    // Only animate while the demo is on screen.
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        var was = visible; visible = es[0].isIntersecting;
        if (visible && !was) show(cur);
      }, { threshold: 0.3 }).observe(demo);
    } else { visible = true; show(0); }
  }

  // ── Contact form ─────────────────────────────────────────────
  // Posts to Netlify Forms. If that fails (e.g. not hosted on Netlify yet),
  // it opens WhatsApp with the same info so no lead is ever lost.
  var f = byId('contact-form');
  if (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(f);
      if (fd.get('bot-field')) return;
      var btn = f.querySelector('button[type="submit"]');
      btn.disabled = true;
      var summary = T.formWaIntro + '\n' + ['name', 'phone', 'business', 'city', 'interest', 'referredBy', 'message']
        .filter(function (k) { return fd.get(k); })
        .map(function (k) { return '• ' + T.fieldLabels[k] + ': ' + fd.get(k); }).join('\n');
      var fallback = function () { window.location.href = waLink(summary); btn.disabled = false; };
      if (!/^https?:$/.test(location.protocol)) return fallback();
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(fd).toString() })
        .then(function (r) { if (!r.ok) throw new Error(r.status); window.location.href = f.getAttribute('action'); })
        .catch(fallback);
    });
  }
};
if (!window.PD_MANUAL) window.pdInit(document, '');
