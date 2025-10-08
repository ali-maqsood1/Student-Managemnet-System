import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <nav className={`${
      isDarkMode 
        ? 'bg-gradient-to-r from-dark-bg via-card-bg to-dark-bg border-b border-gray-800' 
        : 'bg-gradient-to-r from-gray-100 via-white to-gray-100 border-b border-gray-300'
    } transition-all duration-300`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand Name */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-green to-dark-green rounded-lg flex items-center justify-center">
            </div>
            <span className={`text-xl font-bold ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              StudentManager
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary-green text-white shadow-lg shadow-primary-green/20 transform scale-105' 
                    : isDarkMode 
                      ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                }`
              }
            >
              Home
            </NavLink>
            
            <NavLink 
              to="/students" 
              className={({ isActive }) => 
                `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary-green text-gray-500 shadow-lg shadow-primary-green/20 transform scale-105' 
                    : isDarkMode 
                      ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                }`
              }
            >
              Students
            </NavLink>
            
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary-green text-gray-500 shadow-lg shadow-primary-green/20 transform scale-105' 
                    : isDarkMode 
                      ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                }`
              }
            >
              About
            </NavLink>

            {/* Extra Contact Link */}
            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                `px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary-green text-gray-500 shadow-lg shadow-primary-green/20 transform scale-105' 
                    : isDarkMode 
                      ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                }`
              }
            >
              Contact
            </NavLink>
          </div>

          {/* Dark/Light Mode Toggle */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-all duration-200 ${
                isDarkMode 
                  ? 'bg-gray-800 text-yellow-300 hover:bg-gray-700' 
                  : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
              }`}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>

            {/* Mobile menu button (basic version) */}
            <button className="md:hidden p-2 rounded-lg bg-gray-800 text-white">
              <span>☰</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Links */}
        <div className="md:hidden pb-4">
          <div className="flex flex-col space-y-2">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary-green text-gray-300 shadow-lg shadow-primary-green/20' 
                    : isDarkMode 
                      ? 'text-gray-200 hover:text-white hover:bg-gray-800' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                }`
              }
            >
              Home
            </NavLink>
            
            <NavLink 
              to="/students" 
              className={({ isActive }) => 
                `px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary-green text-white shadow-lg shadow-primary-green/20' 
                    : isDarkMode 
                      ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                }`
              }
            >
              Students
            </NavLink>
            
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                `px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary-green text-white shadow-lg shadow-primary-green/20' 
                    : isDarkMode 
                      ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                }`
              }
            >
              About
            </NavLink>

            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                `px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary-green text-white shadow-lg shadow-primary-green/20' 
                    : isDarkMode 
                      ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                }`
              }
            >
              Contact
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;