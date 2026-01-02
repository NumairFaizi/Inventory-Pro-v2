import React, { useState } from 'react';
import Input from '../../../common/components/Input';
import Button from '../../../common/components/Button';

const ProductForm = ({ initialData, onSubmit, suppliers = [] }) => {
  const [form, setForm] = useState(initialData || {
    sku: '',
    name: '',
    category: '',
    price: 0,
    quantity: 0,
    minThreshold: 5,
    supplierId: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}>
      <div className="grid grid-cols-2 gap-4">
        <Input label="SKU / Barcode" name="sku" value={form.sku} onChange={handleChange} placeholder="e.g. ITEM-001" required />
        <Input label="Product Name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Wireless Mouse" required />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Category</label>
          <select 
            name="category" 
            value={form.category} 
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            <option value="">Select Category</option>
            <option value="Electronics">Electronics</option>
            <option value="Groceries">Groceries</option>
            <option value="Furniture">Furniture</option>
          </select>
        </div>
        
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Supplier</label>
          <select 
            name="supplierId" 
            value={form.supplierId} 
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            <option value="">Link to Supplier</option>
            {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Input label="Selling Price (₹)" type="number" name="price" value={form.price} onChange={handleChange} />
        <Input label="Initial Qty" type="number" name="quantity" value={form.quantity} onChange={handleChange} />
        <Input label="Reorder Point" type="number" name="minThreshold" value={form.minThreshold} onChange={handleChange} helperText="Low stock alert level" />
      </div>
    </form>
  );
};

export default ProductForm;