// Build: node build.mjs
// Writes dist/index.html (Spanish), dist/en/index.html (English),
// thank-you pages, and dist/single.html (one self-contained file, both
// languages, for previews and the Claude artifact).
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { content } from './src/content.mjs';
import { pricing as P, money as $ } from './src/pricing.mjs';
import { config as C } from './src/config.mjs';
import { agreementBody, agreementCss } from './src/agreement.mjs';
import { existsSync, copyFileSync } from 'node:fs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const css = readFileSync(join(root, 'src/styles.css'), 'utf8');
const js = readFileSync(join(root, 'src/app.js'), 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tick = '<span class="tick" aria-hidden="true">✓</span>';
const check = ([title, sub]) => `<div class="check">${tick}<div><strong>${esc(title)}</strong>${sub ? `<small>${esc(sub)}</small>` : ''}</div></div>`;
const wa = (text) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
const stars = '<span class="stars" aria-hidden="true">★★★★★</span>';

function page(t, { ids, prefix }) {
  // ids: anchor names per language; prefix: id prefix so both languages can share one file
  const id = (k) => prefix + ids[k];
  const clientData = {
    whatsapp: C.whatsapp,
    pricing: P,
    text: {
      ...t.quote,
      careLine: t.lang === 'es' ? 'Mantenimiento mensual' : 'Monthly care',
      reviewsLine: t.lang === 'es' ? 'Sistema de reseñas' : 'Review system',
      crmLine: t.lang === 'es' ? 'Instalación de CRM' : 'CRM setup',
      discountLine: t.lang === 'es' ? 'Descuento por los dos juntos' : 'Discount for both together',
      bundleLine: t.lang === 'es' ? 'Página web + perfil de Google' : 'Website + Google profile',
      formWaIntro: t.lang === 'es' ? 'Hola Edgar, estos son mis datos:' : 'Hi Edgar, here is my info:',
      fieldLabels: t.contact.fields,
    },
  };

  const quoteBases = ['webOnce', 'googleOnly', 'arranque', 'crecimiento', 'dominio', 'webCare'];
  const baseAmt = { arranque: P.packages.arranque.setup, crecimiento: P.packages.crecimiento.setup, dominio: P.packages.dominio.setup, googleOnly: P.alacarte.googleOnly, webCare: P.alacarte.webWithCare, webOnce: P.alacarte.webOneTime };

  return `
<a class="skip" href="#${id('packages')}">${t.lang === 'es' ? 'Saltar a los paquetes' : 'Skip to packages'}</a>
<header class="nav"><div class="wrap">
  <a class="logo" href="#${prefix}top">${MARK.replace("<svg ", "<svg class='pd-mark' width='32' height='32' aria-hidden='true' ")}<span class="lw">Presencia<span> Digital</span></span></a>
  <nav class="nav-links" aria-label="${t.lang === 'es' ? 'Principal' : 'Main'}">
    <a href="#${id('packages')}">${t.nav.packages}</a>
    <a href="#${id('referral')}">${t.lang === 'es' ? 'Referidos' : 'Referrals'}</a>
    <a href="#${id('quote')}">${t.nav.quote}</a>
    <a href="#${id('faq')}">${t.nav.faq}</a>
    <a href="#${id('contact')}">${t.nav.contact}</a>
    <a class="lang" href="${t.nav.switchHref}" hreflang="${t.lang === 'es' ? 'en' : 'es'}" data-switch>${t.nav.switchLabel}</a>
  </nav>
</div></header>

<main id="${prefix}top">
<section class="hero hero-dark">${HERO_BG}<div class="wrap hero-grid">
  <div class="hero-copy">
  <div class="eyebrow">${esc(t.hero.eyebrow)}</div>
  <h1>${esc(t.hero.title)}</h1>
  <p class="sub">${esc(t.hero.sub)}</p>
  <div class="btns">
    <a class="btn btn-primary" href="#${id('packages')}">${esc(t.hero.cta)}</a>
    <a class="btn btn-wa" href="${wa(t.contact.waText)}" target="_blank" rel="noopener">${esc(t.hero.cta2)}</a>
  </div>
  <div class="trust">${t.hero.trust.map((x) => `<span>${tick} ${esc(x)}</span>`).join('')}</div>
  </div>
  ${HERO_ART}
</div></section>

<section class="sec tone-sky" data-ico style="--ico:'📍'"><div class="wrap">
  <div class="head"><h2>${esc(t.what.title)}</h2></div>
  <div class="grid">${t.what.items.map(([a, b, c]) => `<div class="card"><div class="step-num">${esc(a)}</div><h3 style="font-size:20px">${esc(b)}</h3><p class="muted">${esc(c)}</p></div>`).join('')}</div>
</div></section>

<section class="sec tone-white" data-ico style="--ico:'👀'"><div class="wrap">
  <div class="head"><h2>${esc(t.diff.title)}</h2><p>${esc(t.diff.sub)}</p></div>
  <div class="grid grid-2">
    <div style="display:flex;flex-direction:column;gap:14px">
      <div class="lbl-bad">${esc(t.diff.without)}</div>
      <div class="card" style="padding:20px">
        <div class="search">${esc(t.diff.query)}</div>
        <div class="result"><b>${t.diff.compA}</b>${stars} 4.9 · 120 ${t.diff.reviews}<br>${t.diff.openLine}</div>
        <div class="result"><b>${t.diff.compB}</b>${stars} 4.7 · 86 ${t.diff.reviews}<br>${t.diff.openLine}</div>
        <div class="result-miss">${esc(t.diff.notShowing)}</div>
      </div>
      <p><strong>${t.diff.whyLabel}</strong> ${esc(t.diff.whyWithout)}</p>
    </div>
    <div style="display:flex;flex-direction:column;gap:14px">
      <div class="lbl-good">${esc(t.diff.with)}</div>
      <div class="card" style="padding:20px">
        <div class="search">${esc(t.diff.query)}</div>
        <div class="result result-win">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="display:inline">${t.diff.yourBiz}</b><span class="badge">${t.diff.verified}</span></div>
          <div>${stars} 5.0 · 48 ${t.diff.reviews}</div><div>${t.diff.openUntil}</div>
          <div class="chips"><span class="pill pill-blue">${t.diff.btns[0]}</span><span class="pill pill-soft">${t.diff.btns[1]}</span><span class="pill pill-soft">${t.diff.btns[2]}</span></div>
        </div>
        <div class="result"><b>${t.diff.compA}</b>${stars} 4.9 · 120 ${t.diff.reviews}</div>
        <div class="result"><b>${t.diff.compB}</b>${stars} 4.7 · 86 ${t.diff.reviews}</div>
      </div>
      <p><strong>${t.diff.whyLabel}</strong> ${esc(t.diff.whyWith)}</p>
    </div>
  </div>
</div></section>

<section class="sec tone-mint" data-ico style="--ico:'🏆'"><div class="wrap">
  <div class="head"><h2>${esc(t.proof.title)}</h2><p>${esc(t.proof.sub)}</p></div>
  <div class="grid grid-2">
    <div>
      <div class="mock">
        <div class="mock-bar"><span class="dot" style="background:#FF5F57"></span><span class="dot" style="background:#FEBC2E"></span><span class="dot" style="background:#28C840"></span><span class="url">blitzwc.com</span></div>
        <div class="mock-body">
          <div style="font-weight:700;font-size:13px;letter-spacing:.08em;color:var(--blue-ink)">BLITZ WINDOW CLEANING</div>
          <div style="font-weight:700;font-size:30px;line-height:1.1;letter-spacing:-0.02em">Crystal Clear Windows. <span style="color:var(--blue-ink)">Done Right.</span></div>
          <div class="muted">${esc(t.proof.tagline)}</div>
          <div class="chips">${t.proof.services.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
          <div style="font-weight:600;display:flex;flex-direction:column;gap:6px">${t.proof.checks.map((c) => `<div>${tick} ${esc(c)}</div>`).join('')}</div>
          <div><span class="pill pill-blue">${esc(t.proof.quoteBtn)}</span></div>
        </div>
      </div>
      <div class="caption">${esc(t.proof.siteLabel)}</div><div class="muted" style="font-size:14px">${esc(t.proof.siteNote)}</div>
    </div>
    <div>
      <div class="mock" style="padding:28px;display:flex;flex-direction:column;gap:12px">
        <div style="font-weight:700;font-size:26px;letter-spacing:-0.01em">Blitz Window Cleaning</div>
        <div><strong>5.0</strong> <span style="color:#F5A623;letter-spacing:2px">★★★★★</span> <span class="muted">${esc(t.proof.gbpReviews)}</span></div>
        <div class="muted">${esc(t.proof.gbpServices)}</div>
        <div>${tick} ${esc(t.proof.gbpArea)}</div>
        <div>${tick} (832) 827-8682</div>
        <div style="display:flex;gap:10px;margin-top:6px">${t.proof.gbpBtns.map((b) => `<span class="pill pill-out">${esc(b)}</span>`).join('')}</div>
      </div>
      <div class="caption">${esc(t.proof.gbpLabel)}</div><div class="muted" style="font-size:14px">${esc(t.proof.gbpNote)}</div>
    </div>
  </div>
  <div class="strip">${t.proof.strip.map((s) => `<div>${tick} ${esc(s)}</div>`).join('')}</div>
</div></section>

<section class="sec demo-sec tone-lav" id="${prefix}demo"><div class="wrap">
  <div class="demo">
    <div class="demo-copy">
      <h2>${esc(t.trades.title)}</h2>
      <p class="muted" style="font-size:20px">${esc(t.trades.sub)}</p>
      <div class="demo-tabs" role="tablist">${t.trades.slides.map((sl, i) => `<button type="button" role="tab" class="demo-tab" data-i="${i}" aria-selected="${i === 0}">${esc(sl.label)}</button>`).join('')}</div>
      <button type="button" class="demo-pause" data-pause="${esc(t.trades.pause)}" data-play="${esc(t.trades.play)}">${esc(t.trades.pause)}</button>
      <p class="fine" style="text-align:left">${esc(t.trades.foot)}</p>
    </div>
    <div class="phone" aria-live="off">
      <div class="ph-notch"></div>
      ${t.trades.slides.map((sl, i) => `<div class="demo-slide${i === 0 ? ' active' : ''}" data-q="${esc(sl.q)}">
        <div class="ph-map"><i style="left:22%;top:38%"></i><i style="left:58%;top:24%"></i><i style="left:74%;top:60%"></i><b style="left:44%;top:52%"></b></div>
        <div class="ph-search"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span class="q-text"></span><span class="caret"></span></div>
        <div class="ph-results">
          <div class="ph-card ph-win">
            <div class="ph-badge">${sl.real ? esc(t.trades.real) : esc(t.trades.sample)}</div>
            <div class="ph-name">${esc(sl.name)} <span class="badge">${t.trades.verified}</span></div>
            <div class="ph-meta"><b>${sl.rating}</b> <span class="stars" aria-hidden="true">★★★★★</span> (${sl.count} ${t.trades.reviews})</div>
            <div class="ph-meta">${esc(sl.cat)}</div>
            <div class="ph-photos">${sl.scenes.map((k, j) => scene(k, j)).join('')}</div>
            <div class="ph-tag">${tick} ${esc(sl.tag)}</div>
            <div class="ph-btns"><span class="pill pill-blue">${t.trades.btns[0]}</span><span class="pill pill-soft">${t.trades.btns[1]}</span><span class="pill pill-soft">${t.trades.btns[2]}</span></div>
          </div>
          ${[t.trades.compA, t.trades.compB].map(([n, r, c]) => `<div class="ph-card"><div class="ph-name" style="font-size:15px">${esc(n)}</div><div class="ph-meta">${r} <span class="stars" aria-hidden="true">★</span> (${c} ${t.trades.reviews})</div></div>`).join('')}
        </div>
      </div>`).join('')}
    </div>
  </div>
</div></section>

<section class="sec tone-peach" id="${id('packages')}" data-ico style="--ico:'💵'"><div class="wrap">
  <div class="head"><h2>${esc(t.packages.title)}</h2><p>${esc(t.packages.sub)}</p></div>
  <div class="grid">${t.packages.singles.map((c) => {
    const price = baseAmt[c.id];
    const care = c.id === 'webOnce' ? t.packages.noCare : t.packages.plusMonthly(c.id === 'googleOnly' ? P.alacarte.googleOnlyCare : P.memberships.cuidado);
    return `<article class="price-card${c.featured ? ' featured' : ''}">
      <div class="toprow"><div class="level">${c.level}</div>${c.featured ? `<div class="popular">${t.packages.save}</div>` : ''}</div>
      <h3>${esc(c.name)}</h3>
      <div class="tag">${esc(c.tag)}</div>
      <div class="agency"><span>${t.packages.agency}</span> <s>${$(P.agency[c.id])}</s><b>${t.packages.saveAmt(P.agency[c.id] - price)}</b></div>
      <div class="price"><strong>${$(price)}</strong><span>${t.packages.once}</span></div>
      <div class="monthly-hint">${care}</div>
      <div class="checks">${c.features.map(check).join('')}</div>
      <a class="btn ${c.featured ? 'btn-primary' : 'btn-dark'}" href="#${id('quote')}" data-pick="${c.id}">${esc(c.cta)}</a>
    </article>`;
  }).join('')}</div>

  <p class="fine" style="margin-top:16px">${esc(t.packages.agencyNote)}</p>

  <div class="head" style="margin-top:72px"><h2 style="font-size:clamp(28px,4vw,40px)">${esc(t.packages.moreTitle)}</h2><p>${esc(t.packages.moreSub)}</p></div>
  <div class="grid grid-2">${t.packages.tiers.map((tier) => {
    const pk = P.packages[tier.id];
    return `<article class="price-card">
      <div class="toprow"><div class="level">${tier.level}</div></div>
      <h3>${esc(tier.name)}</h3>
      <div class="tag">${esc(tier.tag)}</div>
      <div class="agency"><span>${t.packages.agency}</span> <s>${$(P.agency[tier.id])}</s><b>${t.packages.saveAmt(P.agency[tier.id] - pk.setup)}</b></div>
      <div class="price"><strong>${$(pk.setup)}</strong><span>${t.packages.once}</span></div>
      <div class="monthly-hint">${t.packages.plusMonthly(P.memberships[pk.membership])}</div>
      <div class="checks">${tier.features.map(check).join('')}</div>
      <a class="btn btn-dark" href="#${id('quote')}" data-pick="${tier.id}">${esc(tier.cta)}</a>
    </article>`;
  }).join('')}</div>

  <div class="bonus"><h3>🎁 ${esc(t.offer.bonusTitle)}</h3><div class="checks">${t.offer.bonus.map((b) => check([b])).join('')}</div></div>

  <div class="compare">
    <h3>${esc(t.packages.compareTitle)}</h3>
    <div class="grid">
      <div class="cmp"><div class="muted" style="font-weight:600">${t.packages.compareThem}</div><strong>${t.packages.compareThemPrice}</strong><div class="muted" style="font-size:15px">${esc(t.packages.compareThemNote)}</div></div>
      <div class="cmp cmp-us"><div class="muted" style="font-weight:600">${t.packages.compareUs}</div><strong>${t.packages.compareUsPrice}</strong><div class="muted" style="font-size:15px">${esc(t.packages.compareUsNote)}</div></div>
    </div>
    <p class="fine">${esc(t.packages.compareFoot)}</p>
  </div>
</div></section>

<section class="bg-navy sec" data-ico style="--ico:'🛠️'"><div class="wrap">
  <div class="head"><div class="eyebrow">${t.membership.eyebrow}</div><h2>${esc(t.membership.title)}</h2><p>${esc(t.membership.sub)}</p></div>
  <div class="grid">${t.membership.tiers.map((m) => `<article class="mem${m.featured ? ' featured' : ''}">
    <h3 style="font-size:26px">${esc(m.name)}</h3>
    <div class="agency"><span>${t.packages.agency}</span> <s>${$(P.agency[m.id === 'cuidado' ? 'cuidado' : m.id + 'Mem'])}${t.quote.perMonth}</s><b>${t.packages.saveAmt(P.agency[m.id === 'cuidado' ? 'cuidado' : m.id + 'Mem'] - P.memberships[m.id])}${t.quote.perMonth}</b></div>
    <div class="price"><strong>${$(P.memberships[m.id])}</strong><span>${t.membership.perMonth}</span></div>
    <div class="goes" style="font-size:15px">${t.membership.goesWith(m.pkg)}</div>
    <div class="checks">${m.features.map(check).join('')}</div>
  </article>`).join('')}</div>
  <p class="fine" style="margin-top:16px;color:var(--navy-text)">${esc(t.packages.agencyNote)}</p>
  <h3 style="font-size:26px;margin:48px 0 20px;text-align:center">${esc(t.membership.extrasTitle)}</h3>
  <div class="grid">${t.membership.extras.map((x) => `<div class="mem" style="gap:8px">
    <strong style="font-size:20px">${esc(x.name)}</strong>
    <div style="font-weight:700;font-size:24px">${esc(x.price)}</div>
    <p style="color:var(--navy-text);font-size:15px">${esc(x.desc)}</p>
  </div>`).join('')}</div>
  <div class="nofee"><h3>${esc(t.membership.noFeeTitle)}</h3><p>${esc(t.membership.noFee)}</p></div>
</div></section>

<section class="sec tone-gold" id="${id('referral')}" data-ico style="--ico:'🤝'"><div class="wrap">
  <div class="head"><div class="eyebrow">${t.referral.eyebrow}</div><h2>${esc(t.referral.title)}</h2><p>${esc(t.referral.sub)}</p></div>
  <div class="grid">${t.referral.steps.map(([a, b], i) => `<div class="card">
    <div style="font-weight:700;font-size:44px;color:var(--green);line-height:1">${i + 1}</div>
    <h3 style="font-size:22px;letter-spacing:-0.01em">${esc(a)}</h3><p class="muted">${esc(b)}</p></div>`).join('')}</div>
  <div class="card card-line checks" style="margin-top:20px">${t.referral.rules.map((r) => `<div class="check">${tick}<div>${esc(r)}</div></div>`).join('')}</div>
  <div class="btns" style="margin-top:28px"><a class="btn btn-wa" href="${wa(t.referral.waText)}" target="_blank" rel="noopener">${esc(t.referral.cta)}</a></div>
</div></section>

<section class="sec tone-sky" id="${id('quote')}" data-ico style="--ico:'🧮'"><div class="wrap">
  <div class="head"><div class="eyebrow">${t.quote.eyebrow}</div><h2>${esc(t.quote.title)}</h2><p>${esc(t.quote.sub)}</p></div>
  <div class="quote">
    <form class="q-panel" id="quote-form" onsubmit="return false">
      <fieldset class="q-group"><legend>${t.quote.step1}</legend>
        ${quoteBases.map((b) => `<label class="opt"><input type="radio" name="base" value="${b}"${b === 'arranque' ? ' checked' : ''}><span>${esc(t.quote.bases[b])}</span><span class="amt">${$(baseAmt[b])}</span></label>`).join('')}
      </fieldset>
      <fieldset class="q-group"><legend>${t.quote.step2}</legend>
        <label class="opt"><input type="radio" name="care" value="yes"><span>${esc(t.quote.careYes)}</span><span class="amt" id="q-care-amt"></span></label>
        <label class="opt"><input type="radio" name="care" value="no" checked><span>${esc(t.quote.careNo)}</span></label>
        <div class="q-note" id="q-care-note" aria-live="polite"></div>
      </fieldset>
      <fieldset class="q-group"><legend>${t.quote.step3}</legend>
        <label class="opt"><input type="checkbox" name="reviews"><span>${esc(t.quote.addReviews)}</span></label>
        <div class="q-note" id="q-reviews-note" aria-live="polite"></div>
        <label class="opt"><input type="checkbox" name="crm"><span>${esc(t.quote.addCrm)}</span></label>
      </fieldset>
    </form>
    <aside class="q-sum" aria-live="polite">
      <div id="q-lines" style="display:flex;flex-direction:column;gap:8px"></div>
      <div class="q-total"><span class="lbl">${t.quote.dueLabel}</span><span class="big" id="q-once"></span></div>
      <div class="q-total"><span class="lbl">${t.quote.monthlyLabel}</span><span class="big" id="q-monthly" style="font-size:32px"></span></div>
      <a class="btn btn-wa btn-block" id="q-send" href="#" target="_blank" rel="noopener">${esc(t.quote.send)}</a>
      <p class="fine">${esc(t.quote.fine)}</p>
    </aside>
  </div>
</div></section>

<section class="sec tone-white" data-ico style="--ico:'📅'"><div class="wrap narrow">
  <div class="head"><div class="eyebrow">${t.crm.eyebrow}</div><h2>${esc(t.crm.title)}</h2><p>${esc(t.crm.sub)}</p></div>
  <details class="more"><summary>${t.more}</summary><div class="card checks">${t.crm.items.map(check).join('')}</div></details>
  <div class="card dark" style="background:var(--navy);color:#fff;margin-top:20px"><h3 style="font-size:28px">${esc(t.crm.priceTitle)}</h3><p style="color:var(--navy-text)">${esc(t.crm.priceNote)}</p></div>
  <p class="muted center" style="margin-top:20px">${esc(t.crm.foot)}</p>
</div></section>

<section class="sec tone-rose" data-ico style="--ico:'📢'"><div class="wrap narrow">
  <div class="head"><div class="eyebrow">${t.ads.eyebrow}</div><h2>${esc(t.ads.title)}</h2></div>
  <div style="display:flex;flex-direction:column;gap:16px;font-size:19px;line-height:1.6">
    <div class="qa">${t.ads.qa.map(([q, a]) => `<div class="card"><strong>${esc(q)}</strong><p>${esc(a)}</p></div>`).join('')}</div>
    <div class="adproof">
      <h3>${esc(t.ads.proof.title)}</h3>
      <div class="card" style="padding:20px;gap:12px">
        <div class="search">${esc(t.ads.proof.query)}</div>
        ${t.ads.proof.results.map(([n, r, c, sp, hi]) => `<div class="result${hi ? ' result-win' : ''}">
          ${sp ? `<div class="sp">${t.ads.proof.sponsored}</div>` : ''}
          <b>${esc(n)}</b><div>${r} <span class="stars" aria-hidden="true">★</span> (${c} ${t.ads.proof.reviews})</div>
          ${sp ? `<div class="chips" style="margin-top:8px"><span class="pill pill-soft">${t.ads.proof.btns[0]}</span><span class="pill pill-soft">${t.ads.proof.btns[1]}</span></div>` : ''}
          ${hi ? `<div class="callout">← ${esc(t.ads.proof.callout)}</div>` : ''}
        </div>`).join('')}
      </div>
      <p class="fine" style="text-align:left">${esc(t.ads.proof.caption)}</p>
    </div>
    <div class="card" style="padding:20px 24px"><p><strong>${t.ads.adviceLabel}</strong> ${esc(t.ads.advice)}</p></div>
    <p class="muted" style="font-size:16px">${esc(t.ads.note)}</p>
  </div>
</div></section>

<section class="sec tone-mint" data-ico style="--ico:'⚡'"><div class="wrap">
  <div class="head"><h2>${esc(t.process.title)}</h2></div>
  <div class="grid">${t.process.steps.map(([a, b], i) => `<div style="display:flex;flex-direction:column;gap:8px">
    <div style="font-weight:700;font-size:44px;color:var(--blue);line-height:1">${i + 1}</div>
    <h3 style="font-size:20px;letter-spacing:-0.01em">${esc(a)}</h3><p class="muted">${esc(b)}</p></div>`).join('')}</div>
  <div class="card checks" style="margin-top:32px">${t.process.promises.map(([a, b]) => `<div class="check">${tick}<div><strong>${esc(a)}</strong> ${esc(b)}</div></div>`).join('')}</div>
</div></section>

<section class="sec tone-lav" data-ico style="--ico:'❤️'"><div class="wrap narrow">
  <div class="head"><div class="eyebrow">${t.why.eyebrow}</div><h2>${esc(t.why.title)}</h2></div>
  <div class="card checks" style="font-size:19px">${t.why.items.map((x) => `<div class="check">${tick}<div>${esc(x)}</div></div>`).join('')}</div>
  <div class="head" style="margin:72px 0 0"><div class="eyebrow">${t.why.goalEyebrow}</div><h2>${esc(t.why.goalTitle)}</h2><p>${esc(t.why.goal)}</p><strong style="font-size:18px">${esc(C.owner)}</strong></div>
</div></section>

<section class="sec tone-white" id="${id('faq')}" data-ico style="--ico:'❓'"><div class="wrap narrow">
  <div class="head"><h2>${esc(t.faq.title)}</h2></div>
  <div class="faq">${t.faq.items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>

<section class="sec tone-wa" id="${id('contact')}" data-ico style="--ico:'💬'"><div class="wrap">
  <div class="head"><h2>${esc(t.contact.title)}</h2><p>${esc(t.contact.sub)}</p></div>
  <div class="btns" style="margin-bottom:40px">
    <a class="btn btn-primary" href="tel:${C.phoneE164}">${esc(t.contact.call)}</a>
    <a class="btn btn-wa" href="${wa(t.contact.waText)}" target="_blank" rel="noopener">${t.contact.whatsapp}</a>
    ${C.email ? `<a class="btn btn-link" href="mailto:${C.email}">${esc(C.email)} ›</a>` : ''}
  </div>
  <form class="form" id="contact-form" name="contacto-${t.lang}" method="POST" action="${t.lang === 'es' ? '/gracias/' : '/en/thanks/'}" data-netlify="true" netlify-honeypot="bot-field">
    <h3>${esc(t.contact.formTitle)}</h3>
    <input type="hidden" name="form-name" value="contacto-${t.lang}">
    <p class="hp"><label>Leave empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
    <div class="row2">
      <div class="field"><label for="${prefix}f-name">${t.contact.fields.name}</label><input id="${prefix}f-name" name="name" required autocomplete="name"></div>
      <div class="field"><label for="${prefix}f-phone">${t.contact.fields.phone}</label><input id="${prefix}f-phone" name="phone" type="tel" required autocomplete="tel" inputmode="tel"></div>
    </div>
    <div class="row2">
      <div class="field"><label for="${prefix}f-biz">${t.contact.fields.business}</label><input id="${prefix}f-biz" name="business" required></div>
      <div class="field"><label for="${prefix}f-city">${t.contact.fields.city}</label><input id="${prefix}f-city" name="city" autocomplete="address-level2"></div>
    </div>
    <div class="field"><label for="${prefix}f-int">${t.contact.fields.interest}</label><select id="${prefix}f-int" name="interest">${t.contact.interestOptions.map((o) => `<option>${esc(o)}</option>`).join('')}</select></div>
    <div class="field"><label for="${prefix}f-ref">${t.contact.fields.referredBy}</label><input id="${prefix}f-ref" name="referredBy"></div>
    <div class="field"><label for="${prefix}f-msg">${t.contact.fields.message}</label><textarea id="${prefix}f-msg" name="message"></textarea></div>
    <button class="btn btn-primary btn-block" type="submit">${t.contact.submit}</button>
    <p class="privacy">${esc(t.contact.privacy)}</p>
  </form>
</div></section>
</main>

<footer><div class="wrap">${esc(t.contact.footer)}</div></footer>

<div class="sticky">
  <a class="btn btn-primary" href="tel:${C.phoneE164}">${t.sticky.call}</a>
  <a class="btn btn-wa" href="${wa(t.contact.waText)}" target="_blank" rel="noopener">${t.sticky.whatsapp}</a>
</div>
<script type="application/json" id="pd-data">${JSON.stringify(clientData).replace(/</g, '\\u003c')}</script>`;
}

function head(t, { inlineAssets, path, alt }) {
  const url = C.siteUrl ? C.siteUrl.replace(/\/$/, '') : '';
  const ld = {
    '@context': 'https://schema.org', '@type': 'ProfessionalService',
    name: C.brand, founder: C.owner, telephone: C.phoneE164, areaServed: C.city,
    description: t.meta.description, ...(url ? { url: url + path } : {}),
  };
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.meta.title)}</title>
<meta name="description" content="${esc(t.meta.description)}">
<meta property="og:title" content="${esc(t.meta.title)}">
<meta property="og:description" content="${esc(t.meta.description)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0071E3">
<meta property="og:locale" content="${t.lang === 'es' ? 'es_US' : 'en_US'}">
<link rel="icon" href="${FAVICON}">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
${url ? `<meta property="og:image" content="${url}/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:url" content="${url}${path}">
<meta name="twitter:card" content="summary_large_image">` : ''}
${url ? `<link rel="canonical" href="${url}${path}">
<link rel="alternate" hreflang="${t.lang}" href="${url}${path}">
<link rel="alternate" hreflang="${t.lang === 'es' ? 'en' : 'es'}" href="${url}${alt}">` : ''}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
${inlineAssets ? `<style>${css}</style>` : `<link rel="stylesheet" href="/styles.css">`}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>`;
}

// Big animated logo for the hero: pin drops, check draws, ripples keep pulsing.
const HERO_ART = `<div class="hero-art" aria-hidden="true"><svg viewBox="0 0 100 100">
<defs><linearGradient id="hpin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B9BFF"/><stop offset="1" stop-color="#0060DF"/></linearGradient>
<linearGradient id="hshine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<ellipse class="h-rp" cx="50" cy="84" rx="15" ry="4" fill="none" stroke="#60A5FA" stroke-width="1"/>
<ellipse class="h-rp h-rp2" cx="50" cy="84" rx="15" ry="4" fill="none" stroke="#60A5FA" stroke-width="1"/>
<ellipse class="h-rp h-rp3" cx="50" cy="84" rx="15" ry="4" fill="none" stroke="#60A5FA" stroke-width="1"/>
<ellipse class="h-sh" cx="50" cy="84" rx="11" ry="2.8" fill="#000" opacity=".4"/>
<g class="h-pin"><path d="M50 14C35.6 14 24 25.4 24 39.6 24 58.4 50 82 50 82S76 58.4 76 39.6C76 25.4 64.4 14 50 14Z" fill="url(#hpin)"/>
<path d="M50 14C35.6 14 24 25.4 24 39.6 24 46 27 52.5 31 58.5 C30 44 38 26 58 15.4 55.4 14.5 52.8 14 50 14Z" fill="url(#hshine)"/>
<circle cx="50" cy="39.5" r="14.5" fill="#fff"/>
<path class="h-check" d="M43 40l5 5 9.2-9.8" fill="none" stroke="#16A34A" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></g>
</svg></div>`;
// Faint map grid + drifting glow behind the hero.
const HERO_BG = `<div class="hero-bg" aria-hidden="true"><i class="hb-glow"></i><i class="hb-dot" style="left:12%;top:22%"></i><i class="hb-dot" style="left:84%;top:18%;animation-delay:1.2s"></i><i class="hb-dot" style="left:70%;top:78%;animation-delay:2.1s"></i><i class="hb-dot" style="left:20%;top:80%;animation-delay:.6s"></i></div>`;
// Logo mark (option A: map pin + check). Source files live in brand/.
const MARK = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><radialGradient id='pdbg' cx='50%' cy='38%' r='70%'><stop offset='0' stop-color='#1B4C8C'/><stop offset='1' stop-color='#0B2545'/></radialGradient><linearGradient id='pdpin' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#3B9BFF'/><stop offset='1' stop-color='#0060DF'/></linearGradient></defs><rect width='100' height='100' rx='22' fill='url(#pdbg)'/><ellipse cx='50' cy='84' rx='11' ry='2.8' fill='#000' opacity='.35'/><g class='pd-pin'><path d='M50 14C35.6 14 24 25.4 24 39.6 24 58.4 50 82 50 82S76 58.4 76 39.6C76 25.4 64.4 14 50 14Z' fill='url(#pdpin)'/><circle cx='50' cy='39.5' r='14.5' fill='#fff'/><path class='pd-check' d='M43 40l5 5 9.2-9.8' fill='none' stroke='#16A34A' stroke-width='4.6' stroke-linecap='round' stroke-linejoin='round' pathLength='1'/></g></svg>";
const FAVICON = "data:image/svg+xml," + encodeURIComponent(MARK);

// Small drawn "photos" for the demo. Flat shapes, one per trade.
function scene(kind, j) {
  const skies = ['#BFDBFE', '#FDE68A', '#C7D2FE'];
  const sky = skies[j % 3];
  const W = (inner, bg = sky) => `<svg class="ph-photo" viewBox="0 0 120 90" aria-hidden="true"><rect width="120" height="90" fill="${bg}"/>${inner}</svg>`;
  const ground = '<rect y="72" width="120" height="18" fill="#86EFAC"/>';
  switch (kind) {
    case 'windows': return W(`${ground}<rect x="18" y="22" width="84" height="52" fill="#F5F5F4"/><rect x="18" y="16" width="84" height="8" fill="#78716C"/>
      ${[26, 50, 74].map((x) => `<rect x="${x}" y="32" width="18" height="24" fill="#60A5FA"/><path d="M${x + 3} ${52} l12 -16" stroke="#fff" stroke-width="2" opacity=".8"/>`).join('')}
      <path d="M96 26 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3z" fill="#fff"/>`);
    case 'house': return W(`${ground}<path d="M20 46 60 18 100 46z" fill="#9A3412"/><rect x="28" y="44" width="64" height="30" fill="#FEF3C7"/>
      <rect x="54" y="54" width="12" height="20" fill="#78350F"/><rect x="34" y="52" width="14" height="12" fill="#60A5FA"/><rect x="72" y="52" width="14" height="12" fill="#60A5FA"/>`);
    case 'chimney': return W(`<path d="M0 90 0 60 60 30 120 60 120 90z" fill="#57534E"/><rect x="72" y="18" width="20" height="36" fill="#B45309"/>
      ${[24, 32, 40, 48].map((y) => `<path d="M72 ${y}h20" stroke="#7C2D12" stroke-width="1.5"/>`).join('')}<rect x="69" y="14" width="26" height="6" fill="#44403C"/>
      <circle cx="40" cy="48" r="6" fill="#1D1D1F"/><rect x="36" y="54" width="8" height="12" fill="#1D1D1F"/>`);
    case 'brick': return W(`${[0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${c * 32 - (r % 2) * 16}" y="${r * 15}" width="30" height="13" fill="#C2410C"/>`).join('')).join('')}`, '#7C2D12');
    case 'fire': return W(`<rect x="20" y="20" width="80" height="60" fill="#292524"/><rect x="14" y="14" width="92" height="8" fill="#A8A29E"/>
      <path d="M44 74 c-6 -14 8 -18 4 -32 c10 8 14 16 12 22 c4 -4 4 -10 2 -14 c10 8 10 18 6 24z" fill="#F97316"/><path d="M52 74 c-2 -8 4 -10 4 -18 c6 6 8 12 4 18z" fill="#FDE047"/>`, '#E7E5E4');
    case 'car': return W(`<rect y="66" width="120" height="24" fill="#A8A29E"/><path d="M18 64 c0 -10 8 -12 16 -14 l12 -12 h30 l14 12 c10 2 14 6 14 14z" fill="#1D4ED8"/>
      <path d="M50 40 h24 l10 10 h-40z" fill="#BFDBFE"/><circle cx="38" cy="66" r="8" fill="#1D1D1F"/><circle cx="88" cy="66" r="8" fill="#1D1D1F"/>
      <path d="M100 30 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3z" fill="#fff"/>`);
    case 'shine': return W(`<path d="M0 90 0 50 c30 -20 90 -20 120 0 v40z" fill="#DC2626"/><path d="M14 54 c30 -14 70 -14 92 0" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>
      <path d="M60 20 l4 8 8 4 -8 4 -4 8 -4 -8 -8 -4 8 -4z" fill="#fff"/><path d="M92 34 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#fff"/>`, '#1E293B');
    case 'driveway': return W(`${ground}<path d="M30 90 50 40 h20 l20 50z" fill="#78716C"/><path d="M60 90 60 40 h10 l20 50z" fill="#E7E5E4"/>
      <path d="M86 30 l-14 18" stroke="#0EA5E9" stroke-width="3"/><circle cx="88" cy="28" r="3" fill="#1D1D1F"/>
      ${[0, 1, 2].map((i) => `<circle cx="${68 + i * 4}" cy="${52 + i * 3}" r="1.5" fill="#7DD3FC"/>`).join('')}`);
    case 'pipe': return W(`<rect x="0" y="40" width="70" height="14" fill="#94A3B8"/><rect x="60" y="40" width="14" height="50" fill="#94A3B8"/>
      <rect x="54" y="36" width="26" height="22" rx="3" fill="#64748B"/><path d="M90 20 l14 14 -6 6 -14 -14z" fill="#DC2626"/><rect x="72" y="30" width="22" height="6" transform="rotate(45 83 33)" fill="#475569"/>`, '#E0F2FE');
    case 'lawn': return W(`<rect y="44" width="120" height="46" fill="#4ADE80"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${i * 20}" y="44" width="10" height="46" fill="#22C55E"/>`).join('')}
      <circle cx="22" cy="40" r="12" fill="#15803D"/><rect x="20" y="40" width="4" height="10" fill="#78350F"/><circle cx="98" cy="36" r="14" fill="#166534"/><rect x="96" y="36" width="4" height="12" fill="#78350F"/>
      ${[30, 50, 70].map((x) => `<circle cx="${x}" cy="70" r="3" fill="#F472B6"/>`).join('')}`);
    case 'mower': return W(`<rect y="56" width="120" height="34" fill="#4ADE80"/><rect x="0" y="56" width="58" height="34" fill="#22C55E"/>
      <rect x="44" y="52" width="36" height="14" rx="4" fill="#DC2626"/><path d="M78 54 96 26" stroke="#1D1D1F" stroke-width="3"/><path d="M92 26h10" stroke="#1D1D1F" stroke-width="3"/>
      <circle cx="50" cy="68" r="5" fill="#1D1D1F"/><circle cx="74" cy="68" r="5" fill="#1D1D1F"/>`);
    case 'room': return W(`<rect y="64" width="120" height="26" fill="#D6B98C"/><rect x="14" y="16" width="34" height="26" fill="#BAE6FD" stroke="#fff" stroke-width="3"/>
      <rect x="56" y="44" width="50" height="20" rx="4" fill="#6366F1"/><rect x="56" y="38" width="50" height="10" rx="4" fill="#818CF8"/>
      <path d="M20 86 c10 -6 30 -6 40 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/><path d="M100 18 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3z" fill="#FDE047"/>`, '#F5F5F4');
    case 'sparkle': return W(`<rect x="20" y="58" width="80" height="6" fill="#A8A29E"/><rect x="40" y="30" width="14" height="28" rx="3" fill="#38BDF8"/><rect x="43" y="22" width="8" height="10" fill="#0EA5E9"/>
      <rect x="62" y="38" width="20" height="20" rx="3" fill="#FACC15"/><path d="M30 20 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3z" fill="#fff"/><path d="M92 26 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#fff"/>`, '#A5F3FC');
    case 'roof': return W(`${ground}<path d="M10 52 60 20 110 52z" fill="#334155"/>${[30, 38, 46].map((y) => `<path d="M${10 + (y - 20) * 1.55} ${y}h${100 - (y - 20) * 3.1}" stroke="#1E293B" stroke-width="1.5"/>`).join('')}
      <rect x="22" y="52" width="76" height="22" fill="#F5F5F4"/><path d="M84 18 l10 34" stroke="#A16207" stroke-width="3"/><path d="M92 18 l10 34" stroke="#A16207" stroke-width="3"/>
      ${[24, 32, 40].map((y) => `<path d="M${86 + (y - 18) * .29} ${y}h8" stroke="#A16207" stroke-width="2"/>`).join('')}`);
    case 'shingles': return W(`${[0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2, 3, 4].map((c) => `<rect x="${c * 26 - (r % 2) * 13}" y="${r * 15}" width="24" height="14" rx="2" fill="${(r + c) % 3 ? '#475569' : '#334155'}"/>`).join('')).join('')}`, '#1E293B');
    case 'ac': return W(`${ground}<rect x="30" y="34" width="60" height="40" rx="4" fill="#E2E8F0"/><circle cx="60" cy="54" r="15" fill="#94A3B8"/>
      <path d="M60 54 l0 -12 M60 54 l11 6 M60 54 l-11 6" stroke="#475569" stroke-width="4" stroke-linecap="round"/><path d="M96 30 q6 6 0 12 q-6 6 0 12" stroke="#38BDF8" stroke-width="3" fill="none"/>`);
    case 'thermo': return W(`<rect x="34" y="18" width="52" height="56" rx="10" fill="#fff"/><circle cx="60" cy="46" r="18" fill="none" stroke="#38BDF8" stroke-width="5"/>
      <text x="60" y="52" text-anchor="middle" font-family="Inter,Arial" font-weight="700" font-size="16" fill="#1D1D1F">72°</text>`, '#E0F2FE');
    default: return W('');
  }
}

