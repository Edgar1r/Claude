// ─────────────────────────────────────────────────────────────
// Every price on the site comes from this file.
// Change a number here, rebuild, and it changes everywhere:
// package cards, membership cards, comparison box, quote calculator.
// ─────────────────────────────────────────────────────────────
export const pricing = {
  packages: {
    arranque:    { setup: 497,  membership: 'cuidado' },
    crecimiento: { setup: 797,  membership: 'crecimiento' },
    dominio:     { setup: 1297, membership: 'dominio' },
  },
  memberships: {
    cuidado:     49,
    crecimiento: 99,
    dominio:     199,
  },
  alacarte: {
    googleOnly:        200, // one-time
    googleOnlyCare:     49, // optional monthly
    webWithCare:       297, // one-time, plus webCareMonthly
    webCareMonthly:     39,
    webOneTime:        397, // one-time, no maintenance
    reviewsMonthly:     79,
    crmSetup:          149,
  },
  agencyRange: { low: 500, high: 1500 },
};

export const money = (n) => '$' + n.toLocaleString('en-US');
