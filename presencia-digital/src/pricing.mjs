// ─────────────────────────────────────────────────────────────
// Every price on the site comes from this file.
// Change a number here, rebuild, and it changes everywhere:
// package cards, membership cards, comparison box, quote calculator.
// ─────────────────────────────────────────────────────────────
const alacarte = {
  googleOnly:        200, // one-time
  googleOnlyCare:     49, // optional monthly
  webWithCare:       297, // one-time, plus webCareMonthly
  webCareMonthly:     39,
  webOneTime:        397, // one-time, no maintenance
  reviewsMonthly:     49,
  crmSetup:          149,
};

// Website + Google profile together get this much off.
const bundleDiscount = 100;

export const pricing = {
  alacarte,
  bundleDiscount,
  // Paid to whoever refers a business that signs and pays for any service.
  referralReward: 100,
  packages: {
    // Arranque IS the website + Google bundle: $397 + $200 - $100 = $497.
    arranque:    { setup: alacarte.webOneTime + alacarte.googleOnly - bundleDiscount, membership: 'cuidado' },
    crecimiento: { setup: 797,  membership: 'crecimiento' },
    dominio:     { setup: 1297, membership: 'dominio' },
  },
  memberships: {
    cuidado:     49,
    crecimiento: 99,
    dominio:     199,
  },
  // Typical starting prices at US agencies, shown crossed out next to ours. Keep these conservative.
  agency: { webOnce: 1500, googleOnly: 400, arranque: 1900, crecimiento: 2500, dominio: 3500, cuidado: 150, crecimientoMem: 300, dominioMem: 500 },
  agencyRange: { low: 500, high: 1500 },
};

export const money = (n) => '$' + n.toLocaleString('en-US');
