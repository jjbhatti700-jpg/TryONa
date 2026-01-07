import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, User, Shirt, ArrowRight } from 'lucide-react';
import { getProductsByGender } from '../data/products';
import Loading from '../components/Loading';

const Home = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem('tryona_home_loaded');
    if (hasLoaded) {
      setLoading(false);
    } else {
      const timer = setTimeout(() => {
        setLoading(false);
        sessionStorage.setItem('tryona_home_loaded', 'true');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const featuredCollections = [
    {
      id: 'casual',
      name: 'Casual',
      items: '120+ Items',
      image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=400&h=500&fit=crop',
      hot: false,
    },
    {
      id: 'formal',
      name: 'Formal',
      items: '85+ Items',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
      hot: false,
    },
    {
      id: 'traditional',
      name: 'Traditional',
      items: '200+ Items',
      image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=500&fit=crop',
      hot: false,
    },
    {
      id: 'trending',
      name: 'Trending',
      items: 'New Arrivals',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop',
      hot: true,
    },
  ];

  const howItWorks = [
    {
      icon: Camera,
      step: '1. Upload Photo',
      description: 'Take a quick full-body photo or upload one from your gallery. Our AI ensures privacy and accuracy.',
    },
    {
      icon: User,
      step: '2. Get 3D Avatar',
      description: 'Watch as our engine creates your personalized 3D twin with your exact measurements in seconds.',
    },
    {
      icon: Shirt,
      step: '3. Try Outfits',
      description: 'Mix and match thousands of items. See fit scores, fabric drape, and get styling advice instantly.',
    },
  ];

  // Get 4 products from each category
  const menProducts = getProductsByGender('men').slice(0, 4);
  const womenProducts = getProductsByGender('women').slice(0, 4);
  const kidsProducts = getProductsByGender('kids').slice(0, 4);

  const ProductSection = ({ title, products, gender }) => (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-[20px] font-bold text-gray-900 uppercase">{title}</h2>
          
          </div>
          <button
            onClick={() => navigate(`/gender/${gender}`)}
            className="text-sm font-medium text-gray-600 hover:text-black flex items-center gap-1"
          >
            View All <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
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
      </div>
    </section>
  );

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-white" style={{ marginTop: '82px' }}>
      {/* Hero Section */}
      <section className="relative h-[85vh] max-h-[800px] overflow-hidden">
        <img
         src="https://i.ibb.co/wZg9BScS/2048.webp"
          alt="Virtual Try-On Experience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="max-w-lg">
              <h1 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2 leading-tight">
                Try Before You Buy,
              </h1>
              <h1 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-6">
                Virtually
              </h1>
              <p className="text-white/90 text-sm md:text-base mb-8 leading-relaxed">
                Experience the world's most accurate AI-powered fitting room. Upload a photo and see how any outfit fits your unique body type instantly.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate('/account')}
                  className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-full flex items-center gap-2 transition-colors"
                >
                  <Camera size={18} />
                  Create Avatar
                </button>
                <button
                  onClick={() => navigate('/tryon')}
                  className="px-6 py-3 bg-transparent border-2 border-white text-white hover:bg-white hover:text-black font-semibold rounded-full flex items-center gap-2 transition-colors"
                >
                  <Shirt size={18} />
                  Explore Try-On
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">How It Works</h2>
          <p className="text-gray-500 mb-10">Get your perfect virtual fit in three simple steps.</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {howItWorks.map((item, idx) => (
              <div
  key={idx}
  onClick={() => navigate('/account')}
  className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow cursor-pointer"
>
                <div className="w-14 h-14 bg-yellow-100 rounded-2xl flex items-center justify-center mb-5">
                  <item.icon size={24} className="text-yellow-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{item.step}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collections Section */}
   {/* Featured Collections Section */}
<section className="py-10 px-4 bg-gray-50">
  <div className="max-w-6xl mx-auto">
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Featured Collections</h2>
  </div>
</section>

      {/* Men Products Section */}
      <ProductSection title="Men" products={menProducts} gender="men" />

      {/* Women Products Section */}
      <div className="bg-gray-50">
        <ProductSection title="Women" products={womenProducts} gender="women" />
      </div>

      {/* Kids Products Section */}
      <ProductSection title="Kids" products={kidsProducts} gender="kids" />
    </div>
  );
};

export default Home;