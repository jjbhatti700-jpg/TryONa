import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './section/Header';
import Footer from './section/Footer';
import Cart from './components/Cart';
import SearchBar from './components/SearchBar';
import Loading from './components/Loading';

// Pages
import Home from './pages/Home';
import GenderView from './pages/GenderView';
import AllProducts from './pages/AllProducts';
import Featured from './pages/Featured';
import CategoryPage from './pages/CategoryPage';
import ProductDetail from './pages/ProductDetail';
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

// Scroll to top when route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
};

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
      const timer = setTimeout(() => setPageLoading(false), 300);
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
      <ScrollToTop />
      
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
        {/* Home Page - Virtual Try-On Landing */}
        <Route path="/" element={<Home />} />

        {/* Gender Pages */}
        <Route path="/gender/:gender" element={<GenderView onGenderChange={handleGenderChange} />} />
        <Route path="/gender/:gender/all" element={<AllProducts />} />

        {/* Featured Collections */}
        <Route path="/featured/:category" element={<Featured />} />

        {/* Category Page (Shirts, Jackets, etc.) */}
        <Route path="/category/:gender/:type" element={<CategoryPage />} />

        {/* Product Detail */}
        <Route path="/products/:productId" element={<ProductDetail onOpenCart={() => setCartOpen(true)} />} />

        {/* User Pages */}
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/account" element={<Account />} />
        <Route path="/tryon" element={<TryOn />} />
        <Route path="/measurements" element={<Account />} />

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
        <Route path="/sale" element={<Featured category="all" />} />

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