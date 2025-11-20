import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { forgotPassword } from '../utils/api';

/**
 * Forgot password page. Users enter their email address and the
 * backend should send them a reset link. Feedback is provided
 * after submission.
 */
const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await forgotPassword(email);
      setMessage('Check your email for password reset instructions.');
    } catch (err) {
      setError(err.message || 'Could not send reset link.');
    }
  };

  return (
    <div className="max-w-md mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold text-center text-gray-900">Forgot Password</h1>
      {message && <div className="mt-4 text-green-600 text-center">{message}</div>}
      {error && <div className="mt-4 text-red-600 text-center">{error}</div>}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        <button
          type="submit"
          className="w-full py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
        >
          Send Reset Link
        </button>
      </form>
      <p className="mt-4 text-center text-sm">
        <Link to="/login" className="text-primary-600 hover:underline">
          Back to login
        </Link>
      </p>
    </div>
  );
};

export default ForgotPassword;