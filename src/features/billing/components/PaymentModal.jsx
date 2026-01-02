import React, { useState } from 'react';
import Modal from '../../../common/components/Modal';
import Button from '../../../common/components/Button';
import { CreditCard, Banknote, QrCode } from 'lucide-react';
import { formatCurrency } from '../../../common/utils/formatters';

const PaymentModal = ({ isOpen, onClose, total, onComplete }) => {
  const [method, setMethod] = useState('cash');

  const paymentMethods = [
    { id: 'cash', label: 'Cash', icon: <Banknote /> },
    { id: 'card', label: 'Card', icon: <CreditCard /> },
    { id: 'upi', label: 'UPI / QR', icon: <QrCode /> },
  ];

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Complete Payment"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Back</Button>
          <Button variant="success" onClick={() => onComplete(method)}>
            Confirm & Print Bill
          </Button>
        </>
      }
    >
      <div className="text-center mb-6">
        <p className="text-slate-500 text-sm uppercase tracking-widest">Total Payable</p>
        <h2 className="text-4xl font-black text-slate-900">{formatCurrency(total)}</h2>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {paymentMethods.map((pm) => (
          <button
            key={pm.id}
            onClick={() => setMethod(pm.id)}
            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
              method === pm.id 
              ? 'border-blue-600 bg-blue-50 text-blue-600' 
              : 'border-slate-100 bg-white text-slate-400 hover:border-slate-200'
            }`}
          >
            <span className="mb-2">{pm.icon}</span>
            <span className="text-xs font-bold uppercase">{pm.label}</span>
          </button>
        ))}
      </div>
      
      {method === 'cash' && (
        <div className="mt-6 p-4 bg-slate-50 rounded-lg">
          <Input label="Amount Received" type="number" placeholder="Enter cash amount" />
        </div>
      )}
    </Modal>
  );
};

export default PaymentModal;