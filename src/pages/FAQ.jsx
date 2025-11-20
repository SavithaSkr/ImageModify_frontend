import React from 'react';
import FAQComponent from '../components/FAQ';

/**
 * Frequently asked questions page. Wraps the FAQ component in an
 * outer container and provides a header.
 */
const FAQ = () => (
  <div className="py-16">
    <div className="max-w-7xl mx-auto px-4">
      <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">
        Frequently Asked Questions
      </h1>
      <FAQComponent />
    </div>
  </div>
);

export default FAQ;