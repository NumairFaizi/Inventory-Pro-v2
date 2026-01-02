import React, { useState, useEffect } from 'react';
import DataTable from '../../common/components/DataTable';
import CategoryFilter from './components/CategoryFilter';
import ProductForm from './components/ProductForm';
import Modal from '../../common/components/Modal';
import Button from '../../common/components/Button';
import Badge from '../../common/components/Badge';
import { API } from '../../core/api';
import { Plus, Download } from 'lucide-react';

const InventoryPage = () => {
  const [products, setProducts] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => { loadProducts(); }, []);

  const loadProducts = async () => {
    const data = await API.products.getAll();
    setProducts(data);
  };

  const columns = [
    { header: 'Product', accessor: 'name', render: (val, row) => (
      <div>
        <div className="font-bold text-slate-800">{val}</div>
        <div className="text-xs text-slate-400">{row.sku}</div>
      </div>
    )},
    { header: 'Category', accessor: 'category' },
    { header: 'Price', accessor: 'price', render: (val) => `₹${val.toLocaleString('en-IN')}` },
    { header: 'Stock', accessor: 'quantity', render: (val, row) => (
      <Badge 
        label={`${val} Units`} 
        variant={val <= 0 ? 'danger' : val <= row.minThreshold ? 'warning' : 'success'} 
        dot 
      />
    )},
    { header: 'Actions', render: (_, row) => (
      <Button variant="ghost" size="sm" onClick={() => console.log('Edit', row.id)}>Edit</Button>
    )}
  ];

  const filteredProducts = selectedCat 
    ? products.filter(p => p.category === selectedCat) 
    : products;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Inventory Management</h1>
          <p className="text-slate-500 text-sm">Track and manage your stock levels</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" icon={<Download size={18}/>}>Export CSV</Button>
          <Button variant="primary" icon={<Plus size={18}/>} onClick={() => setIsModalOpen(true)}>
            Add Product
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <CategoryFilter 
          categories={['Electronics', 'Groceries', 'Furniture']} 
          selectedCategory={selectedCat} 
          onSelect={setSelectedCat} 
        />
      </div>

      <DataTable columns={columns} data={filteredProducts} />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Add New Inventory Item"
        size="lg"
      >
        <ProductForm onSubmit={async (data) => {
          await API.products.add(data);
          setIsModalOpen(false);
          loadProducts();
        }} />
      </Modal>
    </div>
  );
};

export default InventoryPage;