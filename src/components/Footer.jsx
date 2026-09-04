import React from 'react';
import { Link } from 'react-router-dom';
import { useCheckout } from '../context/CheckoutContext';

export default function Footer() {
  const { openCheckout } = useCheckout();

  return (
    <footer>
      <div className="footer-main">
        <div className="footer-brand">
          <img src="/assets/casinox-logo.png" alt="Casinox" />
          <p>Stainless strength.<br />Refined living.</p>
        </div>
        <div className="footer-links">
          <div>
            <span>Pages</span>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/product">Product</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <span>Help</span>
            <Link to="/#faq">FAQs</Link>
            <button className="link-button" type="button" onClick={() => openCheckout(1)}>
              Order Stand
            </button>
            <Link to="/contact">Customer Care</Link>
          </div>
          <div>
            <span>Connect</span>
            <Link to="/contact">Inquiries</Link>
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram placeholder">
              Instagram
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="Facebook placeholder">
              Facebook
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Casinox</span>
        <span>Premium stainless-steel homeware</span>
      </div>
    </footer>
  );
}
