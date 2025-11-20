import React from 'react';

/**
 * API documentation page. It contains examples of making requests
 * to the ImageModify API and explains how to integrate with
 * Make.com. The examples include sample JSON bodies and the
 * expected response format.
 */
const Docs = () => {
  const example = `POST https://api.imagemodify.com/v1/edit
Headers:
  x-api-key: YOUR_API_KEY
  Content-Type: application/json
Body:
{
  "imageUrl": "https://example.com/product.jpg",
  "badge": {
    "shape": "rectangle",
    "color": "#6366f1",
    "text": "$19.99",
    "textColor": "#ffffff"
  },
  "textOverlay": {
    "header": "New!",
    "headerColor": "#6366f1",
    "footer": "Limited stock",
    "footerColor": "#6366f1",
    "position": "top-left"
  },
  "disclaimer": {
    "enabled": true,
    "text": "Prices may vary by region"
  }
}
Response:
{
  "imageUrl": "https://cdn.imagemodify.com/processed/abc123.jpg"
}`;
  return (
    <div className="max-w-4xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold text-gray-900">API Documentation</h1>
      <p className="mt-4 text-gray-600">
        Learn how to use the ImageModify API to edit your images. Below
        you’ll find authentication details and an example request and
        response.
      </p>
      <section className="mt-8">
        <h2 className="text-2xl font-semibold text-gray-900">Authentication</h2>
        <p className="mt-2 text-gray-600">
          Include your API key in the <code className="bg-gray-100 px-1 py-0.5 rounded">x-api-key</code> header on every request.
        </p>
        <pre className="mt-4 bg-gray-100 p-4 rounded text-sm overflow-auto">
{example}
        </pre>
      </section>
      <section className="mt-8">
        <h2 className="text-2xl font-semibold text-gray-900">Make.com Integration</h2>
        <p className="mt-2 text-gray-600">
          To use ImageModify in Make.com, add the ImageModify custom app to your scenario. Enter your API key and configure the fields. The edited image URL will be returned as the output of the module.
        </p>
      </section>
    </div>
  );
};

export default Docs;