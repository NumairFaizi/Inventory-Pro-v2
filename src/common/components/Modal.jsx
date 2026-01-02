import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react'; 
import Button from './Button';

const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  footer, 
  size = 'md' 
}) => {
  
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    // Prevent scrolling on the body when modal is open
    if (isOpen) document.body.style.overflow = 'hidden';
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-[95vw]'
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-x-hidden overflow-y-auto outline-none">
      {/* Backdrop - Darker and Blurrier */}
      <div 
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity animate-in fade-in duration-300" 
        onClick={onClose} 
      />

      {/* Modal Container with Outer Glow */}
      <div className={`relative w-full ${sizes[size]} mx-auto transition-all transform animate-in zoom-in-95 duration-200`}>
        
        {/* THE GLOW EFFECT */}
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-b from-blue-500/20 to-purple-500/20 blur-2xl pointer-events-none" />

        <div className="relative flex flex-col w-full bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl outline-none">
          
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-slate-800">
            <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
            <button 
              onClick={onClose}
              className="p-1.5 ml-auto transition-colors rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="relative p-6 flex-auto max-h-[70vh] overflow-y-auto text-slate-300">
            {children}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-5 border-t border-slate-800 bg-slate-900/50 rounded-b-2xl">
            {footer ? footer : (
              <>
                <Button variant="ghost" onClick={onClose}>Cancel</Button>
                <Button variant="primary" onClick={() => console.log('Submit')}>Confirm Action</Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;