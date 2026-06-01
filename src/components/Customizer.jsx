import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const CUSTOM_ITEMS = [
  {
    id: 'custom-tee',
    name: 'Custom T-Shirt',
    price: 799,
    image: 'images/print-tshirt.png',
    tags: ['Print', 'Color', 'Fabric'],
    colors: ['#dc2626', '#1e3b8a', '#111827', '#059669', '#d97706'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'custom-hoodie',
    name: 'Custom Hoodie',
    price: 1499,
    image: 'images/print-hoodie.png',
    tags: ['Print', 'Embroidery', 'Fabric'],
    colors: ['#111827', '#dc2626', '#4b5563', '#1e3a8a'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'custom-dress',
    name: 'Custom Dress',
    price: 1999,
    image: 'images/custom-dress.png',
    tags: ['Fit', 'Color', 'Design'],
    colors: ['#e11d48', '#8b5cf6', '#ec4899', '#ffffff'],
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'custom-sneaker',
    name: 'Custom Sneakers',
    price: 2999,
    image: 'images/custom-shoe.png',
    tags: ['Sole', 'Color', 'Material'],
    colors: ['#ffffff', '#111827', '#dc2626', '#eab308'],
    sizes: ['7', '8', '9', '10'],
  },
  {
    id: 'custom-jacket',
    name: 'Custom Jacket',
    price: 2499,
    image: 'images/custom-jacket.png',
    tags: ['Fit', 'Fabric', 'Style'],
    colors: ['#0f172a', '#1e293b', '#78350f', '#065f46'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'custom-bag',
    name: 'Custom Backpack',
    price: 1799,
    image: 'images/custom-bag.png',
    tags: ['Size', 'Material', 'Design'],
    colors: ['#111827', '#4b5563', '#0369a1', '#166534'],
    sizes: ['Standard', 'Large'],
  },
];

const Customizer = () => {
  const { customizingProduct, setCustomizingProduct, addToCart } = useApp();

  // Workshop customization options state
  const [activeColor, setActiveColor] = useState('');
  const [activeSize, setActiveSize] = useState('');
  const [badgeText, setBadgeText] = useState('Design.in');
  const [graphicStyle, setGraphicStyle] = useState('Classic');

  useEffect(() => {
    if (customizingProduct) {
      setActiveColor(customizingProduct.colors[0]);
      setActiveSize(customizingProduct.sizes[0]);
      setBadgeText('Design.in');
      setGraphicStyle('Classic');
    }
  }, [customizingProduct]);

  const handleClose = () => {
    setCustomizingProduct(null);
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      handleClose();
    }
  };

  const handleCustomOrder = () => {
    // Package fully customized details
    const customConfig = {
      color: activeColor,
      size: activeSize,
      text: badgeText,
      badge: graphicStyle,
    };

    addToCart(
      {
        id: customizingProduct.id,
        name: `Customized ${customizingProduct.name.replace('Custom ', '')}`,
        price: customizingProduct.price,
        image: customizingProduct.image,
      },
      1,
      customConfig
    );
    handleClose();
  };

  // Convert hex color to descriptive name or styles
  const getColorFilter = () => {
    switch (activeColor) {
      case '#dc2626': return 'hue-rotate(0deg) saturate(1)';
      case '#1e3b8a': return 'hue-rotate(220deg) saturate(1.2) brightness(0.9)';
      case '#111827': return 'contrast(1.3) brightness(0.4)';
      case '#059669': return 'hue-rotate(130deg) saturate(0.9)';
      case '#d97706': return 'hue-rotate(40deg) saturate(1.1)';
      case '#e11d48': return 'hue-rotate(340deg) saturate(1.1)';
      case '#8b5cf6': return 'hue-rotate(260deg) saturate(1)';
      case '#ec4899': return 'hue-rotate(310deg) saturate(1)';
      case '#ffffff': return 'brightness(1.5) contrast(0.85)';
      case '#eab308': return 'hue-rotate(50deg) saturate(1.4)';
      case '#0f172a': return 'contrast(1.2) brightness(0.3) saturate(0.2)';
      case '#1e293b': return 'contrast(1.1) brightness(0.5)';
      case '#78350f': return 'hue-rotate(25deg) brightness(0.6) saturate(0.8)';
      case '#065f46': return 'hue-rotate(145deg) brightness(0.5) saturate(0.8)';
      case '#4b5563': return 'contrast(0.9) brightness(0.7)';
      case '#0369a1': return 'hue-rotate(200deg) brightness(0.7)';
      case '#166534': return 'hue-rotate(120deg) brightness(0.6)';
      default: return 'none';
    }
  };

  return (
    <section className="customization" id="custom">
      <div className="section-heading">
        <span>Customization</span>
        <h2>Design Your Style</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.8rem' }}>
          Personalized fashion crafted exactly the way you want.
        </p>
      </div>

      <div className="custom-grid">
        {CUSTOM_ITEMS.map((item) => (
          <div key={item.id} className="custom-card">
            <img src={item.image} alt={item.name} />
            <div className="custom-info">
              <h3>{item.name}</h3>
              <p className="price">Starting ₹{item.price}</p>
              <div className="tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <button onClick={() => setCustomizingProduct(item)}>
                Customize Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Visual customizer modal backdrop */}
      {customizingProduct && (
        <div className="modal-overlay show" onClick={handleOverlayClick}>
          <div className="modal-container" style={{ maxWidth: '850px' }}>
            <button className="modal-close-btn" onClick={handleClose} aria-label="Close Customizer">
              <i className="ri-close-line"></i>
            </button>

            <div className="customizer-grid">
              {/* Left panel: Visual interactive designer mockup */}
              <div className="customizer-mockup-panel">
                <div
                  className="glow"
                  style={{
                    backgroundColor: activeColor,
                    opacity: 0.15,
                    width: '280px',
                    height: '280px',
                  }}
                ></div>

                {/* Main dynamic item image */}
                <img
                  src={customizingProduct.image}
                  alt="Custom Workspace Mockup"
                  className="customizer-base-image"
                  style={{ filter: getColorFilter() }}
                />

                {/* Dynamic Real-time Text Overlay (Signature Font) */}
                {badgeText && (
                  <div className="customizer-text-overlay">
                    {badgeText}
                  </div>
                )}
              </div>

              {/* Right panel: Customizer workshop settings */}
              <div className="customizer-workshop">
                <span className="hero-category" style={{ fontSize: '0.8rem' }}>
                  Custom Lab
                </span>
                <h2 className="customizer-title">{customizingProduct.name}</h2>
                <div className="customizer-price">₹{customizingProduct.price}</div>

                {/* Option 1: Color swatch selector */}
                <div className="customizer-option-group">
                  <div className="quickview-option-label">Select Base Color</div>
                  <div className="customizer-color-swatches">
                    {customizingProduct.colors.map((color) => (
                      <div
                        key={color}
                        className={`customizer-swatch ${activeColor === color ? 'active' : ''}`}
                        style={{ backgroundColor: color }}
                        onClick={() => setActiveColor(color)}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* Option 2: Custom Text input (Wow element!) */}
                <div className="customizer-option-group" style={{ marginTop: '1.2rem' }}>
                  <div className="quickview-option-label">Personalized Embroidery Text</div>
                  <input
                    type="text"
                    className="customizer-input-field"
                    value={badgeText}
                    onChange={(e) => setBadgeText(e.target.value.substring(0, 16))}
                    placeholder="Enter text (max 16 chars)"
                  />
                </div>

                {/* Option 3: Size Selection */}
                <div className="customizer-option-group" style={{ marginTop: '1.2rem' }}>
                  <div className="quickview-option-label">Select Fit Size</div>
                  <div className="quickview-sizes">
                    {customizingProduct.sizes.map((size) => (
                      <button
                        key={size}
                        className={`quickview-size-btn ${activeSize === size ? 'active' : ''}`}
                        onClick={() => setActiveSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Checkout/Add to Cart Button */}
                <button
                  className="btn"
                  style={{ width: '100%', marginTop: '1.5rem', padding: '1rem' }}
                  onClick={handleCustomOrder}
                >
                  Order Customized Gear
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Customizer;
