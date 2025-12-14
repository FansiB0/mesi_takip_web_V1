import React from 'react';

interface CardProps {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}

const Card: React.FC<CardProps> = ({ className = '', children, hover = true }) => {
  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-card shadow-card border border-gray-200 dark:border-gray-700 ${
        hover ? 'hover:shadow-lg dark:hover:shadow-dark transition-shadow duration-200' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
