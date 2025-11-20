import React from 'react';
import PricingTable from '../components/PricingTable';

/**
 * Stand‑alone pricing page. It reuses the PricingTable component
 * and provides some additional context in the page header.
 */
const Pricing = () => (
  <div>
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Pricing Plans</h1>
        <p className="mt-4 text-lg text-gray-600">
          Choose a plan that fits your workflow. Upgrade or downgrade
          anytime.
        </p>
      </div>
    </section>
    <PricingTable />
  </div>
);

export default Pricing;