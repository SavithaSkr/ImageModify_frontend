import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, logout } from "../utils/auth";

const Navbar = () => {
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="flex items-center justify-between h-16 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <Link to="/" className="text-xl font-bold text-primary-600">
          ImageModify
        </Link>
        {/* Desktop menu */}
        <div className="items-center hidden space-x-6 md:flex">
          <Link to="/pricing" className="text-gray-700 hover:text-primary-600">
            Pricing
          </Link>
          <Link to="/faq" className="text-gray-700 hover:text-primary-600">
            FAQ
          </Link>
          <Link to="/docs" className="text-gray-700 hover:text-primary-600">
            Docs
          </Link>
          {loggedIn ? (
            <>
              <Link
                to="/dashboard"
                className="text-gray-700 hover:text-primary-600"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="text-gray-700 hover:text-primary-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-700 hover:text-primary-600"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center px-4 py-2 ml-4 text-white rounded-md bg-primary-600 hover:bg-primary-700"
              >
                Get API Key
              </Link>
            </>
          )}
        </div>
        {/* Mobile menu trigger - optional to implement a hamburger menu */}
        <div className="md:hidden">
          {/* You could implement a hamburger menu here for mobile navigation */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
