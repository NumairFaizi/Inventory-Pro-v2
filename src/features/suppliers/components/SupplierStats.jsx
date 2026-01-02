import React from 'react';
import StatCard from '../../dashboard/components/StatCard';
import { Truck, Clock, CreditCard, AlertCircle } from 'lucide-react';

const SupplierStats = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <StatCard title="Total Vendors" value={stats.total} icon={<Truck size={20}/>} />
      <StatCard title="Active POs" value={stats.activeOrders} icon={<Clock size={20}/>} />
      <StatCard title="Pending Payments" value={stats.pendingPay} isCurrency icon={<CreditCard size={20}/>} />
      <StatCard title="Lead Time (Avg)" value={`${stats.avgLeadTime} Days`} icon={<AlertCircle size={20}/>} />
    </div>
  );
};

export default SupplierStats;