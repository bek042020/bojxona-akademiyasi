/** All public amounts are in so‘m. Internal arithmetic uses integer tiyin. */
export const MAX_AMOUNT = 1_000_000_000_000;

export function parseAmount(input: string): number {
  const clean = input.trim().replace(/[\s\u00a0]/g, '').replace(',', '.');
  if (!clean) throw new Error('Barcha summa maydonlarini to‘ldiring. Nol bo‘lsa, 0 kiriting.');
  if (!/^\d+(?:\.\d{1,2})?$/.test(clean)) {
    throw new Error('Manfiy bo‘lmagan son kiriting. Kasr qismi ko‘pi bilan 2 raqamdan iborat bo‘lsin.');
  }
  const amount = Number(clean);
  toMinor(amount);
  return amount;
}

function toMinor(amount: number): number {
  if (!Number.isFinite(amount) || amount < 0 || amount > MAX_AMOUNT) {
    throw new Error('Summa 0 dan 1 000 000 000 000 so‘mgacha bo‘lishi kerak.');
  }
  const minor = Math.round(amount * 100);
  if (!Number.isSafeInteger(minor) || minor / 100 !== amount) {
    throw new Error('Summani ko‘pi bilan 2 kasr raqami bilan kiriting.');
  }
  return minor;
}

export function calculateExcess(paid: number, owed: number) {
  const p = toMinor(paid), o = toMinor(owed);
  return { paid, owed, excess: Math.max(p - o, 0) / 100, shortfall: Math.max(o - p, 0) / 100 };
}

export function checkBhmThreshold(excess: number, bhm: number) {
  const e = toMinor(excess), b = toMinor(bhm);
  if (b === 0) throw new Error('BHM qiymati noldan katta bo‘lishi kerak.');
  // Comparing integer minor units avoids rounding the inclusive 20% boundary.
  return { excess, bhm, threshold: b / 500, withinBoundary: e * 5 <= b, equalsBoundary: e * 5 === b };
}

export function calculateDebt(excess: number, debt: number, penalty: number, interest: number, consent: boolean) {
  const e = toMinor(excess);
  const total = toMinor(debt) + toMinor(penalty) + toMinor(interest);
  const covered = consent ? Math.min(e, total) : 0;
  return {
    excess, debt, penalty, interest, consent,
    totalDebt: total / 100,
    coveredDebt: covered / 100,
    refundableBalance: (e - covered) / 100,
    remainingDebt: (total - covered) / 100,
  };
}