const ids = {
  es: { packages: 'paquetes', quote: 'cotizador', faq: 'preguntas', contact: 'contacto', referral: 'referidos' },
  en: { packages: 'packages', quote: 'pricing', faq: 'faq', contact: 'contact', referral: 'referrals' },
};

function thanksPage(t, home) {
  return `${head(t, { inlineAssets: false, path: '', alt: '' })}
<body><main class="hero" style="min-height:70vh;display:flex;align-items:center"><div class="wrap">
<h1 style="font-size:clamp(34px,5vw,52px)">${esc(t.thanks.title)}</h1>
<p class="sub">${esc(t.thanks.sub)}</p>
<div class="btns"><a class="btn btn-primary" href="${home}">${esc(t.thanks.back)}</a>
<a class="btn btn-wa" href="${wa(t.contact.waText)}">WhatsApp</a></div>
</div></main></body></html>`;
}

// ── write files ──
rmSync(dist, { recursive: true, force: true });
const write = (p, s) => { mkdirSync(dirname(join(dist, p)), { recursive: true }); writeFileSync(join(dist, p), s); };

for (const lang of ['es', 'en']) {
  const t = content[lang];
  const path = lang === 'es' ? '/' : '/en/';
  const html = `${head(t, { inlineAssets: false, path, alt: lang === 'es' ? '/en/' : '/' })}
<body>${page(t, { ids: ids[lang], prefix: '' })}
<script src="/app.js" defer></script>
</body></html>`;
  write(lang === 'es' ? 'index.html' : 'en/index.html', html);
}
write('gracias/index.html', thanksPage(content.es, '/'));
write('en/thanks/index.html', thanksPage(content.en, '/en/'));
write('styles.css', css);
write('app.js', js);
write('robots.txt', `User-agent: *\nAllow: /\n${C.siteUrl ? `Sitemap: ${C.siteUrl.replace(/\/$/, '')}/sitemap.xml\n` : ''}`);
if (C.siteUrl) {
  const u = C.siteUrl.replace(/\/$/, '');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${u}/</loc></url><url><loc>${u}/en/</loc></url></urlset>\n`);
}

// Client agreement (not linked from the site, hidden from Google).
for (const lang of ['es', 'en']) {
  const out = lang === 'es' ? 'acuerdo/index.html' : 'en/agreement/index.html';
  write(out, `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${lang === 'es' ? 'Acuerdo de servicio' : 'Service agreement'} | Presencia Digital</title>
<link rel="icon" href="${FAVICON}">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<style>${agreementCss}</style></head><body>
${agreementBody(lang, { switchHref: lang === 'es' ? '/en/agreement/' : '/acuerdo/' })}
</body></html>`);
}
if (existsSync(join(root, 'brand/apple-touch-icon.png'))) copyFileSync(join(root, 'brand/apple-touch-icon.png'), join(dist, 'apple-touch-icon.png'));
if (existsSync(join(root, 'src/og.png'))) copyFileSync(join(root, 'src/og.png'), join(dist, 'og.png'));

// Single self-contained file: both languages, toggle with the nav button.
// Each language runs its own copy of app.js scoped to its own container.
{
  const es = page(content.es, { ids: ids.es, prefix: 'es-' });
  const en = page(content.en, { ids: ids.en, prefix: 'en-' })
    .replace(/id="(quote-form|q-[a-z-]+|contact-form|pd-data)"/g, 'id="en-$1"');
  const searchMeta = '<meta name="claude:search" content="Bilingual Spanish and English sales page for Presencia Digital, a small agency that builds websites and Google Business Profiles for local service businesses. Shows three packages, monthly memberships, an interactive quote calculator that sends the quote by WhatsApp, a FAQ and a contact form. Clean Apple-style layout in blue and navy with a language switch.">';
  const single = `${head(content.es, { inlineAssets: true, path: '/', alt: '/en/' }).replace('</title>', '</title>\n' + searchMeta)}
<body>
<div id="es">${es}</div>
<div id="en" hidden>${en}</div>
<script>window.PD_MANUAL=true;${js}
pdInit(document.getElementById('es'),'');pdInit(document.getElementById('en'),'en-');</script>
<script>
document.querySelectorAll('[data-switch]').forEach(function(a){a.addEventListener('click',function(e){
  e.preventDefault();var toEn=!document.getElementById('es').hidden;
  document.getElementById('es').hidden=toEn;document.getElementById('en').hidden=!toEn;
  document.documentElement.lang=toEn?'en':'es';window.scrollTo(0,0);});});
</script>
</body></html>`;
  mkdirSync(join(root, 'preview'), { recursive: true });
  writeFileSync(join(root, 'preview/single.html'), single);
}

console.log('Built →', dist);
