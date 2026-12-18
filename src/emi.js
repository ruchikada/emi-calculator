export function validateLoan({ amount, rate, months }) {
  const errors = {};
  const numeric = (value) => String(value).trim() !== '' && Number.isFinite(Number(value));
  if (!numeric(amount) || Number(amount) <= 0 || Number(amount) > 1e12)
    errors.amount = 'Enter an amount above 0 and at most 1 trillion.';
  if (!numeric(rate) || Number(rate) < 0 || Number(rate) > 100)
    errors.rate = 'Enter an annual rate from 0 to 100%.';
  if (!numeric(months) || !Number.isInteger(Number(months)) || Number(months) < 1 || Number(months) > 600)
    errors.months = 'Enter a whole number of months from 1 to 600.';
  return errors;
}

export function calculateLoan(input) {
  if (Object.keys(validateLoan(input)).length) throw new RangeError('Invalid loan inputs');
  const principal = Number(input.amount);
  const months = Number(input.months);
  const r = Number(input.rate) / 1200;
  // expm1/log1p keep the denominator accurate for very small rates.
  const emi = r === 0 ? principal / months : principal * r / -Math.expm1(-months * Math.log1p(r));
  const total = emi * months;
  return { emi, total, interest: Math.max(0, total - principal) };
}
