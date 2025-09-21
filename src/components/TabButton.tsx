import React from 'react';

interface TabButtonProps {
  icon: string;
  isActive: boolean;
  onClick: () => void;
}

export const TabButton: React.FC<TabButtonProps> = ({ icon, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        px-3 py-2 rounded-t-lg transition-all duration-200
        ${isActive 
          ? 'bg-sky-main text-white border-b-2 border-sky-main' 
          : 'bg-white text-gray-600 hover:bg-sky-lighter hover:text-gray-800'
        }
      `}
      type="button"
    >
      <span className="text-xl">{icon}</span>
    </button>
  );
};