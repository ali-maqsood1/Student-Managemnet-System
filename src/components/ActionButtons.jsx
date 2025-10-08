import React from 'react';
import { useNavigate } from 'react-router-dom';

const ActionButtons = () => {
  const navigate = useNavigate();

  const buttons = [
    { icon: '👥', text: 'View Students', variant: 'primary', onClick: () => navigate('/students') },
    { icon: '➕', text: 'Add Student', variant: 'secondary', onClick: () => {} },
    { icon: '✏️', text: 'Edit Records', variant: 'primary', onClick: () => {} },
    { icon: '📊', text: 'View Reports', variant: 'secondary', onClick: () => {} },
    { icon: '⚙️', text: 'Settings', variant: 'primary', onClick: () => {} },
    { icon: '🔍', text: 'Search', variant: 'secondary', onClick: () => {} },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {buttons.map((button, index) => (
        <button
          key={index}
          onClick={button.onClick}
          className={`
            group relative overflow-hidden rounded-2xl p-6 text-left transition-all duration-300 transform hover:scale-105 hover:shadow-2xl
            ${button.variant === 'primary' 
              ? 'bg-gradient-to-br from-primary-green to-dark-green hover:from-light-green hover:to-primary-green' 
              : 'bg-card-bg border border-gray-800 hover:border-primary-green/50'}
          `}
        >
          <div className="flex items-center space-x-4">
            <span className="text-3xl transition-transform duration-300 group-hover:scale-110">
              {button.icon}
            </span>
            <span className="text-xl font-semibold text-white">
              {button.text}
            </span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
        </button>
      ))}
    </div>
  );
};

export default ActionButtons;