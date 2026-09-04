import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      document.body.classList.toggle('menu-open', next);
      return next;
    });
  };

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.classList.remove('menu-open');
  };

  return (
    <>
      <header className="site-header" id="top">
        <Link to="/" className="brand" aria-label="Casinox home" onClick={closeMenu}>
          <img src="/assets/casinox-logo.png" alt="Casinox" />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
          <NavLink to="/product" className={({ isActive }) => (isActive ? 'active' : '')}>
            Product
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
            Contact
          </NavLink>
        </nav>

        <div className="header-actions">
          <button
            className="menu-button"
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <div className="mobile-menu" id="mobile-menu" hidden={!menuOpen}>
        <nav aria-label="Mobile navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMenu}>
            Home <span>↗</span>
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMenu}>
            About <span>↗</span>
          </NavLink>
          <NavLink to="/product" className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMenu}>
            Product <span>↗</span>
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMenu}>
            Contact <span>↗</span>
          </NavLink>
        </nav>
      </div>
    </>
  );
}
