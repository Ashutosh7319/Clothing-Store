import React from 'react';
import { useApp } from '../context/AppContext';

const CartDrawer = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    removeFromCart,
    updateQuantity,
    cartTotal,
    setCheckoutOpen,
  } = useApp();

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('cart-drawer-overlay')) {
      setCartOpen(false);
    }
  };

  // Financial Mathematics
  const gst = Math.round(cartTotal * 0.18);
  const deliveryFee = cartTotal >= 2000 || cartTotal === 0 ? 0 : 99;
  const grandTotal = cartTotal + gst + deliveryFee;

  const handleCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true); // Triggers our new interactive checkout modal sandbox!
  };

  return (
    <>
      {/* Background blur overlay */}
      <div
        className={`cart-drawer-overlay ${cartOpen ? 'open' : ''}`}
        onClick={handleOverlayClick}
      ></div>

      {/* Slide-out Cart Drawer */}
      <div className={`cart-drawer ${cartOpen ? 'open' : ''}`}>
        <div className="cart-drawer-header">
          <h2>Your Bag</h2>
          <button
            className="cart-close-btn"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart drawer"
          >
            <i className="ri-close-line"></i>
          </button>
        </div>

        {/* Scrollable items column */}
        <div className="cart-items-container">
          {cart.length === 0 ? (
            <div className="cart-empty-message">
              <i className="ri-shopping-bag-3-line"></i>
              <p>Your bag is currently empty.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.id}-${item.customKey}`} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />

                <div className="cart-item-details">
                  <div>
                    <h3 className="cart-item-title">{item.name}</h3>

                    {/* Display customizations details (colors, size, texts) */}
                    {item.customization && (
                      <p className="cart-item-desc">
                        Size: {item.customization.size} 
                        {item.customization.text && ` | Text: "${item.customization.text}"`}
                        {item.customization.color && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', marginLeft: '6px' }}>
                            | Color:
                            <span 
                              style={{ 
                                display: 'inline-block', 
                                width: '10px', 
                                height: '10px', 
                                borderRadius: '50%', 
                                backgroundColor: item.customization.color,
                                border: '1px solid rgba(255,255,255,0.2)' 
                              }}
                            ></span>
                          </span>
                        )}
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '0.4rem' }}>
                    <div className="cart-qty-selector">
                      <button
                        className="cart-qty-btn"
                        onClick={() => updateQuantity(item.id, item.customKey, -1)}
                      >
                        <i className="ri-subtract-line"></i>
                      </button>
                      <span className="cart-qty-value">{item.quantity}</span>
                      <button
                        className="cart-qty-btn"
                        onClick={() => updateQuantity(item.id, item.customKey, 1)}
                      >
                        <i className="ri-add-line"></i>
                      </button>
                    </div>

                    <div className="cart-item-price">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>

                {/* Remove button */}
                <button
                  className="cart-item-remove"
                  onClick={() => removeFromCart(item.id, item.customKey)}
                  aria-label="Remove item"
                >
                  <i className="ri-delete-bin-line"></i>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cart.length > 0 && (
          <div className="cart-drawer-footer" style={{ padding: '1.2rem 1.8rem 1.8rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.2rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>GST (18%)</span>
                <span>₹{gst.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Delivery Charge</span>
                <span style={{ color: deliveryFee === 0 ? '#10b981' : 'var(--text-muted)', fontWeight: deliveryFee === 0 ? '600' : 'normal' }}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              {deliveryFee > 0 && (
                <div style={{ fontSize: '0.75rem', color: 'var(--accent)', textAlign: 'right', marginTop: '-2px' }}>
                  Add ₹{(2000 - cartTotal).toLocaleString('en-IN')} more for FREE delivery!
                </div>
              )}
              <div style={{ borderTop: '1px dashed var(--border)', margin: '0.4rem 0' }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: '700' }}>
                <span>Total Amount</span>
                <span style={{ color: 'var(--accent)' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button className="checkout-btn" onClick={handleCheckout}>
              Order Now
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
