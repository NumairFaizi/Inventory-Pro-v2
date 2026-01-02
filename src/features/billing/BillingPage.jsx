import React, { useState, useMemo } from 'react';
import CartItem from './components/CartItem';
import CustomerInfo from './components/CustomerInfo';
import PaymentModal from './components/PaymentModal';
import Button from '../../common/components/Button';
import { API } from '../../core/api';
import useScanner from '../../common/hooks/useScanner';
import { useNotification } from '../../common/hooks/useNotification';
import { ShoppingCart, Trash2, CreditCard } from 'lucide-react';

const BillingPage = () => {
  const { showNotification } = useNotification();
  
  // 1. Local State
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    taxRate: 18, // Default GST
    discount: 0
  });
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  // 2. Calculations (Memoized for performance)
  const totals = useMemo(() => {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const taxAmount = (subtotal * (Number(customer.taxRate) / 100));
    const finalTotal = subtotal + taxAmount - Number(customer.discount);
    return { subtotal, taxAmount, finalTotal };
  }, [cart, customer]);

  // 3. Scanner Logic: Auto-adds item to cart
  useScanner(async (barcode) => {
    try {
      const product = await API.products.getBySKU(barcode);
      if (product) {
        addToCart(product);
        showNotification(`Added ${product.name}`, 'success');
      } else {
        showNotification("Product not found!", "danger");
      }
    } catch (err) {
      showNotification("Database error", "danger");
    }
  });

  // 4. Cart Handlers
  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, newQty) => {
    if (newQty < 1) return;
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: newQty } : item));
  };

  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // 5. Finalize Sale
  const handleCompleteSale = async (paymentMethod) => {
    const billData = {
      ...customer,
      items: cart,
      ...totals,
      paymentMethod,
      timestamp: new Date().toISOString()
    };

    const result = await API.sales.createInvoice(billData);
    if (result.success) {
      showNotification("Sale Completed & Stock Updated!", "success");
      setCart([]); // Clear cart
      setIsPaymentOpen(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-100">
      {/* Top Section: Customer Metadata */}
      <CustomerInfo 
        data={customer} 
        onChange={(key, val) => setCustomer(prev => ({ ...prev, [key]: val }))} 
      />

      <div className="flex flex-1 overflow-hidden p-6 gap-6">
        {/* Left Side: Cart Items List */}
        <div className="flex-[2] flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="font-bold text-slate-700 flex items-center gap-2">
              <ShoppingCart size={20} /> Current Order ({cart.length})
            </h2>
            <Button variant="ghost" size="sm" icon={<Trash2 size={16}/>} onClick={() => setCart([])}>
              Clear All
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {cart.length > 0 ? (
              cart.map(item => (
                <CartItem 
                  key={item.id} 
                  item={item} 
                  onUpdateQty={updateQuantity} 
                  onRemove={removeItem} 
                />
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <ShoppingCart size={48} className="mb-4 opacity-20" />
                <p>Cart is empty. Scan a barcode to start.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Summary & Checkout */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Order Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>₹{totals.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>GST ({customer.taxRate}%)</span>
                <span>₹{totals.taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-rose-500">
                <span>Discount</span>
                <span>- ₹{Number(customer.discount).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-2xl font-black text-slate-900 pt-4 border-t">
                <span>Total</span>
                <span>₹{totals.finalTotal.toFixed(2)}</span>
              </div>
            </div>
            
            <Button 
              className="w-full mt-6 py-4 text-lg" 
              variant="success" 
              disabled={cart.length === 0}
              icon={<CreditCard />}
              onClick={() => setIsPaymentOpen(true)}
            >
              Checkout
            </Button>
          </div>
        </div>
      </div>

      <PaymentModal 
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        total={totals.finalTotal}
        onComplete={handleCompleteSale}
      />
    </div>
  );
};

export default BillingPage;