// app/component/Layout.tsx
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      {children}
    </div>
  );
};

export default Layout;