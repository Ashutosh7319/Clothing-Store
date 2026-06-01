import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const CheckoutModal = () => {
  const {
    cart,
    clearCart,
    cartTotal,
    checkoutOpen,
    setCheckoutOpen,
    completedOrder,
    setCompletedOrder,
  } = useApp();

  const [step, setStep] = useState(1); // 1: Shipping Details, 2: Payment Mode
  const [shippingDetails, setShippingDetails] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pinCode: '',
  });

  const [paymentMode, setPaymentMode] = useState('UPI'); // UPI or COD
  const [upiId, setUpiId] = useState('');
  const [upiVerified, setUpiVerified] = useState(false);
  const [upiVerifying, setUpiVerifying] = useState(false);
  const [simulatingSuccess, setSimulatingSuccess] = useState(false);

  // Financial Mathematics
  const gst = Math.round(cartTotal * 0.18);
  const deliveryFee = cartTotal >= 2000 || cartTotal === 0 ? 0 : 99;
  const grandTotal = cartTotal + gst + deliveryFee;

  useEffect(() => {
    if (checkoutOpen) {
      setStep(1);
      setShippingDetails({
        name: '',
        phone: '',
        address: '',
        city: '',
        pinCode: '',
      });
      setPaymentMode('UPI');
      setUpiId('');
      setUpiVerified(false);
      setSimulatingSuccess(false);
    }
  }, [checkoutOpen]);

  if (!checkoutOpen && !completedOrder) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleOverlayClick = (e) => {
    // Only close if order is NOT completed yet
    if (!completedOrder && e.target.classList.contains('modal-overlay')) {
      setCheckoutOpen(false);
    }
  };

  const handleClose = () => {
    setCheckoutOpen(false);
    setCompletedOrder(null);
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    if (
      !shippingDetails.name ||
      !shippingDetails.phone ||
      !shippingDetails.address ||
      !shippingDetails.city ||
      !shippingDetails.pinCode
    ) {
      return;
    }
    setStep(2);
  };

  const handleVerifyUpi = (e) => {
    e.preventDefault();
    if (!upiId || !upiId.includes('@')) {
      alert('Please enter a valid UPI ID (e.g. name@okhdfc)');
      return;
    }
    setUpiVerifying(true);
    setTimeout(() => {
      setUpiVerifying(false);
      setUpiVerified(true);
    }, 1500);
  };

  const triggerOrderConfirmation = (mode) => {
    // Generate Tracking Details
    const trackingId = 'VL-TRK-' + Math.floor(100000 + Math.random() * 900000);
    const expectedDate = new Date();
    expectedDate.setDate(expectedDate.getDate() + 4);
    const formattedDate = expectedDate.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    setCompletedOrder({
      trackingId,
      expectedDate: formattedDate,
      mode,
      shipping: shippingDetails,
      itemsCount: cart.length,
      amount: grandTotal,
    });
    setCheckoutOpen(false);
    clearCart();
  };

  const handleCODCheckout = () => {
    triggerOrderConfirmation('COD');
  };

  const handleSimulateUPISuccess = () => {
    if (!upiVerified) {
      alert('Please enter and verify your UPI ID first!');
      return;
    }
    setSimulatingSuccess(true);
    setTimeout(() => {
      setSimulatingSuccess(false);
      triggerOrderConfirmation('UPI');
    }, 2000);
  };

  // EXPECTED DELIVERY SCREEN VIEWPORT
  if (completedOrder) {
    return (
      <div className="modal-overlay show" style={{ zIndex: 3000 }}>
        <div className="modal-container" style={{ maxWidth: '520px', padding: '2.5rem' }}>
          <div style={{ textAlign: 'center' }}>
            {/* Animated check box */}
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                backgroundColor: 'hsla(142, 70%, 45%, 0.15)',
                color: '#10b981',
                fontSize: '3rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                boxShadow: '0 0 20px hsla(142, 70%, 45%, 0.2)',
              }}
            >
              <i className="ri-checkbox-circle-fill"></i>
            </div>

            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.4rem' }}>
              Order Confirmed!
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
              Thank you for supporting small business owners on Veloura.
            </p>

            {/* expected Date Banner */}
            <div
              style={{
                background: 'var(--bg-soft)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                padding: '1.2rem',
                marginBottom: '2rem',
                textAlign: 'left',
              }}
            >
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Estimated Delivery
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: '700', color: 'var(--accent)', marginTop: '0.2rem' }}>
                {completedOrder.expectedDate}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.8rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <span>Tracking ID</span>
                <span style={{ fontWeight: '600', color: 'var(--text)' }}>{completedOrder.trackingId}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <span>Method of Payment</span>
                <span style={{ fontWeight: '600', color: 'var(--text)' }}>{completedOrder.mode === 'COD' ? 'Cash on Delivery (COD)' : 'UPI Transfer'}</span>
              </div>
            </div>

            {/* Shipping Roadmap Timeline */}
            <div style={{ marginBottom: '2.5rem', textAlign: 'left' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: '600', textTransform: 'uppercase', marginBottom: '1.2rem', color: 'var(--text-muted)' }}>
                Delivery Progress
              </h4>
              <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '1.8rem', paddingLeft: '2rem' }}>
                {/* Visual Line */}
                <div
                  style={{
                    position: 'absolute',
                    top: '6px',
                    bottom: '6px',
                    left: '7px',
                    width: '2px',
                    background: 'var(--border)',
                  }}
                >
                  <div
                    style={{
                      height: '25%',
                      width: '100%',
                      background: 'var(--accent)',
                      boxShadow: 'var(--glow)',
                    }}
                  ></div>
                </div>

                {/* Timeline Step 1 */}
                <div style={{ position: 'relative' }}>
                  <div
                    style={{
                      position: 'absolute',
                      left: '-2rem',
                      top: '4px',
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--accent)',
                      boxShadow: 'var(--glow)',
                      border: '3px solid var(--bg-card)',
                      zIndex: 2,
                    }}
                  ></div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text)' }}>Order Placed</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>We have received your shipment requests.</div>
                </div>

                {/* Timeline Step 2 */}
                <div style={{ position: 'relative', opacity: 0.45 }}>
                  <div
                    style={{
                      position: 'absolute',
                      left: '-2rem',
                      top: '4px',
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--border)',
                      border: '3px solid var(--bg-card)',
                      zIndex: 2,
                    }}
                  ></div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '600' }}>Shipped</div>
                  <div style={{ fontSize: '0.8rem' }}>Package leaves our partner hubs.</div>
                </div>

                {/* Timeline Step 3 */}
                <div style={{ position: 'relative', opacity: 0.45 }}>
                  <div
                    style={{
                      position: 'absolute',
                      left: '-2rem',
                      top: '4px',
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--border)',
                      border: '3px solid var(--bg-card)',
                      zIndex: 2,
                    }}
                  ></div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '600' }}>In Transit</div>
                  <div style={{ fontSize: '0.8rem' }}>On the way to your local post box.</div>
                </div>
              </div>
            </div>

            <button className="btn" style={{ width: '100%', padding: '1rem' }} onClick={handleClose}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay show" onClick={handleOverlayClick}>
      <div className="modal-container" style={{ maxWidth: '520px', padding: '2.5rem' }}>
        <button
          className="modal-close-btn"
          onClick={() => setCheckoutOpen(false)}
          aria-label="Close checkout modal"
        >
          <i className="ri-close-line"></i>
        </button>

        <div style={{ marginBottom: '1.5rem' }}>
          <span className="hero-category" style={{ fontSize: '0.8rem' }}>Secure Checkout</span>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginTop: '0.2rem' }}>
            {step === 1 ? 'Shipping Address' : 'Choose Payment'}
          </h2>
        </div>

        {/* STEP 1: SHIPPING DETAIL INPUTS */}
        {step === 1 && (
          <form className="contact-form" onSubmit={handleShippingSubmit} style={{ background: 'transparent', padding: 0, border: 'none', boxShadow: 'none' }}>
            <input
              type="text"
              name="name"
              placeholder="Recipient Full Name"
              value={shippingDetails.name}
              onChange={handleInputChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Mobile Phone Number"
              value={shippingDetails.phone}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="address"
              placeholder="Street Address, Landmark"
              value={shippingDetails.address}
              onChange={handleInputChange}
              required
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1rem' }}>
              <input
                type="text"
                name="city"
                placeholder="City"
                value={shippingDetails.city}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="pinCode"
                placeholder="Pin Code"
                value={shippingDetails.pinCode}
                onChange={handleInputChange}
                required
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', margin: '1rem 0 1.5rem', fontSize: '0.95rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Due Total amount:</span>
              <span style={{ fontWeight: '700', color: 'var(--accent)' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
            </div>

            <button type="submit" className="btn" style={{ width: '100%', padding: '1rem' }}>
              Proceed to Payment
            </button>
          </form>
        )}

        {/* STEP 2: PAYMENT MODE OPTIONS (UPI & COD GATEWAY) */}
        {step === 2 && (
          <div>
            <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '1.8rem' }}>
              {/* UPI Tab trigger */}
              <button
                className={`filter-tab ${paymentMode === 'UPI' ? 'active' : ''}`}
                onClick={() => setPaymentMode('UPI')}
                style={{ flex: 1, padding: '0.8rem', borderRadius: 'var(--radius-md)' }}
              >
                <i className="ri-qr-code-line" style={{ marginRight: '6px' }}></i> UPI Pay
              </button>

              {/* COD Tab trigger */}
              <button
                className={`filter-tab ${paymentMode === 'COD' ? 'active' : ''}`}
                onClick={() => setPaymentMode('COD')}
                style={{ flex: 1, padding: '0.8rem', borderRadius: 'var(--radius-md)' }}
              >
                <i className="ri-truck-line" style={{ marginRight: '6px' }}></i> COD
              </button>
            </div>

            {/* UPI SIMULATOR sandbox panel */}
            {paymentMode === 'UPI' && (
              <div style={{ textAlign: 'center' }}>
                <form onSubmit={handleVerifyUpi} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  <input
                    type="text"
                    placeholder="Enter UPI ID (e.g. name@upi)"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    required
                    style={{
                      flex: 1,
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-soft)',
                      color: 'var(--text)',
                      outline: 'none',
                      fontSize: '0.9rem',
                    }}
                    disabled={upiVerified}
                  />
                  <button
                    type="submit"
                    className="btn"
                    style={{ padding: '0.75rem 1.2rem', fontSize: '0.85rem' }}
                    disabled={upiVerified || upiVerifying}
                  >
                    {upiVerifying ? 'Checking...' : upiVerified ? 'Verified ✓' : 'Verify'}
                  </button>
                </form>

                {/* Animated simulated QR Code scanner */}
                <div
                  style={{
                    background: '#fff',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    width: '180px',
                    height: '180px',
                    margin: '0 auto 1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
                    opacity: upiVerified ? 1 : 0.25,
                    transition: 'var(--transition)',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Mock QR Code details */}
                  <div
                    style={{
                      width: '120px',
                      height: '120px',
                      border: '4px solid var(--bg)',
                      backgroundImage: 'radial-gradient(var(--bg) 20%, transparent 20%), radial-gradient(var(--bg) 20%, transparent 20%)',
                      backgroundSize: '10px 10px',
                      backgroundPosition: '0 0, 5px 5px',
                    }}
                  ></div>
                  <div style={{ color: '#000', fontSize: '0.65rem', fontWeight: 'bold', marginTop: '0.4rem', fontFamily: 'sans-serif' }}>
                    designin@okaxis
                  </div>

                  {/* QR scanning laser line animation */}
                  {upiVerified && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        height: '2px',
                        backgroundColor: 'var(--accent)',
                        boxShadow: '0 0 8px var(--accent)',
                        animation: 'scan 2.5s linear infinite',
                      }}
                    ></div>
                  )}
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1.8rem' }}>
                  {upiVerified
                    ? `Scan to pay ₹${grandTotal.toLocaleString('en-IN')} or click below to simulate webhook authorization`
                    : 'Verify your UPI ID to generate the custom payment QR Code.'}
                </p>

                <div style={{ display: 'flex', gap: '0.8rem' }}>
                  <button
                    className="filter-tab"
                    onClick={() => setStep(1)}
                    style={{ padding: '0.85rem' }}
                  >
                    Back
                  </button>
                  <button
                    className="btn"
                    style={{ flex: 1, padding: '0.85rem' }}
                    onClick={handleSimulateUPISuccess}
                    disabled={!upiVerified || simulatingSuccess}
                  >
                    {simulatingSuccess ? 'Authorizing secure token...' : 'Simulate Payment Success'}
                  </button>
                </div>
              </div>
            )}

            {/* COD flow panel */}
            {paymentMode === 'COD' && (
              <div style={{ background: 'var(--bg-soft)', border: '1px solid var(--border)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
                <h4 style={{ fontWeight: '700', marginBottom: '0.8rem' }}>COD Billing Summary</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Recipient</span>
                    <span style={{ color: 'var(--text)' }}>{shippingDetails.name}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Phone</span>
                    <span style={{ color: 'var(--text)' }}>{shippingDetails.phone}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Delivery Address</span>
                    <span style={{ color: 'var(--text)', textAlign: 'right', maxWidth: '200px' }}>
                      {shippingDetails.address}, {shippingDetails.city} - {shippingDetails.pinCode}
                    </span>
                  </div>
                </div>

                <div style={{ borderTop: '1px dashed var(--border)', margin: '1rem 0' }}></div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', fontWeight: 'bold', marginBottom: '1.8rem' }}>
                  <span>Total Bill Amount</span>
                  <span style={{ color: 'var(--accent)' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>

                <div style={{ display: 'flex', gap: '0.8rem' }}>
                  <button
                    className="filter-tab"
                    onClick={() => setStep(1)}
                    style={{ padding: '0.85rem' }}
                  >
                    Back
                  </button>
                  <button
                    className="btn"
                    style={{ flex: 1, padding: '0.85rem' }}
                    onClick={handleCODCheckout}
                  >
                    Confirm COD Order
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;
