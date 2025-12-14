import React from 'react';

interface PageContainerProps {
  className?: string;
  children: React.ReactNode;
}

const PageContainer: React.FC<PageContainerProps> = ({ 
  className = '', 
  children 
}) => {
  return (
    <div className={`max-w-7xl mx-auto ${className}`}>
      {children}
    </div>
  );
};

export default PageContainer;
