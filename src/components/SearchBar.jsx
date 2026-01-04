import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { allProducts } from '../data/products';

const SearchBar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    // Load recent searches from localStorage
    try {
      const saved = localStorage.getItem('tryona_recent_searches');
      if (saved) setRecentSearches(JSON.parse(saved));
    } catch {
      setRecentSearches([]);
    }
  }, []);

  const handleSearch = (searchQuery) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    const filtered = allProducts.filter(product => 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 8);

    setResults(filtered);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    handleSearch(value);
  };

  const handleProductClick = (product) => {
    // Save to recent searches
    const newRecent = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(newRecent);
    localStorage.setItem('tryona_recent_searches', JSON.stringify(newRecent));
    
    navigate(`/products/${product.id}`);
    onClose();
    setQuery('');
    setResults([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      // Save to recent searches
      const newRecent = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
      setRecentSearches(newRecent);
      localStorage.setItem('tryona_recent_searches', JSON.stringify(newRecent));
      
      navigate(`/search?q=${encodeURIComponent(query)}`);
      onClose();
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('tryona_recent_searches');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/60 z-[6500]"
        onClick={onClose}
      />

      {/* Search Panel */}
      <div className="fixed top-0 left-0 right-0 bg-white z-[6501] shadow-2xl animate-slideDown">
        <div className="max-w-4xl mx-auto p-4 md:p-6">
          {/* Search Input */}
          <form onSubmit={handleSubmit} className="relative">
            <div className="flex items-center gap-3 border-b-2 border-gray-900 pb-2">
              <Search size={24} className="text-gray-500" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={handleInputChange}
                placeholder="Search for products..."
                className="flex-1 text-lg md:text-xl outline-none bg-transparent"
                autoComplete="off"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => { setQuery(''); setResults([]); }}
                  className="p-1 hover:bg-gray-100 rounded-full"
                >
                  <X size={20} className="text-gray-500" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="ml-2 p-2 hover:bg-gray-100 rounded-full"
              >
                <X size={24} className="text-gray-700" />
              </button>
            </div>
          </form>

          {/* Search Results */}
          {results.length > 0 && (
            <div className="mt-4 max-h-[60vh] overflow-y-auto">
              <p className="text-sm text-gray-500 mb-3">{results.length} results found</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {results.map(product => (
                  <button
                    key={product.id}
                    onClick={() => handleProductClick(product)}
                    className="text-left group"
                  >
                    <div className="aspect-[3/4] bg-gray-100 rounded overflow-hidden mb-2">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <p className="text-sm font-medium truncate group-hover:text-yellow-600 transition-colors">
                      {product.title}
                    </p>
                    <p className="text-sm font-bold">{product.currentPrice}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Recent Searches */}
          {!query && recentSearches.length > 0 && (
            <div className="mt-4">
              <div className="flex justify-between items-center mb-3">
                <p className="text-sm font-semibold text-gray-700">Recent Searches</p>
                <button 
                  onClick={clearRecentSearches}
                  className="text-xs text-gray-500 hover:text-black"
                >
                  Clear all
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search, idx) => (
                  <button
                    key={idx}
                    onClick={() => { setQuery(search); handleSearch(search); }}
                    className="px-4 py-2 bg-gray-100 rounded-full text-sm hover:bg-gray-200 transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Popular Categories */}
          {!query && (
            <div className="mt-6">
              <p className="text-sm font-semibold text-gray-700 mb-3">Popular Categories</p>
              <div className="flex flex-wrap gap-2">
                {['Jackets', 'Sweaters', 'Hoodies', 'Jeans', 'Dresses', 'T-Shirts'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setQuery(cat); handleSearch(cat); }}
                    className="px-4 py-2 border border-gray-300 rounded-full text-sm hover:border-black hover:bg-black hover:text-white transition-all"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* No Results */}
          {query && results.length === 0 && (
            <div className="mt-8 text-center py-8">
              <p className="text-gray-600">No products found for "{query}"</p>
              <p className="text-sm text-gray-400 mt-2">Try different keywords</p>
            </div>
          )}
        </div>
      </div>

      {/* Animation keyframes */}
      <style>{`
        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default SearchBar;