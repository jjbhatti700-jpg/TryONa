import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { getProductsByGender, getProductsByCategory } from '../../data/products';

const CategorySection = ({ gender, title }) => {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState(null);

  const allGenderProducts = getProductsByGender(gender);
  
  const displayProducts = selectedSeason 
    ? getProductsByCategory(gender, selectedSeason)
    : allGenderProducts;

  const visibleProducts = expanded ? displayProducts : displayProducts.slice(0, 8);
  const hasMore = displayProducts.length > 8;

  const seasons = {
    men: [
      { name: 'All', value: null },
      { name: 'Winters', value: 'winters' },
      { name: 'Summers', value: 'summers' },
      { name: 'Formal', value: 'formal' },
    ],
    women: [
      { name: 'All', value: null },
      { name: 'Winters', value: 'winters' },
      { name: 'Summers', value: 'summers' },
      { name: 'Casual', value: 'casual' },
    ],
    kids: [
      { name: 'All', value: null },
      { name: 'Winters', value: 'winters' },
      { name: 'Summers', value: 'summers' },
      { name: 'Playware', value: 'playware' },
    ],
  };

  const handleProductClick = (product) => {
    navigate(`/products/${product.id}`);
  };

  const handleViewAll = () => {
    navigate(`/gender/${gender}`);
  };

  return (
    <section className="py-10 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-gray-600">{displayProducts.length} products</p>
          </div>

          <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
            {seasons[gender]?.map((season) => (
              <button
                key={season.name}
                onClick={() => { setSelectedSeason(season.value); setExpanded(false); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedSeason === season.value
                    ? 'bg-black text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-black'
                }`}
              >
                {season.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {visibleProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => handleProductClick(product)}
              className="group text-left bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all"
            >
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
              <div className="p-3 md:p-4">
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

        {hasMore && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setExpanded(!expanded)}
              className="group flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-900 text-gray-900 font-semibold rounded hover:bg-gray-900 hover:text-white transition-all"
            >
              {expanded ? 'View Less' : 'View More'}
              {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
          </div>
        )}

        <div className="flex justify-center mt-4">
          <button
            onClick={handleViewAll}
            className="text-sm text-gray-600 hover:text-black underline underline-offset-4 transition-colors"
          >
            View All {title} Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;