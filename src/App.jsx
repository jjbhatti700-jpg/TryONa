import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './section/Header';
import HeroCarousel from './section/HeroSection';
import CategorySection from './section/CategorySection';
import Footer from './section/Footer';
import Cart from './components/Cart';
import SearchBar from './components/SearchBar';
import Loading from './components/Loading';

// Pages
import ProductDetail from './pages/ProductDetail';
import CategoryView from './pages/CategoryView';
import SubcategoryView from './pages/SubcategoryView';
import Checkout from './pages/Checkout';
import Account from './pages/Account';
import TryOn from './pages/TryOn';

// Footer Pages
import Blog from './pages/Blog';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import ShippingReturns from './pages/ShippingReturns';
import TrackOrder from './pages/TrackOrder';
import StoreLocator from './pages/StoreLocator';

const App = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [initialLoading, setInitialLoading] = useState(true);
  const [pageLoading, setPageLoading] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeGender, setActiveGender] = useState('men');

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem('tryona_loaded');
    if (hasLoaded) {
      setInitialLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!initialLoading) {
      setPageLoading(true);
      const timer = setTimeout(() => setPageLoading(false), 400);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  const handleInitialLoadComplete = () => {
    setInitialLoading(false);
    sessionStorage.setItem('tryona_loaded', 'true');
  };

  const handleGenderChange = (gender) => {
    setActiveGender(gender);
  };

  if (initialLoading) {
    return <Loading onComplete={handleInitialLoadComplete} />;
  }

  return (
    <div className="relative min-h-screen bg-white text-gray-900" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {pageLoading && (
        <div className="fixed inset-0 bg-white z-[9998] flex items-center justify-center">
          <h1 className="text-2xl font-black tracking-[0.2em] text-black animate-pulse">TRYONA</h1>
        </div>
      )}

      <Header
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        activeGender={activeGender}
        onGenderChange={handleGenderChange}
      />

      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => { setCartOpen(false); navigate('/checkout'); }}
      />

      <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <main>
              <HeroCarousel activeGender={activeGender} />
              <CategorySection gender={activeGender} title={activeGender.toUpperCase()} />
            </main>
          }
        />

        {/* Product Pages */}
        <Route path="/gender/:gender" element={<CategoryView onGenderChange={handleGenderChange} />} />
        <Route path="/gender/:gender/:season" element={<SubcategoryView />} />
        <Route path="/products/:productId" element={<ProductDetail onOpenCart={() => setCartOpen(true)} />} />
        <Route path="/category/:gender/:category" element={<CategoryView onGenderChange={handleGenderChange} />} />

        {/* User Pages */}
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/account" element={<Account />} />
        <Route path="/tryon" element={<TryOn />} />

        {/* Footer - Help Pages */}
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/shipping" element={<ShippingReturns />} />
        <Route path="/returns" element={<ShippingReturns />} />
        <Route path="/faqs" element={<FAQ />} />
        <Route path="/size-guide" element={<ShippingReturns />} />

        {/* Footer - Company Pages */}
        <Route path="/about" element={<AboutUs />} />
        <Route path="/stores" element={<StoreLocator />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<Blog />} />
        <Route path="/careers" element={<AboutUs />} />

        {/* Footer - Legal Pages */}
        <Route path="/terms" element={<TermsConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/refund" element={<ShippingReturns />} />
        <Route path="/cookies" element={<PrivacyPolicy />} />

        {/* Sale */}
        <Route
          path="/sale"
          element={
            <div className="min-h-screen bg-white" style={{ marginTop: '82px' }}>
              <div className="bg-red-600 py-10 text-center text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-2">SALE</h1>
                <p className="text-lg">Up to 50% OFF on selected items</p>
              </div>
              <CategorySection gender="men" title="SALE - ALL ITEMS" />
            </div>
          }
        />

        {/* New Arrivals */}
        <Route
          path="/new-arrivals"
          element={
            <div className="min-h-screen bg-white" style={{ marginTop: '82px' }}>
              <div className="bg-black py-10 text-center text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-2">NEW ARRIVALS</h1>
                <p className="text-gray-400">Fresh styles just dropped</p>
              </div>
              <CategorySection gender="women" title="NEW ARRIVALS" />
            </div>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center" style={{ marginTop: '82px' }}>
              <div className="text-center">
                <h1 className="text-6xl font-bold text-gray-200 mb-4">404</h1>
                <p className="text-lg text-gray-600 mb-6">Page not found</p>
                <button onClick={() => navigate('/')} className="px-6 py-3 bg-black text-white rounded hover:bg-gray-800">
                  Go Home
                </button>
              </div>
            </div>
          }
        />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;