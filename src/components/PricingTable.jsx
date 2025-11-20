import React from 'react';

/**
 * A pricing table component showing the available subscription plans.
 * Each plan includes a name, price, description, features and call‑to‑action.
 */
const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'Ideal for testing and hobby projects.',
    features: [
      '50 image edits / month',
      'Community support',
      'Standard processing',
      'Usage analytics',
    ],
    cta: 'Start Free',
  },
  {
    name: 'Starter',
    price: '$9/mo',
    description: 'Designed for individual creators.',
    features: [
      '500 image edits / month',
      'Email support',
      'Standard processing',
      'Usage analytics',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Pro',
    price: '$29/mo',
    description: 'Great for small teams and growing projects.',
    features: [
      '2,000 image edits / month',
      'Priority support',
      'Fast processing',
      'Usage analytics',
    ],
    cta: 'Choose Plan',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Unlimited scalability and dedicated support.',
    features: [
      'Unlimited image edits',
      'Dedicated support',
      'Fastest processing',
      'Advanced analytics',
    ],
    cta: 'Contact Sales',
  },
];

const PricingTable = () => (
  <section className="py-16 bg-gray-50" id="pricing">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-gray-900">Simple, transparent pricing</h2>
      <p className="mt-4 text-lg text-gray-600">
        Start free and upgrade as your business grows.
      </p>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="bg-white rounded-lg shadow-lg p-6 flex flex-col hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
            <p className="mt-2 text-3xl font-bold text-primary-600">{plan.price}</p>
            <p className="mt-2 text-gray-600">{plan.description}</p>
            <ul className="mt-4 space-y-2 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center text-gray-600">
                  <span className="mr-2 text-primary-600">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className="mt-6 inline-flex items-center justify-center px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700">
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PricingTable;