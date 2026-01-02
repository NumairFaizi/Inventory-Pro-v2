import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../../common/utils/formatters';

const CartItem = ({ item, onUpdateQty, onRemove }) => {
  const subtotal = item.price * item.quantity;

  return (
    <div className="flex items-center justify-between p-4 mb-2 bg-white border border-slate-100 rounded-xl shadow-sm hover:border-blue-200 transition-colors">
      <div className="flex-1">
        <h4 className="font-semibold text-slate-800">{item.name}</h4>
        <p className="text-xs text-slate-500">SKU: {item.sku} | {formatCurrency(item.price)} per unit</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Quantity Controls */}
        <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
          <button 
            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
            className="p-2 hover:bg-slate-200 text-slate-600 transition-colors"
          >
            <Minus size={14} />
          </button>
          <span className="w-10 text-center text-sm font-bold text-slate-700">{item.quantity}</span>
          <button 
            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
            className="p-2 hover:bg-slate-200 text-slate-600 transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>

        {/* Subtotal & Delete */}
        <div className="w-24 text-right">
          <p className="font-bold text-slate-800">{formatCurrency(subtotal)}</p>
        </div>
        
        <button 
          onClick={() => onRemove(item.id)}
          className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;