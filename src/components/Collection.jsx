import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Essential Tee',
    price: 1499,
    image: 'images/tshirt.png',
    gridClass: 'small',
    category: 'Apparel',
    description: 'Premium heavyweight cotton tee designed for ultimate comfort and structural longevity. Featuring a relaxed drop-shoulder fit and custom wash finish.',
    colors: ['#111827', '#ffffff', '#dc2626'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'prod-2',
    name: 'Urban Hoodie',
    price: 2499,
    image: 'images/jacket.png',
    gridClass: 'tall',
    category: 'Apparel',
    description: 'Heavy organic cotton fleece pullover featuring a double-lined hood, premium ribbed details, and relaxed streetwear draping.',
    colors: ['#1e3a8a', '#111827', '#4b5563'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'prod-3',
    name: 'Velocity Runner',
    price: 3999,
    image: 'images/sneakers.png',
    gridClass: 'small',
    category: 'Footwear',
    description: 'High-performance futuristic sneakers featuring cushioned responsive midsoles, breathable knitted layout, and multi-surface grip treads.',
    colors: ['#ffffff', '#111827', '#fb923c'],
    sizes: ['7', '8', '9', '10'],
  },
  {
    id: 'prod-4',
    name: 'Urban Cap',
    price: 999,
    image: 'images/cap.png',
    gridClass: 'small',
    category: 'Accessories',
    description: 'Sleek low-profile baseball cap featuring six-panel structure, custom adjustable rear clasp, and embroidered aesthetic detailing.',
    colors: ['#111827', '#1e293b', '#b91c1c'],
    sizes: ['One Size'],
  },
  {
    id: 'prod-5',
    name: 'Urban Pack',
    price: 2799,
    image: 'images/backpack.png',
    gridClass: 'small',
    category: 'Accessories',
    description: 'High-capacity durable nylon canvas backpack with waterproof zipper covers, secure padded laptop sheath, and supportive shoulder straps.',
    colors: ['#1f2937', '#111827'],
    sizes: ['One Size'],
  },
  {
    id: 'prod-6',
    name: 'Cargo Fit',
    price: 2299,
    image: 'images/cargo.png',
    gridClass: 'wide',
    category: 'Apparel',
    description: 'Heavyweight ripstop cargo pants featuring adjustable leg ties, tactical utility multi-pockets, and structured street fit tailoring.',
    colors: ['#065f46', '#111827', '#78350f'],
    sizes: ['28', '30', '32', '34'],
  },
  {
    id: 'prod-7',
    name: 'Street Shorts',
    price: 1699,
    image: 'images/shorts.png',
    gridClass: 'small',
    category: 'Apparel',
    description: 'Relaxed fit lightweight drop-crotch mesh shorts featuring extra heavy drawstring ties, breathable side slit structure, and secure zipper pockets.',
    colors: ['#111827', '#e11d48'],
    sizes: ['S', 'M', 'L'],
  },
];

const Collection = () => {
  const {
    addToCart,
    setSelectedProduct,
    currentPage,
    setCurrentPage,
    cartCount,
    cartTotal,
    setCartOpen,
  } = useApp();

  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Apparel', 'Footwear', 'Accessories'];

  // Capped products for Home Page preview, showing all on collections page
  const baseProducts = currentPage === 'home'
    ? PRODUCTS.slice(0, 3) // Show first 3 preview items on Home Page
    : PRODUCTS;

  const filteredProducts = activeTab === 'All'
    ? baseProducts
    : baseProducts.filter(p => p.category === activeTab);

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product, 1, {
      color: product.colors[0],
      size: product.sizes[0],
    });
  };

  return (
    <section className="clothes" id="clothes">
      <div className="section-heading">
        <span>{currentPage === 'home' ? 'Our Collection' : 'Catalog Library'}</span>
        <h2>{currentPage === 'home' ? 'Crafted For Presence' : 'All Collections'}</h2>
        {currentPage === 'collection' && (
          <p style={{ color: 'var(--text-muted)', marginTop: '0.8rem', textAlign: 'center' }}>
            Click "+" to add directly to your bag, or click a card to view options.
          </p>
        )}
      </div>

      {/* Premium filtering tabs */}
      <div className="filter-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`filter-tab ${tab === activeTab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="clothes-grid">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className={`cloth-card ${currentPage === 'home' ? product.gridClass : 'small'}`} // Clean even grid on catalog page!
            onClick={() => setSelectedProduct(product)}
            style={{ position: 'relative' }}
          >
            {/* Quick add + button in top right of cards (Active everywhere, particularly collections) */}
            <button
              className="quick-add-btn"
              onClick={(e) => handleAddToCart(e, product)}
              title="Add instantly to bag"
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent)',
                border: 'none',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 10,
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)',
                transition: 'var(--transition)',
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'var(--accent-hover)';
                e.target.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'var(--accent)';
                e.target.style.transform = 'scale(1)';
              }}
            >
              <i className="ri-add-line" style={{ pointerEvents: 'none', fontSize: '1.2rem' }}></i>
            </button>

            <img src={product.image} alt={product.name} />

            <div className="cloth-overlay">
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button onClick={(e) => handleAddToCart(e, product)}>
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Button to go to all collections on Home Page */}
      {currentPage === 'home' && (
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <button
            onClick={() => {
              setCurrentPage('collection');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="btn"
          >
            See All Collections <i className="ri-arrow-right-line" style={{ marginLeft: '6px' }}></i>
          </button>
        </div>
      )}

      {/* Persistent sticky floating view cart widget */}
      {cartCount > 0 && (
        <div
          className="view-cart-float-btn"
          onClick={() => setCartOpen(true)}
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            backgroundColor: 'var(--accent)',
            color: '#fff',
            padding: '0.9rem 1.8rem',
            borderRadius: '999px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            boxShadow: 'var(--shadow), var(--glow)',
            border: '1px solid hsla(0, 0%, 100%, 0.15)',
            cursor: 'pointer',
            zIndex: 1000,
            fontWeight: 'bold',
            transition: 'var(--transition)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = 'var(--shadow), 0 0 25px hsla(0, 78%, 55%, 0.35)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'var(--shadow), var(--glow)';
          }}
        >
          <i className="ri-shopping-bag-line" style={{ fontSize: '1.2rem' }}></i>
          <span>View Cart ({cartCount}) • ₹{cartTotal.toLocaleString('en-IN')}</span>
        </div>
      )}
    </section>
  );
};

export default Collection;
