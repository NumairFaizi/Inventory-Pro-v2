import React from 'react';
import { formatCurrency } from '../../../common/utils/formatters';

const StatCard = ({ title, value, icon, trend, isCurrency = false }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900 mt-1">
          {isCurrency ? formatCurrency(value) : value.toLocaleString('en-IN')}
        </h3>
        {trend && (
          <p className={`text-xs mt-2 font-medium ${trend > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% <span className="text-slate-400 font-normal">vs last month</span>
          </p>
        )}
      </div>
      <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
        {icon}
      </div>
    </div>
  );
};

export default StatCard;