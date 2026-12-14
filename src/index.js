/** Structural checksum only; does not verify identity or registration. */
export function isCedula(value) {
  if (typeof value !== 'string' || !/^\d{10}$/.test(value)) return false;
  const province = Number(value.slice(0, 2));
  if (!((province >= 1 && province <= 24) || province === 30) || Number(value[2]) > 5) return false;
  const sum = [...value.slice(0, 9)].reduce((total, digit, i) => {
    const n = Number(digit) * (i % 2 === 0 ? 2 : 1);
    return total + (n > 9 ? n - 9 : n);
  }, 0);
  return (10 - sum % 10) % 10 === Number(value[9]);
}
/** Natural-person RUC only; legal entities are not supported yet. */
export function isNaturalPersonRuc(value) {
  return typeof value === 'string' && /^\d{13}$/.test(value) &&
    isCedula(value.slice(0, 10)) && value.slice(10) === '001';
}
/** Normalize Ecuadorian mobile numbers to E.164; no ownership verification. */
export function normalizeMobile(value) {
  if (typeof value !== 'string') return null;
  const clean = value.replace(/[\s()-]/g, '');
  if (/^09\d{8}$/.test(clean)) return '+593' + clean.slice(1);
  if (/^\+5939\d{8}$/.test(clean)) return clean;
  return null;
}
export function formatUSD(amount) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) throw new TypeError('Expected a finite number');
  return new Intl.NumberFormat('es-EC', {style:'currency', currency:'USD'}).format(amount);
}
