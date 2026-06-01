import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Theme State
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light');
    } else {
      document.body.classList.remove('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Navigation State
  const [currentPage, setCurrentPage] = useState('home');

  // Cart State
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product, quantity = 1, customization = null) => {
    setCart((prevCart) => {
      // Create a unique key for custom configurations to distinguish standard products from customized ones
      const customKey = customization
        ? `${customization.color}-${customization.size}-${customization.text || ''}`
        : 'standard';

      const existingIndex = prevCart.findIndex(
        (item) => item.id === product.id && item.customKey === customKey
      );

      if (existingIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingIndex].quantity += quantity;
        return updatedCart;
      } else {
        return [
          ...prevCart,
          {
            ...product,
            quantity,
            customization,
            customKey,
          },
        ];
      }
    });
    // Open the cart automatically when adding a new item for awesome interactive feedback
    setCartOpen(true);
  };

  const removeFromCart = (productId, customKey) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.id === productId && item.customKey === customKey))
    );
  };

  const updateQuantity = (productId, customKey, amount) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === productId && item.customKey === customKey) {
          const newQty = Math.max(1, item.quantity + amount);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  // Checkout & Order States
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  // Modal States
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [customizingProduct, setCustomizingProduct] = useState(null);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        currentPage,
        setCurrentPage,
        cart,
        cartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        checkoutOpen,
        setCheckoutOpen,
        completedOrder,
        setCompletedOrder,
        selectedProduct,
        setSelectedProduct,
        customizingProduct,
        setCustomizingProduct,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
