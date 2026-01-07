import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, SlidersHorizontal } from 'lucide-react';
import { allProducts } from '../data/products';
import Loading from '../components/Loading';

const CategoryPage = () => {
  const navigate = useNavigate();
  const { gender, type } = useParams();
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [gender, type]);

  // Format type for display
  const formatType = (t) => {
    return t.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  // Filter products by gender and type
  const getFilteredProducts = () => {
    let filtered = allProducts.filter(product => product.category === gender);
    
    const typeMapping = {
      'shirts': 'Shirts',
      't-shirts': 'T-Shirts',
      'jackets': 'Jackets',
      'coats': 'Coats',
      'pants': 'Pants',
      'sweaters': 'Sweaters',
      'hoodies': 'Hoodies',
      'dresses': 'Dresses',
      'tops': 'Tops',
      'outfits': 'Outfits',
      'new-arrivals': null,
      'best-sellers': null,
      'sale': null,
      'watches': 'Watches',
      'belts': 'Belts',
      'bags': 'Bags',
      'shoes': 'Shoes',
      'jewelry': 'Jewelry',
      'scarves': 'Scarves',
      'caps': 'Caps',
    };

    const productType = typeMapping[type];
    
    if (productType) {
      filtered = filtered.filter(product => product.type === productType);
    }
    
    return filtered;
  };

  const filteredProducts = getFilteredProducts();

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

  // Related categories for filter
  const relatedTypes = type ? 
    (gender === 'men' ? ['Shirts', 'Jackets', 'Coats', 'Pants', 'T-Shirts'] :
     gender === 'women' ? ['Jackets', 'Pants', 'Dresses', 'Tops', 'Sweaters'] :
     ['Sweaters', 'Jackets', 'T-Shirts', 'Pants', 'Hoodies']) : [];

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-white" style={{ marginTop: '82px' }}>
      {/* Header - NOT Sticky, scrolls with page */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-black mb-3"
          >
            <ChevronLeft size={16} /> Back
          </button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {formatType(type)} - <span className="capitalize">{gender}</span>
              </h1>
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

          {/* Filter Bar - NOT Sticky, scrolls with page */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
            {relatedTypes.map((relType) => (
              <button
                key={relType}
                onClick={() => navigate(`/category/${gender}/${relType.toLowerCase().replace(' ', '-')}`)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  formatType(type) === relType
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {relType}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {sortedProducts.length > 0 ? (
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
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 mb-4">No products found in this category.</p>
            <button
              onClick={() => navigate(`/gender/${gender}`)}
              className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
            >
              View All {gender.charAt(0).toUpperCase() + gender.slice(1)} Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;