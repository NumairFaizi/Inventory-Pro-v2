import React, { useState } from 'react';
import Input from '../../../common/components/Input';
import Button from '../../../common/components/Button';

const SupplierForm = ({ initialData, onSubmit }) => {
  const [form, setForm] = useState(initialData || {
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    gstin: '',
    paymentTerms: 'Net 30'
  });

  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}>
      <Input label="Vendor Business Name" name="name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
      
      <div className="grid grid-cols-2 gap-4">
        <Input label="Contact Person" name="contactPerson" value={form.contactPerson} onChange={(e) => setForm({...form, contactPerson: e.target.value})} />
        <Input label="GSTIN" placeholder="22AAAAA0000A1Z5" name="gstin" value={form.gstin} onChange={(e) => setForm({...form, gstin: e.target.value})} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
        <Input label="Phone" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-slate-700">Payment Terms</label>
        <select 
          className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          value={form.paymentTerms}
          onChange={(e) => setForm({...form, paymentTerms: e.target.value})}
        >
          <option value="Immediate">Immediate / Cash</option>
          <option value="Net 15">Net 15 Days</option>
          <option value="Net 30">Net 30 Days</option>
          <option value="Net 60">Net 60 Days</option>
        </select>
      </div>
    </form>
  );
};

export default SupplierForm;