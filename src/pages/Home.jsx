import React from 'react';
import PricingTable from '../components/PricingTable';
import FAQ from '../components/FAQ';

/**
 * Home page of the ImageModify SaaS. This page contains a hero
 * section, trust statement, explanation of how the service works,
 * pricing preview and FAQs. The design is inspired by modern
 * micro‑SaaS products such as FAL.ai and Peedief.
 */
const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-50 to-secondary-50 py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-extrabold text-gray-900">
            Modify your product images in seconds
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Add price tags, promotional badges and custom text overlays with a
            simple API. Perfect for affiliate marketers and automation
            workflows.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <a
              href="/signup"
              className="px-6 py-3 bg-primary-600 text-white rounded-md hover:bg-primary-700"
            >
              Get API Key
            </a>
            <a
              href="#pricing"
              className="px-6 py-3 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
            >
              View Pricing
            </a>
          </div>
        </div>
      </section>
      {/* Trust Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Trusted by developers worldwide
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Build image editing into your Make.com scenarios, Zapier flows and
            internal tools.
          </p>
        </div>
      </section>
      {/* How it Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900">How it works</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 flex items-center justify-center bg-primary-600 text-white rounded-full">
                1
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">
                Sign up & obtain key
              </h3>
                <p className="mt-2 text-gray-600">
                  Create an account in moments and generate your API key straight
                  from the dashboard.
                </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 flex items-center justify-center bg-primary-600 text-white rounded-full">
                2
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">
                Call our API
              </h3>
              <p className="mt-2 text-gray-600">
                Send your product image URL and overlay parameters to our API
                endpoint via REST or Make.com custom modules.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 flex items-center justify-center bg-primary-600 text-white rounded-full">
                3
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">
                Get results instantly
              </h3>
              <p className="mt-2 text-gray-600">
                Retrieve the edited image URL and display it anywhere — your
                website, email campaigns or dashboards.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Pricing and FAQ sections imported as components */}
      <PricingTable />
      <FAQ />
    </div>
  );
};

export default Home;