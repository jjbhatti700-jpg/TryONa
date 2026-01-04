import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronDown, Filter, X } from 'lucide-react';
import { getProductsByGender, getProductsByCategory, categoryData } from '../data/products';
import Loading from '../components/Loading';

const CategoryView = ({ onGenderChange }) => {
  const { gender } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [selectedSeason, setSelectedSeason] = useState(null);
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [loadedCount, setLoadedCount] = useState(12);

  const allProducts = getProductsByGender(gender);
  const filteredProducts = selectedSeason 
    ? getProductsByCategory(gender, selectedSeason)
    : allProducts;

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return parseInt(a.currentPrice.replace(/\D/g, '')) - parseInt(b.currentPrice.replace(/\D/g, ''));
      case 'price-high':
        return parseInt(b.currentPrice.replace(/\D/g, '')) - parseInt(a.currentPrice.replace(/\D/g, ''));
      case 'newest':
        return b.id.localeCompare(a.id);
      default:
        return 0;
    }
  });

  const visibleProducts = sortedProducts.slice(0, loadedCount);
  const hasMore = loadedCount < sortedProducts.length;

  const genderInfo = categoryData[gender];

  useEffect(() => {
    onGenderChange?.(gender);
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [gender, onGenderChange]);

  const loadMore = () => {
    setLoadedCount(prev => prev + 8);
  };

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-white" style={{ marginTop: '82px' }}>
      {/* Header */}
      <div className="bg-gray-100 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-black mb-4"
          >
            <ChevronLeft size={18} />
            Back to Home
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            {genderInfo?.title || gender?.toUpperCase()}
          </h1>
          <p className="text-gray-600">{sortedProducts.length} products found</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Filters Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          {/* Season Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedSeason(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !selectedSeason
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {genderInfo?.categories?.filter(c => c.season).map((cat) => (
              <button
                key={cat.season}
                onClick={() => setSelectedSeason(cat.season)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedSeason === cat.season
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded"
            >
              <Filter size={18} />
              Filters
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-black"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {visibleProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => navigate(`/products/${product.id}`)}
              className="group text-left bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                  50% OFF
                </div>
              </div>

              {/* Info */}
              <div className="p-3 md:p-4">
                <p className="text-xs text-gray-500 uppercase mb-1">{product.type}</p>
                <p className="text-sm font-medium text-gray-800 truncate group-hover:text-yellow-600 transition-colors">
                  {product.title}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="font-bold text-gray-900">{product.currentPrice}</span>
                  <span className="text-sm text-gray-400 line-through">{product.originalPrice}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Load More Button */}
        {hasMore && (
          <div className="flex justify-center mt-10">
            <button
              onClick={loadMore}
              className="flex items-center gap-2 px-8 py-3 bg-black text-white font-semibold rounded hover:bg-gray-800 transition-colors"
            >
              Load More
              <ChevronDown size={18} />
            </button>
          </div>
        )}

        {/* No Products */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No products found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryView;