import { useState, useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Heart, Truck, RotateCcw, Shield, Minus, Plus, Check, X, Ruler } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { getProductById, allProducts, productDetailImages } from '../data/products';
import Loading from '../components/Loading';

const ProductDetail = ({ onOpenCart }) => {
  const navigate = useNavigate();
  const { productId } = useParams();
  const { addToCart } = useContext(CartContext);

  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showNotification, setShowNotification] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const product = getProductById(productId) || allProducts[0];

  // Get specific product images if available, otherwise generate from main image
  const getProductImages = () => {
    if (productDetailImages[productId]) {
      return productDetailImages[productId];
    }
    const mainImage = product?.image || `https://picsum.photos/seed/${productId}/400/500`;
    return [mainImage, mainImage, mainImage, mainImage];
  };

  const productImages = getProductImages();

  const sizes = [
    { label: 'XS', available: true },
    { label: 'S', available: true },
    { label: 'M', available: true },
    { label: 'L', available: false },
    { label: 'XL', available: true },
  ];

  const sizeChart = {
    headers: ['Size', 'Chest (in)', 'Length (in)', 'Shoulder (in)'],
    rows: [
      ['XS', '36', '26', '16'],
      ['S', '38', '27', '17'],
      ['M', '40', '28', '18'],
      ['L', '42', '29', '19'],
      ['XL', '44', '30', '20'],
    ]
  };

  const relatedProducts = allProducts
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  useEffect(() => {
    setLoading(true);
    setSelectedSize('');
    setSelectedImage(0);
    window.scrollTo(0, 0); // Scroll to top
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [productId]);

  // Check if selected size is in stock
  const getSelectedSizeInfo = () => {
    if (!selectedSize) return null;
    return sizes.find(s => s.label === selectedSize);
  };

  const isSelectedSizeInStock = () => {
    const sizeInfo = getSelectedSizeInfo();
    return sizeInfo ? sizeInfo.available : true; // Default true if no size selected
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    // Don't add if out of stock
    if (!isSelectedSizeInStock()) {
      return;
    }
    addToCart({ ...product, size: selectedSize, quantity });
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2500);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    // Don't proceed if out of stock
    if (!isSelectedSizeInStock()) {
      return;
    }
    addToCart({ ...product, size: selectedSize, quantity });
    navigate('/checkout');
  };

  const handleTryOn = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    // Don't proceed if out of stock
    if (!isSelectedSizeInStock()) {
      return;
    }
    navigate('/tryon', { state: { product } });
  };

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ marginTop: '82px' }}>
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-4">Product not found</p>
          <button onClick={() => navigate('/')} className="px-6 py-2 bg-black text-white rounded">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  // Check if buttons should be disabled (out of stock selected)
  const isOutOfStock = selectedSize && !isSelectedSizeInStock();

  return (
    <div className="min-h-screen bg-white" style={{ marginTop: '82px' }}>
      {/* Breadcrumb */}
      <div className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-black">
            <ChevronLeft size={16} /> Back
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Images - Left Side */}
          <div className="flex gap-3">
            {/* Thumbnails */}
            <div className="hidden md:flex flex-col gap-2 w-16">
              {productImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-16 h-20 rounded border-2 overflow-hidden ${
                    selectedImage === idx ? 'border-black' : 'border-gray-200'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 relative">
              <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden max-h-[500px]">
                <img
                  src={productImages[selectedImage]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Wishlist */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full ${
                  isWishlisted ? 'bg-red-500 text-white' : 'bg-white text-gray-600'
                } shadow`}
              >
                <Heart size={18} fill={isWishlisted ? 'white' : 'none'} />
              </button>

              {/* Sale Badge */}
              <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                50% OFF
              </div>

              {/* Mobile Thumbnails */}
              <div className="flex md:hidden gap-2 mt-3 overflow-x-auto pb-2">
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`flex-shrink-0 w-14 h-16 rounded border-2 overflow-hidden ${
                      selectedImage === idx ? 'border-black' : 'border-gray-200'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Info - Right Side */}
          <div>
            {/* Category */}
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              {product.category} / {product.type}
            </p>

            {/* Title */}
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
              {product.title}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-2xl font-bold">{product.currentPrice}</span>
              <span className="text-gray-400 line-through">{product.originalPrice}</span>
              <span className="text-xs font-medium text-red-500 bg-red-50 px-2 py-0.5 rounded">50% OFF</span>
            </div>

            {/* Size Selection */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Select Size</span>
                <button 
                  onClick={() => setShowSizeGuide(true)}
                  className="text-xs text-gray-500 hover:text-black flex items-center gap-1"
                >
                  <Ruler size={14} /> Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
  key={size.label}
  onClick={() => setSelectedSize(size.label)}
  className={`w-12 h-10 text-sm font-medium rounded border transition-all ${
    selectedSize === size.label
      ? 'bg-black text-white border-black'
      : size.available
      ? 'bg-white text-gray-700 border-gray-300 hover:border-black'
      : 'bg-gray-100 text-gray-400 border-gray-200 opacity-50'
  }`}
>
  {size.label}
</button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-5">
              <span className="text-sm font-medium block mb-2">Quantity</span>
              <div className="flex items-center gap-1 border border-gray-300 rounded w-fit">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:bg-gray-100">
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:bg-gray-100">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 mb-6">
              {/* ADD TO CART / OUT OF STOCK Button */}
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`w-full py-3 text-sm font-semibold rounded transition-colors ${
                  isOutOfStock
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-60'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                {isOutOfStock ? 'OUT OF STOCK' : 'ADD TO CART'}
              </button>
              
              <div className="flex gap-2">
                {/* TRY ON Button */}
                <button
                  onClick={handleTryOn}
                  disabled={isOutOfStock}
                  className={`flex-1 py-3 text-sm font-semibold rounded transition-colors ${
                    isOutOfStock
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-60'
                      : 'bg-yellow-400 text-black hover:bg-yellow-500'
                  }`}
                >
                  TRY ON
                </button>
                
                {/* BUY NOW Button */}
                <button
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className={`flex-1 py-3 text-sm font-semibold rounded transition-colors ${
                    isOutOfStock
                      ? 'border-2 border-gray-300 text-gray-400 cursor-not-allowed opacity-60'
                      : 'border-2 border-black text-black hover:bg-gray-100'
                  }`}
                >
                  BUY NOW
                </button>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="border-t pt-4 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Truck size={18} className="text-gray-500" />
                <span><strong>Free Delivery</strong> on orders above PKR 2,000</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <RotateCcw size={18} className="text-gray-500" />
                <span><strong>Easy Returns</strong> 30 days return policy</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield size={18} className="text-gray-500" />
                <span><strong>Secure Payment</strong> 100% secure checkout</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 border-t pt-8">
            <h2 className="text-lg font-bold mb-4">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(`/products/${item.id}`)}
                  className="group text-left"
                >
                  <div className="aspect-[3/4] bg-gray-100 rounded overflow-hidden mb-2">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <p className="text-sm truncate group-hover:text-yellow-600">{item.title}</p>
                  <div className="flex gap-2 mt-1">
                    <span className="font-bold text-sm">{item.currentPrice}</span>
                    <span className="text-xs text-gray-400 line-through">{item.originalPrice}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-bold">Size Guide</h3>
              <button onClick={() => setShowSizeGuide(false)} className="p-1 hover:bg-gray-100 rounded">
                <X size={20} />
              </button>
            </div>
            <div className="p-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    {sizeChart.headers.map((h, i) => (
                      <th key={i} className="py-2 px-3 text-left font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.rows.map((row, i) => (
                    <tr key={i} className="border-b">
                      {row.map((cell, j) => (
                        <td key={j} className="py-2 px-3">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-xs text-gray-500 mt-4">* Measurements are in inches</p>
            </div>
          </div>
        </div>
      )}

      {/* Notification */}
      {showNotification && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-5 py-3 rounded-lg shadow-xl flex items-center gap-2 z-50">
          <Check size={18} />
          <span className="font-medium">Added to cart!</span>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;