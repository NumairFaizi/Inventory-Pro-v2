import React, { useEffect, useState } from 'react';
import { API } from '../../core/api';
import StatCard from './components/StatCard';
import StockPie from './components/StockPie';
import SalesBar from './components/SalesBar';
import { Package, TrendingUp, AlertTriangle, Layers } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    revenue: 0,
    uniqueProducts: 0,
    lowStock: 0,
    outOfStock: 0,
    salesData: [],
    stockHealth: []
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      // In production, these calls would be combined into one optimized SQLite query
      const data = await API.dashboard.getSummary();
      setStats(data);
    };
    fetchDashboardData();
  }, []);

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Business Overview</h1>
        <p className="text-slate-500">Welcome back. Here is what's happening today.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Revenue" value={stats.revenue} isCurrency icon={<TrendingUp size={20}/>} trend={12} />
        <StatCard title="Unique Products" value={stats.uniqueProducts} icon={<Package size={20}/>} />
        <StatCard title="Low Stock Items" value={stats.lowStock} icon={<AlertTriangle size={20}/>} />
        <StatCard title="Total Inventory" value={5420} icon={<Layers size={20}/>} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">Daily Sales Performance</h3>
          <SalesBar data={stats.salesData} />
        </div>

        {/* Stock Pie */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">Stock Health</h3>
          <StockPie data={stats.stockHealth} />
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm"><span className="text-slate-500">Perfect Stock</span> <span className="font-bold text-emerald-600">85%</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-500">Critical Reorder</span> <span className="font-bold text-rose-600">5%</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;