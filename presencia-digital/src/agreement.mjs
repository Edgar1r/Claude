// ─────────────────────────────────────────────────────────────
// Client service agreement (Spanish + English), printable.
// Prices come from pricing.mjs, rules from terms.mjs.
// ─────────────────────────────────────────────────────────────
import { pricing as P, money as $ } from './pricing.mjs';
import { terms as R } from './terms.mjs';
import { config as C } from './config.mjs';

const al = P.alacarte, pk = P.packages, mb = P.memberships;

const text = {
  es: {
    title: 'Acuerdo de servicio',
    intro: `Este acuerdo es entre ${C.brand} (${C.owner}) y el cliente que firma abajo. Es sencillo a propósito: dice qué hacemos, cuánto cuesta y cuándo se paga.`,
    clientFields: ['Nombre del cliente', 'Nombre del negocio', 'Teléfono', 'Fecha'],
    s1: '1. Lo que contratas',
    s1note: 'Marca lo que el cliente escoge.',
    once: 'Pagos únicos', monthly: 'Planes mensuales (opcionales)',
    items: [
      [`Solo página web`, `${$(al.webOneTime)}`],
      [`Solo perfil de Google`, `${$(al.googleOnly)}`],
      [`Arranque: Página + Google (incluye descuento de ${$(P.bundleDiscount)})`, `${$(pk.arranque.setup)}`],
      [`Crecimiento`, `${$(pk.crecimiento.setup)}`],
      [`Dominio Local`, `${$(pk.dominio.setup)}`],
      [`Página web con cuidado (pago inicial)`, `${$(al.webWithCare)}`],
      [`Instalación de CRM`, `${$(al.crmSetup)}`],
    ],
    monthlyItems: [
      [`Membresía Cuidado`, `${$(mb.cuidado)}/mes`],
      [`Membresía Crecimiento`, `${$(mb.crecimiento)}/mes`],
      [`Membresía Dominio`, `${$(mb.dominio)}/mes`],
      [`Cuidado de página web`, `${$(al.webCareMonthly)}/mes`],
      [`Cuidado de perfil de Google`, `${$(al.googleOnlyCare)}/mes`],
      [`Reseñas`, `${$(al.reviewsMonthly)}/mes`],
    ],
    totals: ['Total de pagos únicos', 'Total mensual'],
    sections: [
      ['2. Sin depósito. Cuándo pagas.', [
        'No pagas nada para empezar.',
        `Pagas tus pagos únicos cuando tu página esté terminada y tú la apruebes. Tienes ${R.paymentDays} días después de aprobarla para pagar.`,
        'Si solo contratas el perfil de Google, pagas cuando el perfil esté creado y enviado a Google para verificar.',
        `Formas de pago: ${R.paymentMethods.es}.`,
        'Hasta que pagues, tu página no se publica con tu dominio.',
      ]],
      ['3. Lo que tú nos das', [
        `Fotos, logo (si tienes), servicios, ciudades donde trabajas y horarios. Mándalos dentro de ${R.clientInfoDays} días después de firmar.`,
        'Si no nos mandas la información a tiempo, el proyecto se pausa. No se te cobra nada mientras está en pausa.',
        'Nos confirmas que las fotos y textos que nos mandas son tuyos o tienes permiso para usarlos.',
      ]],
      ['4. Cambios antes de aprobar', [
        `Incluye ${R.revisionRounds} rondas de cambios antes de que apruebes tu página.`,
        'Cambios después de aprobar: los cubre tu membresía. Sin membresía, se cobran aparte, y te digo el precio antes de hacerlos.',
      ]],
      ['5. Tu dominio es tuyo', [
        'Tú compras tu dominio (tu dirección en internet), en tu propia cuenta y a tu nombre. Te ayudo a hacerlo.',
      ]],
      ['6. Membresía mensual', [
        'Es opcional y mes a mes. No hay contrato largo.',
        `Para cancelar, avísame con ${R.cancelNoticeDays} días de anticipación.`,
        'Mientras tengas membresía, nosotros pagamos y cuidamos el hosting de tu página.',
      ]],
      ['7. Google y los anuncios', [
        'Google decide cuándo verifica tu perfil y en qué lugar aparece tu negocio. Nadie lo controla, y no garantizamos un lugar específico.',
        'El gasto en anuncios de Google lo pagas tú, directo a Google. El costo mensual de la app de CRM lo pagas tú, directo a ella.',
      ]],
      ['8. Referidos', [
        `Por cada negocio que nos mandes y que firme y pague cualquier servicio, te damos ${$(P.referralReward)}. Si no firma y paga, no hay pago.`,
      ]],
    ],
    sign: 'Firmas',
    signLines: ['Firma del cliente', `${C.owner}, ${C.brand}`],
    foot: `${C.brand} · ${C.phoneDisplay} · ${C.city}`,
  },
  en: {
    title: 'Service agreement',
    intro: `This agreement is between ${C.brand} (${C.owner}) and the client who signs below. It's simple on purpose: what we do, what it costs, and when it's paid.`,
    clientFields: ['Client name', 'Business name', 'Phone', 'Date'],
    s1: '1. What you are getting',
    s1note: 'Check what the client picks.',
    once: 'One-time payments', monthly: 'Monthly plans (optional)',
    items: [
      [`Website only`, `${$(al.webOneTime)}`],
      [`Google profile only`, `${$(al.googleOnly)}`],
      [`Starter: Website + Google (includes ${$(P.bundleDiscount)} discount)`, `${$(pk.arranque.setup)}`],
      [`Growth`, `${$(pk.crecimiento.setup)}`],
      [`Local Leader`, `${$(pk.dominio.setup)}`],
      [`Website with care (starting payment)`, `${$(al.webWithCare)}`],
      [`CRM setup`, `${$(al.crmSetup)}`],
    ],
    monthlyItems: [
      [`Care membership`, `${$(mb.cuidado)}/mo`],
      [`Growth membership`, `${$(mb.crecimiento)}/mo`],
      [`Leader membership`, `${$(mb.dominio)}/mo`],
      [`Website care`, `${$(al.webCareMonthly)}/mo`],
      [`Google profile care`, `${$(al.googleOnlyCare)}/mo`],
      [`Reviews`, `${$(al.reviewsMonthly)}/mo`],
    ],
    totals: ['One-time total', 'Monthly total'],
    sections: [
      ['2. No deposit. When you pay.', [
        'You pay nothing to start.',
        `You pay your one-time payments when your website is finished and you approve it. You have ${R.paymentDays} days after approving to pay.`,
        'If you only get the Google profile, you pay when the profile is created and sent to Google for verification.',
        `Payment methods: ${R.paymentMethods.en}.`,
        "Until you pay, your website doesn't go live on your domain.",
      ]],
      ['3. What you give us', [
        `Photos, logo (if you have one), services, cities you work in, and hours. Send them within ${R.clientInfoDays} days after signing.`,
        "If we don't get your info in time, the project pauses. You're not charged anything while it's paused.",
        'You confirm the photos and text you send are yours or that you have permission to use them.',
      ]],
      ['4. Changes before you approve', [
        `Includes ${R.revisionRounds} rounds of changes before you approve your website.`,
        'Changes after you approve: covered by your membership. Without a membership, they are billed separately, and I tell you the price first.',
      ]],
      ['5. Your domain is yours', [
        'You buy your domain (your internet address), in your own account and in your name. I help you do it.',
      ]],
      ['6. Monthly membership', [
        "It's optional and month to month. No long contract.",
        `To cancel, give me ${R.cancelNoticeDays} days' notice.`,
        'While you have a membership, we pay for and look after your website hosting.',
      ]],
      ['7. Google and ads', [
        'Google decides when it verifies your profile and where your business shows up. Nobody controls that, and we do not guarantee a specific position.',
        'You pay Google directly for ad spend. You pay the CRM app directly for its monthly cost.',
      ]],
      ['8. Referrals', [
        `For every business you send us that signs and pays for any service, you get ${$(P.referralReward)}. If they don't sign and pay, there's no payout.`,
      ]],
    ],
    sign: 'Signatures',
    signLines: ['Client signature', `${C.owner}, ${C.brand}`],
    foot: `${C.brand} · ${C.phoneDisplay} · ${C.city}`,
  },
};

