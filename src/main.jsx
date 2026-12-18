import React from 'react';
import { createRoot } from 'react-dom/client';
import LoanCalculator from './LoanCalculator.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode><main className="emi-page"><LoanCalculator /></main></React.StrictMode>
);
