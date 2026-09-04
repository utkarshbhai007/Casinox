import React, { createContext, useContext, useState } from 'react';
import CheckoutModal from '../components/CheckoutModal';

const CheckoutContext = createContext();

export function CheckoutProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialQty, setInitialQty] = useState(1);

  const openCheckout = (qty = 1) => {
    setInitialQty(Math.max(1, qty));
    setIsOpen(true);
  };

  const closeCheckout = () => {
    setIsOpen(false);
  };

  return (
    <CheckoutContext.Provider value={{ openCheckout, closeCheckout, isOpen }}>
      {children}
      <CheckoutModal isOpen={isOpen} onClose={closeCheckout} initialQty={initialQty} />
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error('useCheckout must be used within a CheckoutProvider');
  }
  return context;
}