export const agreementCss = `
*{box-sizing:border-box}
body{margin:0;background:#F5F5F7;color:#1D1D1F;font:15px/1.5 'Inter',system-ui,sans-serif}
.doc{max-width:820px;margin:24px auto;background:#fff;padding:48px 56px;border-radius:20px}
.top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;border-bottom:3px solid #0071E3;padding-bottom:16px;margin-bottom:20px}
.brand{font-weight:700;font-size:20px}.brand span{color:#0071E3}
h1{margin:0;font-size:30px;letter-spacing:-0.02em;line-height:1.1}
h2{font-size:17px;margin:22px 0 8px}
.intro{color:#3A3A3C}
.fields{display:grid;grid-template-columns:1fr 1fr;gap:14px 24px;margin:20px 0}
.ln{height:30px;border-bottom:1px solid #A1A1A6}
.lb{font-size:12px;color:#6E6E73;margin-top:4px}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.cols h3{font-size:14px;margin:4px 0 6px;color:#0066CC}
.item{display:flex;gap:10px;align-items:baseline;padding:5px 0;border-bottom:1px dashed #E5E5EA}
.box{width:14px;height:14px;border:1.5px solid #1D1D1F;border-radius:3px;flex:none;position:relative;top:2px}
.item .p{margin-left:auto;font-weight:600;white-space:nowrap}
.totals{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:14px}
.totals .lb{font-weight:600;color:#1D1D1F}
ul{margin:0;padding-left:20px}li{margin:3px 0}
.note{font-size:12px;color:#6E6E73;margin:0 0 6px}
.sign{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:8px}
.sign .ln{height:56px}
.foot{margin-top:28px;font-size:12px;color:#6E6E73;text-align:center}
.bar{max-width:820px;margin:24px auto 0;display:flex;gap:12px;justify-content:flex-end;padding:0 8px}
.bar button,.bar a{font:600 15px 'Inter',system-ui,sans-serif;border:0;border-radius:980px;padding:12px 22px;background:#0071E3;color:#fff;cursor:pointer;text-decoration:none}
.bar a{background:#fff;color:#0066CC;border:1px solid #D2D2D7}
@media (max-width:640px){.doc{padding:28px 20px;margin:12px;border-radius:14px}.fields,.cols,.totals,.sign{grid-template-columns:1fr}}
@page{size:letter;margin:0.5in}
@media print{body{background:#fff;font-size:11.5px}.doc{margin:0;padding:0;max-width:none;border-radius:0}.bar{display:none}h2{margin:14px 0 4px;break-after:avoid}.sign{break-inside:avoid}}
`;

