// Before/after slider
document.querySelectorAll('.compare input').forEach(i =>
  i.addEventListener('input', () => i.parentElement.style.setProperty('--x', i.value + '%')));

// Dirty window: one squeegee pass on load, then the visitor cleans the rest
(() => {
  const c = document.querySelector('.glass canvas');
  if (!c) return;
  const x = c.getContext('2d'), btn = document.querySelector('.window button');
  const hint = document.querySelector('#hint');
  const W = c.width = 880, H = c.height = 720;
  let clean = false, last = null, moves = 0;

  function dirty() {
    x.globalCompositeOperation = 'source-over';
    x.clearRect(0, 0, W, H);
    x.fillStyle = 'rgba(196,199,184,.7)';
    x.fillRect(0, 0, W, H);
    for (let i = 0; i < 700; i++) { // dried sprinkler spots
      const r = Math.random() * 7 + 1.5;
      x.beginPath();
      x.arc(Math.random() * W, Math.random() * H, r, 0, 7);
      x.strokeStyle = 'rgba(255,255,255,.55)';
      x.fillStyle = 'rgba(235,236,226,.3)';
      x.lineWidth = 1.4; x.fill(); x.stroke();
    }
  }
  function wipe(a, b, w) {
    x.globalCompositeOperation = 'destination-out';
    x.lineWidth = w; x.lineCap = 'round'; x.strokeStyle = '#000';
    x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
  }
  function finish() {
    if (clean) return;
    clean = true;
    x.clearRect(0, 0, W, H);
    c.style.pointerEvents = 'none';
    hint.textContent = 'That is what spot-free looks like.';
    btn.hidden = true;
  }
  function check() {
    const d = x.getImageData(0, 0, W, H).data;
    let left = 0, n = 0;
    for (let i = 3; i < d.length; i += 160) { n++; if (d[i] > 20) left++; }
    if (left / n < .12) finish();
  }
  const at = e => { const r = c.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; };

  c.addEventListener('pointerdown', e => { last = at(e); c.setPointerCapture(e.pointerId); wipe(last, last, 130); });
  c.addEventListener('pointermove', e => {
    if (!last || clean) return;
    const p = at(e); wipe(last, p, 130); last = p;
    if (++moves % 12 === 0) check();
  });
  const end = () => { if (last && !clean) check(); last = null; };
  c.addEventListener('pointerup', end);
  c.addEventListener('pointercancel', end);
  btn.addEventListener('click', finish);

  dirty();
  btn.hidden = false;
  hint.textContent = 'Drag across the glass, or';
  // First pass: sweep the top sash, left to right
  const from = { x: -90, y: 175 }, to = { x: W * .69, y: 175 };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return wipe(from, to, 380);
  let t0, prev = from;
  requestAnimationFrame(function step(t) {
    if (clean) return;
    t0 = t0 || t;
    const k = Math.min(1, Math.max(0, (t - t0 - 500) / 1300)), e = 1 - Math.pow(1 - k, 3);
    const p = { x: from.x + (to.x - from.x) * e, y: 175 };
    if (k > 0) wipe(prev, p, 380);
    prev = p;
    if (k < 1) requestAnimationFrame(step);
  });
})();
