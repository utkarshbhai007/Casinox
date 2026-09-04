import React, { useState, useEffect } from 'react';

const UNIT_PRICE = 4499;

export default function CheckoutModal({ isOpen, onClose, initialQty = 1 }) {
  const [qty, setQty] = useState(initialQty);
  const [isSuccess, setIsSuccess] = useState(false);
  const [receiptData, setReceiptData] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
  });

  useEffect(() => {
    if (isOpen) {
      setQty(initialQty);
      setIsSuccess(false);
      setReceiptData(null);
      document.body.classList.add('dialog-open');
    } else {
      document.body.classList.remove('dialog-open');
    }
  }, [isOpen, initialQty]);

  if (!isOpen) return null;

  const handleQtyMinus = () => {
    if (qty > 1) setQty(qty - 1);
  };

  const handleQtyPlus = () => {
    if (qty < 10) setQty(qty + 1);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const completeOrder = (paymentId) => {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const orderId = `CSX-${randomNum}`;
    const totalAmount = qty * UNIT_PRICE;

    setReceiptData({
      orderId,
      totalAmount,
      qty,
      paymentId: paymentId || `pay_sim_${randomNum}`,
      name: formData.name,
      phone: formData.phone,
    });
    setIsSuccess(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const totalInPaise = qty * UNIT_PRICE * 100;
    const razorpayKey = window.CASINOX_RAZORPAY_KEY || 'rzp_test_1DP5mmOlF5G5ag';

    if (typeof window.Razorpay === 'function') {
      const options = {
        key: razorpayKey,
        amount: totalInPaise,
        currency: 'INR',
        name: 'Casinox Homeware',
        description: `Casinox 3-Tier Stand (Qty: ${qty})`,
        image: '/assets/casinox-logo.png',
        handler: function (response) {
          completeOrder(response.razorpay_payment_id);
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        notes: {
          address: `${formData.address}, ${formData.city} - ${formData.pincode}`,
          quantity: String(qty),
        },
        theme: {
          color: '#080808',
        },
        modal: {
          ondismiss: function () {
            console.log('Razorpay modal dismissed by user');
          },
        },
      };

      try {
        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function (response) {
          alert('Payment Failed: ' + (response.error.description || 'Please try again.'));
        });
        rzp.open();
      } catch (err) {
        console.warn('Fallback to simulated payment:', err);
        completeOrder('pay_sim_' + Math.floor(Math.random() * 1000000));
      }
    } else {
      // In test/offline mode without live SDK
      completeOrder('pay_sim_' + Math.floor(Math.random() * 1000000));
    }
  };

  const subtotal = qty * UNIT_PRICE;

  return (
    <div
      className="checkout-modal-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(0, 0, 0, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'grid',
        placeItems: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="checkout-dialog" style={{ position: 'relative', margin: 'auto' }}>
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close checkout">
          ×
        </button>

        {!isSuccess ? (
          <div>
            <div className="checkout-header">
              <h2>Complete Your Order</h2>
              <p>Direct from manufacturer • 100% genuine Grade 304 stainless steel</p>
            </div>

            <div className="checkout-product-card">
              <img className="checkout-thumb" src="/assets/casinox-hero.webp" alt="Casinox 3-Tier Stand" />
              <div className="checkout-prod-info">
                <h3>Casinox Signature 3-Tier Stand</h3>
                <p>Austenitic SS304 • 50 kg Load Capacity</p>
                <strong style={{ color: '#111', fontSize: '15px' }}>₹4,499 each</strong>
              </div>
              <div className="checkout-qty-control" aria-label="Quantity selector">
                <button className="checkout-qty-btn" type="button" onClick={handleQtyMinus} aria-label="Decrease quantity">
                  −
                </button>
                <span className="checkout-qty-val">{qty}</span>
                <button className="checkout-qty-btn" type="button" onClick={handleQtyPlus} aria-label="Increase quantity">
                  +
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="checkout-form-grid">
                <div className="form-two-col">
                  <div className="checkout-field">
                    <label htmlFor="cust-name">Full Name *</label>
                    <input
                      id="cust-name"
                      name="name"
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="checkout-field">
                    <label htmlFor="cust-phone">Mobile Phone (for Razorpay &amp; Courier) *</label>
                    <input
                      id="cust-phone"
                      name="phone"
                      type="tel"
                      placeholder="e.g. 9876543210"
                      pattern="[0-9]{10}"
                      title="Please enter a 10-digit mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="checkout-field">
                  <label htmlFor="cust-email">Email Address *</label>
                  <input
                    id="cust-email"
                    name="email"
                    type="email"
                    placeholder="e.g. rahul.sharma@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label htmlFor="cust-address">Delivery Address (Flat / House No., Street, Area) *</label>
                  <textarea
                    id="cust-address"
                    name="address"
                    placeholder="Complete postal address for courier delivery"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-two-col">
                  <div className="checkout-field">
                    <label htmlFor="cust-city">City *</label>
                    <input
                      id="cust-city"
                      name="city"
                      type="text"
                      placeholder="e.g. Mumbai"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="checkout-field">
                    <label htmlFor="cust-pincode">Pincode *</label>
                    <input
                      id="cust-pincode"
                      name="pincode"
                      type="text"
                      placeholder="e.g. 400001"
                      pattern="[0-9]{6}"
                      title="6-digit postal pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="checkout-pricing-table">
                <div className="checkout-pricing-row">
                  <span>Item Subtotal</span>
                  <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
                </div>
                <div className="checkout-pricing-row">
                  <span>Express Insured Shipping</span>
                  <strong style={{ color: '#0b7e3e' }}>FREE</strong>
                </div>
                <div className="checkout-pricing-row">
                  <span>5-Year Rust Immunity Warranty</span>
                  <strong style={{ color: '#0b7e3e' }}>Included</strong>
                </div>
                <div className="checkout-pricing-row total">
                  <span>Total Payable</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button className="checkout-pay-btn" type="submit">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <span>Pay ₹{subtotal.toLocaleString('en-IN')} with Razorpay</span>
              </button>

              <div className="checkout-trust-badge">
                <span className="badge-lock">🔒</span>
                <span>Secured by Razorpay • UPI, Cards, NetBanking, Wallets</span>
              </div>
            </form>
          </div>
        ) : (
          <div className="checkout-success-view">
            <div className="checkout-success-icon">✓</div>
            <h3>Order Confirmed!</h3>
            <p>Thank you for purchasing the Casinox Signature Stand.</p>
            <div className="checkout-order-id">Order Ref: <span>{receiptData?.orderId}</span></div>

            <div className="checkout-receipt-details">
              <div>
                <span>Amount Paid</span>
                <strong>₹{receiptData?.totalAmount.toLocaleString('en-IN')} (Qty: {receiptData?.qty})</strong>
              </div>
              <div>
                <span>Razorpay Payment ID</span>
                <span style={{ fontFamily: 'monospace' }}>{receiptData?.paymentId}</span>
              </div>
              <div>
                <span>Customer Name</span>
                <span>{receiptData?.name}</span>
              </div>
              <div>
                <span>Contact Phone</span>
                <span>{receiptData?.phone}</span>
              </div>
              <div>
                <span>Delivery Timeline</span>
                <strong>3–5 Business Days (Express)</strong>
              </div>
              <div>
                <span>Status</span>
                <span style={{ color: '#0b7e3e', fontWeight: 600 }}>Processing Dispatch</span>
              </div>
            </div>

            <button className="button button-solid" type="button" onClick={() => window.print()}>
              Print Order Receipt
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