export function agreementBody(lang, { switchHref, showBar = true } = {}) {
  const t = text[lang];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const item = ([n, p]) => `<div class="item"><span class="box"></span><span>${esc(n)}</span><span class="p">${esc(p)}</span></div>`;
  const line = (label) => `<div class="fld"><div class="ln"></div><div class="lb">${esc(label)}</div></div>`;
  return `
${showBar ? `<div class="bar"><a href="${switchHref}">${lang === 'es' ? 'English' : 'Español'}</a><button type="button" onclick="window.print()">${lang === 'es' ? 'Imprimir' : 'Print'}</button></div>` : ''}
<div class="doc">
  <div class="top"><div class="brand">Presencia<span> Digital</span></div><h1>${esc(t.title)}</h1></div>
  <p class="intro">${esc(t.intro)}</p>
  <div class="fields">${t.clientFields.map(line).join('')}</div>
  <h2>${esc(t.s1)}</h2>
  <p class="note">${esc(t.s1note)}</p>
  <div class="cols">
    <div><h3>${esc(t.once)}</h3>${t.items.map(item).join('')}</div>
    <div><h3>${esc(t.monthly)}</h3>${t.monthlyItems.map(item).join('')}</div>
  </div>
  <div class="totals">${t.totals.map(line).join('')}</div>
  ${t.sections.map(([h, lis]) => `<h2>${esc(h)}</h2><ul>${lis.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>`).join('')}
  <h2>${esc(t.sign)}</h2>
  <div class="sign">${t.signLines.map(line).join('')}</div>
  <div class="foot">${esc(t.foot)}</div>
</div>`;
}
