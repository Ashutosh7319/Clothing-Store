import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const ProductModal = () => {
  const { selectedProduct, setSelectedProduct, addToCart } = useApp();
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Sync state values when product changes
  useEffect(() => {
    if (selectedProduct) {
      setSelectedColor(selectedProduct.colors[0]);
      setSelectedSize(selectedProduct.sizes[0]);
      setQuantity(1);
    }
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  const handleClose = () => {
    setSelectedProduct(null);
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      handleClose();
    }
  };

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity, {
      color: selectedColor,
      size: selectedSize,
    });
    handleClose();
  };

  const adjustQty = (amount) => {
    setQuantity((prev) => Math.max(1, prev + amount));
  };

  return (
    <div className="modal-overlay show" onClick={handleOverlayClick}>
      <div className="modal-container">
        <button className="modal-close-btn" onClick={handleClose} aria-label="Close details">
          <i className="ri-close-line"></i>
        </button>

        <div className="quickview-grid">
          {/* Left panel: high-res photo */}
          <div className="quickview-image-container">
            <img src={selectedProduct.image} alt={selectedProduct.name} />
          </div>

          {/* Right panel: details workshop */}
          <div className="quickview-content">
            <span className="hero-category" style={{ fontSize: '0.8rem' }}>
              {selectedProduct.category}
            </span>
            <h2 className="quickview-title">{selectedProduct.name}</h2>
            <div className="quickview-price">₹{selectedProduct.price}</div>
            <p className="quickview-desc">{selectedProduct.description}</p>

            {/* Colors picker */}
            <div className="customizer-option-group">
              <div className="quickview-option-label">Select Color</div>
              <div className="customizer-color-swatches">
                {selectedProduct.colors.map((color) => (
                  <div
                    key={color}
                    className={`customizer-swatch ${selectedColor === color ? 'active' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                  ></div>
                ))}
              </div>
            </div>

            {/* Sizes picker */}
            <div className="customizer-option-group" style={{ marginTop: '1.2rem' }}>
              <div className="quickview-option-label">Select Size</div>
              <div className="quickview-sizes">
                {selectedProduct.sizes.map((size) => (
                  <button
                    key={size}
                    className={`quickview-size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity selector and Cart integration */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '1rem' }}>
              <div className="cart-qty-selector" style={{ margin: 0, padding: '0.2rem' }}>
                <button className="cart-qty-btn" onClick={() => adjustQty(-1)}>
                  <i className="ri-subtract-line"></i>
                </button>
                <span className="cart-qty-value" style={{ fontSize: '1rem', minWidth: '24px', textAlign: 'center' }}>
                  {quantity}
                </span>
                <button className="cart-qty-btn" onClick={() => adjustQty(1)}>
                  <i className="ri-add-line"></i>
                </button>
              </div>

              <button className="btn" style={{ flex: 1, padding: '0.85rem' }} onClick={handleAddToCart}>
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
