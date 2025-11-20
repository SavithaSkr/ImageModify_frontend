import React, { useState } from 'react';

/**
 * Displays the user's API key with options to show/hide, copy and
 * regenerate it. The component accepts the key and a regenerate
 * callback as props. When hidden, all but the last four characters
 * are obscured with asterisks.
 */
const ApiKeyCard = ({ apiKey, onRegenerate }) => {
  const [reveal, setReveal] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    // Provide basic feedback. In a real application you might
    // integrate a toast notification here.
    alert('API key copied to clipboard');
  };

  // Obscure all characters except the last 4 when hidden
  const displayKey = reveal ? apiKey : apiKey.replace(/.(?=.{4})/g, '*');

  return (
    <div className="bg-white shadow rounded p-6">
      <h3 className="text-lg font-semibold text-gray-900">Your API Key</h3>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-2 font-mono text-sm bg-gray-100 px-4 py-2 rounded select-all break-all">
          {displayKey}
        </span>
        <button
          onClick={() => setReveal((prev) => !prev)}
          className="text-primary-600 underline text-sm"
        >
          {reveal ? 'Hide' : 'Show'}
        </button>
        <button onClick={handleCopy} className="text-primary-600 underline text-sm">
          Copy
        </button>
      </div>
      <button
        onClick={onRegenerate}
        className="mt-4 inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
      >
        Regenerate Key
      </button>
    </div>
  );
};

export default ApiKeyCard;