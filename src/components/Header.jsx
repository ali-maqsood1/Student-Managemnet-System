import React from 'react';

const Header = () => {
  return (
    <header className="text-center mb-12">
      <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-green to-light-green glow-green">
        Student Management System
      </h1>
      <div className="w-24 h-1 bg-gradient-to-r from-primary-green to-light-green mx-auto mt-4 rounded-full"></div>
    </header>
  );
};

export default Header;