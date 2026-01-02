import React from 'react';
import Input from '../../../common/components/Input';
import { User, Mail, Percent, ReceiptText } from 'lucide-react';

const CustomerInfo = ({ data, onChange }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-5 bg-slate-50 border-b border-slate-200">
      <Input 
        label="Customer Name" 
        placeholder="Walk-in Customer"
        icon={<User size={16} />}
        value={data.name}
        onChange={(e) => onChange('name', e.target.value)}
      />
      <Input 
        label="Email Address" 
        placeholder="customer@email.com"
        icon={<Mail size={16} />}
        value={data.email}
        onChange={(e) => onChange('email', e.target.value)}
      />
      <Input 
        label="Tax (GST %)" 
        type="number"
        icon={<ReceiptText size={16} />}
        value={data.taxRate}
        onChange={(e) => onChange('taxRate', e.target.value)}
      />
      <Input 
        label="Discount (₹)" 
        type="number"
        icon={<Percent size={16} />}
        value={data.discount}
        onChange={(e) => onChange('discount', e.target.value)}
      />
    </div>
  );
};

export default CustomerInfo;