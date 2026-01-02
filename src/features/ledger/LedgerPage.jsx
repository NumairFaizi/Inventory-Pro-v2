import React, { useState, useEffect, useMemo } from 'react';
import DataTable from '../../common/components/DataTable';
import Button from '../../common/components/Button';
import StatCard from '../dashboard/components/StatCard';
import { API } from '../../core/api';
import { exportToCSV } from './utils/ExportReport';
import { useNotification } from '../../common/hooks/useNotification';
import { FileDown, RefreshCcw, Database } from 'lucide-react';

const LedgerPage = () => {
  const [bills, setBills] = useState([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const { showNotification } = useNotification();

  useEffect(() => { loadLedger(); }, []);

  const loadLedger = async () => {
    const data = await API.sales.getHistory();
    setBills(data);
  };

  // Calculate totals for the StatCards
  const summary = useMemo(() => {
    return bills.reduce((acc, bill) => ({
      totalSales: acc.totalSales + bill.finalTotal,
      totalTax: acc.totalTax + bill.taxAmount,
      totalDiscount: acc.totalDiscount + (Number(bill.discount) || 0)
    }), { totalSales: 0, totalTax: 0, totalDiscount: 0 });
  }, [bills]);

  const handleBackup = async () => {
    setIsSyncing(true);
    const success = await exportToCSV(bills);
    if (success) {
      showNotification("Ledger backup saved successfully!", "success");
    }
    setIsSyncing(false);
  };

  const columns = [
    { header: 'Date', accessor: 'timestamp', render: (val) => new Date(val).toLocaleDateString('en-IN') },
    { header: 'Customer', accessor: 'customerName' },
    { header: 'Payment', accessor: 'paymentMethod', render: (val) => (
      <span className="uppercase text-[10px] font-bold px-2 py-0.5 bg-slate-100 rounded text-slate-600">
        {val}
      </span>
    )},
    { header: 'Subtotal', accessor: 'subtotal', render: (val) => `₹${val.toFixed(2)}` },
    { header: 'Tax (GST)', accessor: 'taxAmount', render: (val) => `₹${val.toFixed(2)}` },
    { header: 'Total Amount', accessor: 'finalTotal', render: (val) => (
      <span className="font-bold text-slate-900">₹{val.toLocaleString('en-IN')}</span>
    )},
  ];

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Sales Ledger & Backup</h1>
          <p className="text-slate-500">Review financial records and export sales data</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" icon={<RefreshCcw size={18}/>} onClick={loadLedger}>
            Refresh
          </Button>
          <Button 
            variant="primary" 
            icon={<Database size={18}/>} 
            onClick={handleBackup}
            isLoading={isSyncing}
          >
            Run Sales Backup
          </Button>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Total Revenue (Gross)" value={summary.totalSales} isCurrency icon={<FileDown />} />
        <StatCard title="Total GST Collected" value={summary.totalTax} isCurrency icon={<FileDown />} />
        <StatCard title="Total Discounts Given" value={summary.totalDiscount} isCurrency icon={<FileDown />} />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
        <DataTable 
          columns={columns} 
          data={bills} 
          searchPlaceholder="Search by customer or bill ID..." 
        />
      </div>
    </div>
  );
};

export default LedgerPage;