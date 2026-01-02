import React, { useState } from 'react';
import Modal from '../../../common/components/Modal';
import Button from '../../../common/components/Button';
import Input from '../../../common/components/Input';

const PurchaseOrderModal = ({ isOpen, onClose, supplier, onSave }) => {
  const [items, setItems] = useState([{ productId: '', qty: 1, cost: 0 }]);

  const addItem = () => setItems([...items, { productId: '', qty: 1, cost: 0 }]);

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={`Create PO: ${supplier?.name}`}
      size="lg"
      footer={<Button variant="primary" onClick={() => onSave(items)}>Generate PO</Button>}
    >
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="flex gap-3 items-end border-b pb-4 border-slate-100">
            <div className="flex-1">
              <label className="text-xs font-bold text-slate-400 uppercase">Product</label>
              <select className="w-full p-2 bg-slate-50 border rounded mt-1">
                <option>Select Product...</option>
                {/* Map available products here */}
              </select>
            </div>
            <div className="w-24">
              <Input label="Qty" type="number" value={item.qty} />
            </div>
            <div className="w-32">
              <Input label="Cost (₹)" type="number" value={item.cost} />
            </div>
          </div>
        ))}
        <Button variant="ghost" size="sm" onClick={addItem}>+ Add Another Item</Button>
      </div>
    </Modal>
  );
};

export default PurchaseOrderModal;