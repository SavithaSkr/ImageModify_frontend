import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Simple footer component providing navigational links and
 * copyright information. Adjust the content to suit your brand
 * messaging and link structure. Ensure that the year updates
 * automatically.
 */
const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-gray-100 py-8 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">ImageModify</h3>
            <p className="mt-2 text-gray-600 max-w-xs">
              Transform your product images with overlays and text via our API‑first platform.
            </p>
          </div>
          <div className="flex space-x-6">
            <Link to="/pricing" className="text-gray-600 hover:text-primary-600">Pricing</Link>
            <Link to="/faq" className="text-gray-600 hover:text-primary-600">FAQ</Link>
            <Link to="/docs" className="text-gray-600 hover:text-primary-600">Docs</Link>
            <Link to="/terms" className="text-gray-600 hover:text-primary-600">Terms</Link>
            <Link to="/privacy" className="text-gray-600 hover:text-primary-600">Privacy</Link>
          </div>
        </div>
        <div className="mt-6 text-sm text-gray-500">
          © {year} ImageModify. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;