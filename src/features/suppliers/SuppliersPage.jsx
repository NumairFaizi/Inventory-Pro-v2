import React, { useState } from 'react';
import SupplierStats from './components/SupplierStats';
import SupplierForm from './components/SupplierForm';
import PurchaseOrderModal from './components/PurchaseOrderModal';
import DataTable from '../../common/components/DataTable';
import Button from '../../common/components/Button';
import Modal from '../../common/components/Modal';
import Badge from '../../common/components/Badge';
import { useSupplierData } from './hooks/useSupplierData';
import { useReorderLogic } from './hooks/useReorderLogic';
import { API } from '../../core/api';
import { Plus, ShoppingCart, Truck, ExternalLink } from 'lucide-react';
import { useNotification } from '../../common/hooks/useNotification';

const SuppliersPage = () => {
  const { suppliers, isLoading, refresh } = useSupplierData();
  const { showNotification } = useNotification();
  
  // State for Modals
  const [isSupplierModalOpen, setIsSupplierModalOpen] = useState(false);
  const [isPOModalOpen, setIsPOModalOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);

  // Example data for reorder logic (In real app, fetch from useInventoryData)
  const { suggestions } = useReorderLogic([], suppliers); 

  const handleAddSupplier = async (data) => {
    const result = await API.suppliers.add(data);
    if (result.success) {
      showNotification("Supplier added successfully!", "success");
      setIsSupplierModalOpen(false);
      refresh();
    }
  };

  const columns = [
    { 
      header: 'Vendor Name', 
      accessor: 'name', 
      render: (val, row) => (
        <div>
          <div className="font-bold text-slate-800">{val}</div>
          <div className="text-xs text-slate-400">GST: {row.gstin || 'N/A'}</div>
        </div>
      )
    },
    { header: 'Contact', accessor: 'contactPerson' },
    { header: 'Payment Terms', accessor: 'paymentTerms', render: (val) => (
      <Badge label={val} variant="neutral" />
    )},
    { 
      header: 'Status', 
      accessor: 'active_orders', 
      render: (count) => (
        <Badge 
          label={count > 0 ? `${count} Active POs` : 'Idle'} 
          variant={count > 0 ? 'info' : 'neutral'} 
        />
      )
    },
    { 
      header: 'Actions', 
      render: (_, row) => (
        <div className="flex gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            icon={<ShoppingCart size={14}/>}
            onClick={() => { setSelectedSupplier(row); setIsPOModalOpen(true); }}
          >
            Order
          </Button>
          <Button variant="ghost" size="sm" icon={<ExternalLink size={14}/>}>Details</Button>
        </div>
      )
    }
  ];

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Truck className="text-blue-600" /> Supplier Directory
          </h1>
          <p className="text-slate-500">Manage vendors, procurement, and supply chain costs</p>
        </div>
        <Button variant="primary" icon={<Plus size={18}/>} onClick={() => setIsSupplierModalOpen(true)}>
          Add New Vendor
        </Button>
      </div>

      {/* Summary Cards */}
      <SupplierStats stats={{ total: suppliers.length, activeOrders: 3, pendingPay: 45000, avgLeadTime: 5 }} />

      {/* Reorder Suggestions (Actionable Insights) */}
      {suggestions.length > 0 && (
        <div className="mb-8 p-6 bg-white border border-blue-100 rounded-2xl shadow-sm">
          <h3 className="text-sm font-bold text-blue-800 uppercase tracking-wider mb-4">Stock Replenishment Required</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {suggestions.map((s, i) => (
              <div key={i} className="p-4 border border-blue-50 rounded-xl bg-blue-50/30 flex justify-between items-center">
                <div>
                  <p className="font-bold text-slate-800">{s.supplierName}</p>
                  <p className="text-xs text-blue-600">{s.items.length} items below threshold</p>
                </div>
                <Button variant="primary" size="sm" onClick={() => { setSelectedSupplier(s); setIsPOModalOpen(true); }}>
                  Restock
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
        <DataTable 
          columns={columns} 
          data={suppliers} 
          searchPlaceholder="Search vendors by name, GST, or contact..." 
        />
      </div>

      {/* Add Supplier Modal */}
      <Modal 
        isOpen={isSupplierModalOpen} 
        onClose={() => setIsSupplierModalOpen(false)} 
        title="Register New Vendor"
        size="lg"
      >
        <SupplierForm onSubmit={handleAddSupplier} />
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setIsSupplierModalOpen(false)}>Cancel</Button>
          <Button variant="primary" type="submit">Save Supplier</Button>
        </div>
      </Modal>

      {/* Purchase Order Modal */}
      <PurchaseOrderModal 
        isOpen={isPOModalOpen} 
        onClose={() => setIsPOModalOpen(false)} 
        supplier={selectedSupplier}
        onSave={(items) => {
          showNotification("Purchase Order Generated!", "success");
          setIsPOModalOpen(false);
        }}
      />
    </div>
  );
};

export default SuppliersPage;