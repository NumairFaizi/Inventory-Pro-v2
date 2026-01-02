import React from 'react';
import Billing from '../features/billing/BillingPage';

const BillingPage = () => {
  // We keep this thin because BillingPage.jsx in features/
  // already handles its complex internal state.
  return (
    <div className="h-full animate-in zoom-in-95 duration-300">
      <Billing />
    </div>
  );
};

export default BillingPage;