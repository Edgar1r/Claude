// ─────────────────────────────────────────────────────────────
// The business rules printed in the client agreement.
// These are YOUR decisions. The defaults below are starting points:
// change any number, rebuild, and the agreement updates.
// ─────────────────────────────────────────────────────────────
export const terms = {
  // Days the client has to pay after approving their finished website.
  paymentDays: 3,

  // Rounds of changes included before the client approves.
  revisionRounds: 2,

  // Days the client has to send photos and info after signing.
  // If they don't, the project pauses (no charge, nothing lost).
  clientInfoDays: 14,

  // Notice needed to cancel a monthly membership.
  cancelNoticeDays: 30,

  // Ways you accept payment, shown on the agreement.
  paymentMethods: { es: 'Zelle, efectivo, cheque o tarjeta', en: 'Zelle, cash, check or card' },
};
