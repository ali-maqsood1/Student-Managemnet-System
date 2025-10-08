import React from 'react';

const WelcomeSection = () => {
  return (
    <div className="text-center mb-16">
      <div className="bg-card-bg/50 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-gray-800 shadow-2xl shadow-primary-green/10">
        <div className="mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-green to-dark-green rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-green/20">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l9-5m-9 5v9" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 glow-green-sm">
            Welcome to the Student Management System
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Streamline your academic operations with our powerful and intuitive management platform
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800">
            <div className="text-primary-green text-2xl mb-2">📚</div>
            <h3 className="text-white font-semibold mb-2">Student Records</h3>
            <p className="text-gray-400 text-sm">Manage student information efficiently</p>
          </div>
          
          <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800">
            <div className="text-primary-green text-2xl mb-2">🎓</div>
            <h3 className="text-white font-semibold mb-2">Academic Tracking</h3>
            <p className="text-gray-400 text-sm">Monitor academic progress and performance</p>
          </div>
          
          <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800">
            <div className="text-primary-green text-2xl mb-2">⚡</div>
            <h3 className="text-white font-semibold mb-2">Quick Access</h3>
            <p className="text-gray-400 text-sm">Fast and easy access to all features</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;