import React from 'react';

const Footer = () => {
  return (
    <footer className="text-center mt-16 py-6 border-t border-gray-800">
      <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="text-gray-400 text-sm">
          © 2025 Student Management System. All rights reserved.
        </div>
        <div className="text-primary-green font-mono text-sm border border-primary-green/20 px-4 py-2 rounded-full bg-primary-green/10">
          Created by Ali Maqsood
        </div>
      </div>
    </footer>
  );
};

export default Footer;