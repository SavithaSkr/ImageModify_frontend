import React from 'react';

/**
 * Frequently asked questions component. Feel free to update the
 * questions and answers to reflect the specifics of your product.
 */
const faqs = [
  {
    question: 'What is ImageModify?',
    answer:
      'ImageModify is a developer‑first platform that lets you add badges, text overlays and disclaimer messages to your product images using a simple API.',
  },
  {
    question: 'How do I get an API key?',
    answer:
      'Sign up for a free account and visit your dashboard. Your API key will be displayed there. You can regenerate it at any time.',
  },
  {
    question: 'Can I use ImageModify with Make.com?',
    answer:
      'Absolutely! ImageModify is available as a custom app on Make.com. Connect using your API key and configure your modules directly in Make.com workflows.',
  },
  {
    question: 'Do you offer a free tier?',
    answer:
      'Yes. Our free tier includes 50 image edits per month so you can evaluate our service before upgrading.',
  },
];

const FAQ = () => (
  <section className="py-16 bg-white" id="faq">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-extrabold text-center text-gray-900">
        Frequently Asked Questions
      </h2>
      <div className="mt-12 space-y-8">
        {faqs.map(({ question, answer }) => (
          <div key={question} className="">
            <h3 className="text-xl font-semibold text-gray-900">{question}</h3>
            <p className="mt-2 text-gray-600">{answer}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;