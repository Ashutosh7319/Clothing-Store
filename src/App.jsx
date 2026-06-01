import React from 'react';
import { AppProvider } from './context/AppContext';
import Loader from './components/Loader';
import Header from './components/Header';
import Hero from './components/Hero';
import Collection from './components/Collection';
import Customizer from './components/Customizer';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';

import { useApp } from './context/AppContext';
import CheckoutModal from './components/CheckoutModal';

function AppContent() {
  const { currentPage } = useApp();

  return (
    <>
      {/* Brand animated splash loader */}
      <Loader />

      {/* Persistent layout pieces */}
      <Header />

      {/* Main site pages / sections */}
      <main>
        {currentPage === 'home' ? (
          <>
            <Hero />
            <Collection />
            <Customizer />
            <Contact />
          </>
        ) : (
          <div style={{ paddingTop: '6rem' }}>
            <Collection />
          </div>
        )}
      </main>

      {/* Footer founder showcase card */}
      <Footer />

      {/* Absolute drawer sheets and modals overlays */}
      <CartDrawer />
      <ProductModal />
      <CheckoutModal />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
