// src/components/Navbar.jsx

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  // A proper logout function that removes the token and redirects
  const handleLogout = () => {
    localStorage.removeItem("token"); // This key must match what you save on login
    navigate("/login");
  };

  return (
    <header className="w-full bg-white border-b border-green-200 px-6 py-4 flex justify-between items-center shadow-sm">
      <div className="flex items-center space-x-2">
        <img
          src="https://img.icons8.com/ios-filled/24/000000/forest.png"
          alt="logo"
        />
        <div className="text-2xl font-bold text-green-700">GreenTrack</div>
      </div>
      <nav className="space-x-6 text-sm sm:text-base">
        <Link to="/" className="text-green-800 hover:text-green-600">
          Home
        </Link>
        <Link
          to="/calculator"
          className="text-green-800 hover:text-green-600"
        >
          Calculator
        </Link>
        <button
          onClick={handleLogout}
          className="text-green-800 hover:text-green-600"
        >
          Logout
        </button>
      </nav>
    </header>
  );
}

export default Navbar;