import React, { useId, useState } from 'react';
import { calculateLoan, validateLoan } from './emi.js';
import './calculator.css';

export default function LoanCalculator({ currency = 'INR', locale = 'en-IN' }) {
  const id = useId();
  const [values, setValues] = useState({ amount: '500000', rate: '10', years: '5', months: '0' });
  const loan = { amount: values.amount, rate: values.rate, months: Number(values.years) * 12 + Number(values.months) };
  const errors = validateLoan(loan);
  const validPart = (value, max) => value.trim() !== '' && Number.isInteger(Number(value)) && Number(value) >= 0 && Number(value) <= max;
  if (!validPart(values.years, 50)) errors.years = 'Enter whole years from 0 to 50.';
  if (!validPart(values.months, 11)) errors.months = 'Enter whole months from 0 to 11.';
  else if (errors.months && !errors.years) errors.months = 'Total tenure must be between 1 and 600 months.';
  const result = Object.keys(errors).length ? null : calculateLoan(loan);
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 2, minimumFractionDigits: 2 });
  const fields = [
    { key: 'amount', label: 'Loan amount', suffix: currency, min: 0, step: 'any' },
    { key: 'rate', label: 'Annual interest rate', suffix: '%', min: 0, max: 100, step: 'any' },
  ];
  return (
    <section className="emi-card" aria-labelledby={`${id}-title`}>
      <header className="emi-header">
        <span className="emi-eyebrow">Loan planner</span>
        <h1 id={`${id}-title`}>EMI calculator</h1>
        <p>Estimate your monthly payment and loan interest.</p>
      </header>
      <div className="emi-fields">
        {fields.map(({ key, label, suffix, min, max, step }) => (
          <div className="emi-field" key={key}>
            <label htmlFor={`${id}-${key}`}>{label}</label>
            <div className="emi-input-wrap">
              <input id={`${id}-${key}`} type="number" min={min} max={max} step={step}
                value={values[key]} aria-invalid={Boolean(errors[key])}
                aria-describedby={errors[key] ? `${id}-${key}-error` : undefined}
                onChange={(e) => setValues({ ...values, [key]: e.target.value })} />
              <span aria-hidden="true">{suffix}</span>
            </div>
            {errors[key] && <small id={`${id}-${key}-error`} className="emi-error">{errors[key]}</small>}
          </div>
        ))}
        <div className="emi-field">
          <fieldset className="emi-tenure">
            <legend>Tenure</legend>
            <div className="emi-tenure-grid">
              {[{ key: 'years', label: 'Years', max: 50 }, { key: 'months', label: 'Months', max: 11 }].map(({ key, label, max }) => (
                <div key={key}>
                  <label htmlFor={`${id}-${key}`}>{label}</label>
                  <div className="emi-input-wrap">
                    <input id={`${id}-${key}`} type="number" min="0" max={max} step="1"
                      value={values[key]} aria-invalid={Boolean(errors[key])}
                      aria-describedby={errors[key] ? `${id}-${key}-error` : undefined}
                      onChange={(e) => setValues({ ...values, [key]: e.target.value })} />
                  </div>
                  {errors[key] && <small id={`${id}-${key}-error`} className="emi-error">{errors[key]}</small>}
                </div>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
      <div className="emi-results" aria-live="polite" aria-atomic="true">
        {result ? <>
          <div className="emi-primary"><span>Monthly EMI</span><strong>{money.format(result.emi)}</strong></div>
          <div className="emi-totals">
            <div><span>Total interest</span><b>{money.format(result.interest)}</b></div>
            <div><span>Total repayment</span><b>{money.format(result.total)}</b></div>
          </div>
        </> : <p>Enter valid loan details to see your estimate.</p>}
      </div>
    </section>
  );
}
