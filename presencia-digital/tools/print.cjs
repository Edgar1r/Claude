// Dev tool (needs Playwright, not used by Netlify):
//   node build.mjs && node tools/print.cjs
// Writes print/acuerdo-es.pdf, print/agreement-en.pdf and src/og.png.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const out = path.join(root, 'print');
fs.mkdirSync(out, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  for (const [file, pdf] of [['acuerdo/index.html', 'acuerdo-es.pdf'], ['en/agreement/index.html', 'agreement-en.pdf']]) {
    await page.goto('file://' + path.join(dist, file), { waitUntil: 'networkidle' });
    await page.pdf({ path: path.join(out, pdf), format: 'Letter', printBackground: true });
    console.log('PDF →', path.join(out, pdf));
  }

  // Share image shown when the link is sent on WhatsApp, Facebook, text.
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(`<!DOCTYPE html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;700&display=swap" rel="stylesheet">
<style>
body{margin:0;width:1200px;height:630px;font-family:Inter,sans-serif;background:#0B2545;color:#fff;display:flex;overflow:hidden}
.l{flex:1;padding:72px 64px;display:flex;flex-direction:column;justify-content:center;gap:24px}
.b{font-weight:700;font-size:30px;display:flex;align-items:center;gap:14px}.b svg{width:56px;height:56px}.b span{color:#60A5FA}
h1{margin:0;font-size:68px;line-height:1.02;letter-spacing:-0.03em}
p{margin:0;font-size:28px;color:#BFDBFE;line-height:1.35}
.r{width:420px;display:flex;align-items:center;justify-content:center;background:#13315C}
.card{width:320px;background:#fff;color:#1D1D1F;border-radius:24px;padding:28px;box-shadow:0 20px 50px rgba(0,0,0,.35)}
.n{font-weight:700;font-size:24px}.v{display:inline-block;background:#15803D;color:#fff;font-size:14px;font-weight:700;border-radius:99px;padding:3px 10px;margin-top:8px}
.s{color:#B45309;font-size:22px;margin-top:12px}.s b{color:#1D1D1F}
.btn{margin-top:18px;background:#0071E3;color:#fff;font-weight:700;text-align:center;border-radius:99px;padding:12px;font-size:18px}
</style></head><body>
<div class="l"><div class="b"><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><radialGradient id='pdbg' cx='50%' cy='38%' r='70%'><stop offset='0' stop-color='#1B4C8C'/><stop offset='1' stop-color='#0B2545'/></radialGradient><linearGradient id='pdpin' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#3B9BFF'/><stop offset='1' stop-color='#0060DF'/></linearGradient></defs><rect width='100' height='100' rx='22' fill='url(#pdbg)'/><ellipse cx='50' cy='84' rx='11' ry='2.8' fill='#000' opacity='.35'/><g class='pd-pin'><path d='M50 14C35.6 14 24 25.4 24 39.6 24 58.4 50 82 50 82S76 58.4 76 39.6C76 25.4 64.4 14 50 14Z' fill='url(#pdpin)'/><circle cx='50' cy='39.5' r='14.5' fill='#fff'/><path class='pd-check' d='M43 40l5 5 9.2-9.8' fill='none' stroke='#16A34A' stroke-width='4.6' stroke-linecap='round' stroke-linejoin='round' pathLength='1'/></g></svg><div>Presencia<span> Digital</span></div></div>
<h1>Que tus clientes te encuentren.</h1>
<p>Página web y perfil de Google para tu negocio. Sin depósito.</p></div>
<div class="r"><div class="card"><div class="n">Tu Negocio</div><span class="v">✓ Verificado</span>
<div class="s">★★★★★ <b>5.0</b></div><div class="btn">Llamar</div></div></div>
</body></html>`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(root, 'src/og.png') });
  console.log('Share image →', path.join(root, 'src/og.png'));
  await browser.close();
})();
