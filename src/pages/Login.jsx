import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import GoogleButton from "../components/GoogleButton";
import { login } from "../utils/api";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  // ⭐ CATCH GOOGLE REDIRECT TOKEN
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (token) {
      console.log("Google OAuth token received:", token);
      localStorage.setItem("token", token);
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(email, password);

      // ⭐ FIX: backend returns access_token
      localStorage.setItem("token", res.access_token);

      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="max-w-md px-4 py-16 mx-auto">
      <h1 className="text-3xl font-bold text-center text-gray-900">Log in</h1>

      {error && <div className="mt-4 text-center text-red-600">{error}</div>}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 text-white rounded-md bg-primary-600"
        >
          Log in
        </button>

        {/* ⭐ GOOGLE LOGIN BUTTON */}
        <GoogleButton text="Continue with Google" />
      </form>

      <p className="mt-4 text-sm text-center text-gray-600">
        Don’t have an account?{" "}
        <Link to="/signup" className="text-primary-600 hover:underline">
          Sign up
        </Link>
      </p>

      <p className="mt-2 text-sm text-center">
        <Link
          to="/forgot-password"
          className="text-primary-600 hover:underline"
        >
          Forgot password?
        </Link>
      </p>
    </div>
  );
};

export default Login;
