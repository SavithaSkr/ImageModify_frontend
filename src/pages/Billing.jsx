import React from 'react';

/**
 * Billing page. This page is intended to show subscription
 * information and host an embedded Stripe customer portal. In a
 * production build you would fetch the Stripe portal link from the
 * backend and embed it in an iframe. Here we provide a placeholder
 * explaining the intent.
 */
const Billing = () => {
  return (
    <div className="max-w-3xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold text-gray-900">Billing</h1>
      <p className="mt-4 text-gray-600">
        Manage your subscription plan and payment methods.
      </p>
      <div className="mt-8 bg-white shadow rounded p-6">
        <p className="text-gray-600">
          This page will embed the Stripe customer portal to allow you to
          update payment methods, view invoices and manage your plan. To
          implement this, create an API endpoint that returns a Stripe
          portal session URL and redirect or embed it here.
        </p>
      </div>
    </div>
  );
};

export default Billing;