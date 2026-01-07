import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, Search, ShoppingBag, User, ChevronDown, ChevronRight } from 'lucide-react';
import { CartContext } from '../../context/CartContext';
import { menuStructure } from '../../data/products';

const Header = ({ onOpenCart, onOpenSearch, activeGender, onGenderChange }) => {
  const navigate = useNavigate();
  const { getTotalItems } = useContext(CartContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState(null);
  const [hoveredGender, setHoveredGender] = useState(null);

  const cartCount = getTotalItems();

  // Logo click - reload the website
  const handleLogoClick = () => {
    window.location.href = '/';
  };

  const handleGenderClick = (gender) => {
    onGenderChange?.(gender);
    navigate(`/gender/${gender}`);
    setHoveredGender(null);
  };

  // Handle category/type click from dropdown menu
  const handleCategoryClick = (gender, category) => {
    // Navigate to category page with gender and type
    const type = category.toLowerCase().replace(/\s+/g, '-');
    navigate(`/category/${gender}/${type}`);
    setMobileMenuOpen(false);
    setHoveredGender(null);
  };

  return (
    <>
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 bg-white z-[5600] shadow-sm">
        {/* Top Bar - Announcement */}
        <div className="bg-black text-white text-center py-1.5 text-xs tracking-widest">
          <span className="font-medium">FLAT 50% OFF</span>
          <span className="mx-3">•</span>
          <span>NEW YEAR SALE</span>
          <span className="mx-3">•</span>
          <span>FREE SHIPPING</span>
        </div>

        {/* Main Header */}
        <div className="border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-14 md:h-16">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 md:hidden"
                aria-label="Open menu"
              >
                <Menu size={24} />
              </button>

              {/* Logo - Reloads website */}
              <button
                onClick={handleLogoClick}
                className="absolute left-1/2 -translate-x-1/2 md:relative md:left-0 md:translate-x-0"
              >
                <h1 className="text-2xl md:text-3xl font-black tracking-[0.2em] text-black">
                  TRYONA
                </h1>
              </button>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-1 ml-12">
                {Object.entries(menuStructure).map(([gender, data]) => (
                  <div
                    key={gender}
                    className="relative"
                    onMouseEnter={() => setHoveredGender(gender)}
                    onMouseLeave={() => setHoveredGender(null)}
                  >
                    <button
                      onClick={() => handleGenderClick(gender)}
                      className={`px-4 py-5 text-sm font-semibold tracking-wider transition-colors ${
                        activeGender === gender 
                          ? 'text-yellow-600' 
                          : 'text-gray-800 hover:text-yellow-600'
                      }`}
                    >
                      {data.label}
                    </button>

                    {/* Dropdown Menu */}
                    {hoveredGender === gender && (
                      <div 
                        className="absolute top-full left-0 bg-white shadow-xl border-t border-gray-200 min-w-[600px] p-6 grid grid-cols-3 gap-8"
                        onMouseEnter={() => setHoveredGender(gender)}
                        onMouseLeave={() => setHoveredGender(null)}
                      >
                        {/* Featured */}
                        <div>
                          <h4 className="font-bold text-sm text-gray-400 mb-3 tracking-wider">FEATURED</h4>
                          <ul className="space-y-2">
                            {data.featured?.map((item, idx) => (
                              <li key={idx}>
                                <button
                                  onClick={() => handleCategoryClick(gender, item)}
                                  className="text-sm text-gray-700 hover:text-yellow-600 transition-colors"
                                >
                                  {item}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Clothing */}
                        <div>
                          <h4 className="font-bold text-sm text-gray-400 mb-3 tracking-wider">CLOTHING</h4>
                          <ul className="space-y-2">
                            {data.clothing?.map((item, idx) => (
                              <li key={idx}>
                                <button
                                  onClick={() => handleCategoryClick(gender, item)}
                                  className="text-sm text-gray-700 hover:text-yellow-600 transition-colors"
                                >
                                  {item}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Accessories */}
                        <div>
                          <h4 className="font-bold text-sm text-gray-400 mb-3 tracking-wider">ACCESSORIES</h4>
                          <ul className="space-y-2">
                            {data.accessories?.map((item, idx) => (
                              <li key={idx}>
                                <button
                                  onClick={() => handleCategoryClick(gender, item)}
                                  className="text-sm text-gray-700 hover:text-yellow-600 transition-colors"
                                >
                                  {item}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Sale Link */}
                <button
                  onClick={() => navigate('/sale')}
                  className="px-4 py-5 text-sm font-semibold tracking-wider text-red-600 hover:text-red-700"
                >
                  SALE
                </button>
              </nav>

              {/* Right Actions */}
              <div className="flex items-center gap-1">
                {/* Search */}
                <button
                  onClick={onOpenSearch}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Search"
                >
                  <Search size={22} />
                </button>

                {/* Account - Desktop */}
                <button
                  onClick={() => navigate('/account')}
                  className="hidden md:flex p-2 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Account"
                >
                  <User size={22} />
                </button>

                {/* Cart */}
                <button
                  onClick={onOpenCart}
                  className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Cart"
                >
                  <ShoppingBag size={22} />
                  {cartCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center bg-yellow-500 text-black text-[10px] font-bold rounded-full">
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <>
        {/* Overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/60 z-[6000]"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Menu Panel */}
        <div
          className={`fixed top-0 left-0 h-full w-80 bg-white z-[6001] transform transition-transform duration-300 overflow-y-auto ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Mobile Menu Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
            <h2 className="font-bold text-lg tracking-wider">MENU</h2>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X size={24} />
            </button>
          </div>

          {/* Mobile Menu Content */}
          <div className="py-2">
            {Object.entries(menuStructure).map(([gender, data]) => (
              <div key={gender} className="border-b border-gray-100">
                <button
                  onClick={() => setExpandedMenu(expandedMenu === gender ? null : gender)}
                  className="w-full flex items-center justify-between px-6 py-4 font-bold text-gray-800"
                >
                  {data.label}
                  <ChevronDown
                    size={20}
                    className={`transition-transform ${expandedMenu === gender ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Expanded Subcategories */}
                {expandedMenu === gender && (
                  <div className="bg-gray-50 pb-4">
                    {/* View All */}
                    <button
                      onClick={() => { handleGenderClick(gender); setMobileMenuOpen(false); }}
                      className="block w-full text-left px-6 py-2 text-sm font-semibold text-yellow-600"
                    >
                      View All {data.label}
                    </button>

                    {/* Featured */}
                    <div className="px-6 py-2">
                      <p className="text-xs font-bold text-gray-400 mb-2 tracking-wider">FEATURED</p>
                      {data.featured?.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleCategoryClick(gender, item)}
                          className="block w-full text-left py-2 text-sm text-gray-700 hover:text-yellow-600"
                        >
                          {item}
                        </button>
                      ))}
                    </div>

                    {/* Clothing */}
                    <div className="px-6 py-2">
                      <p className="text-xs font-bold text-gray-400 mb-2 tracking-wider">CLOTHING</p>
                      {data.clothing?.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleCategoryClick(gender, item)}
                          className="block w-full text-left py-2 text-sm text-gray-700 hover:text-yellow-600"
                        >
                          {item}
                        </button>
                      ))}
                    </div>

                    {/* Accessories */}
                    <div className="px-6 py-2">
                      <p className="text-xs font-bold text-gray-400 mb-2 tracking-wider">ACCESSORIES</p>
                      {data.accessories?.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleCategoryClick(gender, item)}
                          className="block w-full text-left py-2 text-sm text-gray-700 hover:text-yellow-600"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Sale */}
            <button
              onClick={() => { navigate('/sale'); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-between px-6 py-4 font-bold text-red-600 border-b border-gray-100"
            >
              SALE
              <ChevronRight size={20} />
            </button>

            {/* Account */}
            <button
              onClick={() => { navigate('/account'); setMobileMenuOpen(false); }}
              className="w-full flex items-center gap-3 px-6 py-4 font-semibold text-gray-800"
            >
              <User size={20} />
              My Account
            </button>
          </div>
        </div>
      </>
    </>
  );
};

export default Header;