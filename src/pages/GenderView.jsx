import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { getProductsByGender } from '../data/products';
import Loading from '../components/Loading';
import HeroCarousel from '../section/HeroSection';

const GenderView = ({ onGenderChange }) => {
  const navigate = useNavigate();
  const { gender } = useParams();
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const filters = ['All', 'Winters', 'Summers', 'Formal', 'Casual', 'Playware'];

  useEffect(() => {
    setLoading(true);
    onGenderChange?.(gender);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [gender, onGenderChange]);

  // Get ALL products for this gender
  const products = getProductsByGender(gender);
  
  // Filter products
  const filteredProducts = activeFilter === 'All' 
    ? products 
    : products.filter(p => p.subcategory === activeFilter.toLowerCase());

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') {
      return parseInt(a.currentPrice.replace(/\D/g, '')) - parseInt(b.currentPrice.replace(/\D/g, ''));
    }
    if (sortBy === 'price-high') {
      return parseInt(b.currentPrice.replace(/\D/g, '')) - parseInt(a.currentPrice.replace(/\D/g, ''));
    }
    return 0;
  });

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-white" style={{ marginTop: '82px' }}>
      {/* Hero Carousel */}
      <div style={{ marginTop: '-82px' }}>
        <HeroCarousel activeGender={gender} />
      </div>

      {/* Products Section */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 uppercase">{gender}</h2>
              <p className="text-gray-500 text-sm">{sortedProducts.length} products</p>
            </div>
            
            {/* Sort */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={18} className="text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-black"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeFilter === filter
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Products Grid - ALL Products */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {sortedProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => navigate(`/products/${product.id}`)}
                className="group text-left"
              >
                <div className="relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden mb-3">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    50% OFF
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-900 truncate group-hover:text-yellow-600">
                  {product.title}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-bold text-gray-900">{product.currentPrice}</span>
                  <span className="text-xs text-gray-400 line-through">{product.originalPrice}</span>
                </div>
              </button>
            ))}
          </div>

          {sortedProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default GenderView;