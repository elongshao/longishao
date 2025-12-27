import React from 'react';

interface BadgeProps {
  weight: 'F1' | 'F2' | 'F3';
}

export const Badge: React.FC<BadgeProps> = ({ weight }) => {
  let colorClass = '';
  switch (weight) {
    case 'F3':
      colorClass = 'bg-red-100 text-red-700 border-red-200';
      break;
    case 'F2':
      colorClass = 'bg-orange-100 text-orange-700 border-orange-200';
      break;
    case 'F1':
      colorClass = 'bg-blue-100 text-blue-700 border-blue-200';
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass}`}>
      {weight}
    </span>
  );
};