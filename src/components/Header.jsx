import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const Header = () => {
  const { theme, toggleTheme, cartCount, setCartOpen, setCurrentPage } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const handleNavClick = (page, anchorId) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    
    if (anchorId) {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="header">
      <a href="#" className="logo" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
        Veloura.
      </a>

      <nav className={`navbar ${mobileMenuOpen ? 'active' : ''}`}>
        <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>Home</a>
        <a href="#clothes" onClick={(e) => { e.preventDefault(); handleNavClick('collection'); }}>Collection</a>
        <a href="#custom" onClick={(e) => { e.preventDefault(); handleNavClick('home', 'custom'); }}>Customization</a>
        <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('home', 'contact'); }}>Contact Us</a>
      </nav>

      <div className="nav-actions">
        {/* Premium Dark/Light theme toggler */}
        <button
          onClick={toggleTheme}
          className="icon-btn theme-toggle-btn"
          aria-label="Toggle Theme"
          title="Toggle Theme Mode"
        >
          {theme === 'dark' ? (
            <i className="ri-sun-line"></i>
          ) : (
            <i className="ri-moon-clear-line"></i>
          )}
        </button>

        {/* Shopping bag button with quantity bubble */}
        <button
          onClick={() => setCartOpen(true)}
          className="icon-btn"
          aria-label="Shopping Cart"
        >
          <i className="ri-shopping-bag-line"></i>
          {cartCount > 0 && <span>{cartCount}</span>}
        </button>

        {/* Responsive Mobile Drawer Menu Toggle */}
        <button
          onClick={toggleMobileMenu}
          className="menu-toggle"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? (
            <i className="ri-close-line" style={{ zIndex: 3500 }}></i>
          ) : (
            <i className="ri-menu-3-line"></i>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
