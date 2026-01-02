import React from 'react';
import Dashboard from '../features/dashboard/Dashboard';

const DashboardPage = () => {
  // In a professional app, you can handle high-level 
  // date range filtering here (Today, Week, Month)
  return (
    <div className="animate-in fade-in duration-500">
      <Dashboard />
    </div>
  );
};

export default DashboardPage;