# Loan EMI calculator

[View deployed project](https://emi-calculator-livid-zeta.vercel.app/)

A small React calculator for fixed-rate, monthly amortizing loans. It validates the principal, annual percentage rate and tenure, and displays the estimated EMI, total interest and total repayment.

## Run locally

Use Node.js 18 or newer.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Run `npm run build` for a production build.

## Use the component

```jsx
import LoanCalculator from './src/LoanCalculator.jsx';

<LoanCalculator currency="USD" locale="en-US" />
```

Defaults are INR and `en-IN`. Enter tenure in separate years and months fields. Months range from 0 to 11 and the combined tenure must be 1 to 600 months. The calculation assumes a fixed annual rate divided into monthly periods, payments at month end, and no fees. A zero rate is supported. Displayed values are rounded to two decimal places; actual lender schedules may differ.
