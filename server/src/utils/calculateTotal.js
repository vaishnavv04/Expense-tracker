export const calcTotalWithTax = (amount, taxRate) => {
  const a = Number(amount);
  const t = Number(taxRate);
  if (!Number.isFinite(a) || !Number.isFinite(t)) throw new Error("Invalid amount or taxRate");
  return +(a + (a * t) / 100).toFixed(2);
};
