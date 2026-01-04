import { useState, useEffect } from 'react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import Loading from '../components/Loading';

const StoreLocator = () => {
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState('all');

  const stores = [
    {
      id: 1,
      name: 'TRYONA Gulberg',
      city: 'Lahore',
      address: '123 MM Alam Road, Gulberg III, Lahore',
      phone: '+92 42 1234567',
      hours: 'Mon-Sun: 11AM - 10PM',
      image: 'https://picsum.photos/seed/store1/400/300'
    },
    {
      id: 2,
      name: 'TRYONA DHA',
      city: 'Lahore',
      address: '456 Y Block, DHA Phase 3, Lahore',
      phone: '+92 42 2345678',
      hours: 'Mon-Sun: 11AM - 10PM',
      image: 'https://picsum.photos/seed/store2/400/300'
    },
    {
      id: 3,
      name: 'TRYONA Packages Mall',
      city: 'Lahore',
      address: 'Shop G-12, Packages Mall, Walton Road, Lahore',
      phone: '+92 42 3456789',
      hours: 'Mon-Sun: 10AM - 10PM',
      image: 'https://picsum.photos/seed/store3/400/300'
    },
    {
      id: 4,
      name: 'TRYONA Clifton',
      city: 'Karachi',
      address: '789 Block 4, Clifton, Karachi',
      phone: '+92 21 1234567',
      hours: 'Mon-Sun: 11AM - 10PM',
      image: 'https://picsum.photos/seed/store4/400/300'
    },
    {
      id: 5,
      name: 'TRYONA Dolmen Mall',
      city: 'Karachi',
      address: 'Shop F-23, Dolmen Mall Clifton, Karachi',
      phone: '+92 21 2345678',
      hours: 'Mon-Sun: 10AM - 10PM',
      image: 'https://picsum.photos/seed/store5/400/300'
    },
    {
      id: 6,
      name: 'TRYONA F-7',
      city: 'Islamabad',
      address: '321 Jinnah Super, F-7 Markaz, Islamabad',
      phone: '+92 51 1234567',
      hours: 'Mon-Sun: 11AM - 9PM',
      image: 'https://picsum.photos/seed/store6/400/300'
    },
    {
      id: 7,
      name: 'TRYONA Centaurus',
      city: 'Islamabad',
      address: 'Shop 2-15, Centaurus Mall, Islamabad',
      phone: '+92 51 2345678',
      hours: 'Mon-Sun: 10AM - 10PM',
      image: 'https://picsum.photos/seed/store7/400/300'
    },
    {
      id: 8,
      name: 'TRYONA Saddar',
      city: 'Peshawar',
      address: '45 Saddar Road, Peshawar Cantt',
      phone: '+92 91 1234567',
      hours: 'Mon-Sat: 10AM - 9PM',
      image: 'https://picsum.photos/seed/store8/400/300'
    }
  ];

  const cities = ['all', 'Lahore', 'Karachi', 'Islamabad', 'Peshawar'];

  const filteredStores = selectedCity === 'all' 
    ? stores 
    : stores.filter(store => store.city === selectedCity);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50" style={{ marginTop: '82px' }}>
      {/* Hero */}
      <div className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Store Locator</h1>
          <p className="text-gray-400">Find a TRYONA store near you</p>
        </div>
      </div>

      {/* City Filter */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {cities.map(city => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCity === city
                  ? 'bg-black text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {city === 'all' ? 'All Cities' : city}
            </button>
          ))}
        </div>

        {/* Stores Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map(store => (
            <div key={store.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src={store.image} 
                  alt={store.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-lg">{store.name}</h3>
                  <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded">
                    {store.city}
                  </span>
                </div>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3 text-gray-600">
                    <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                    <span>{store.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Phone size={18} className="flex-shrink-0" />
                    <span>{store.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Clock size={18} className="flex-shrink-0" />
                    <span>{store.hours}</span>
                  </div>
                </div>

                <button className="w-full mt-4 py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                  <Navigation size={18} />
                  Get Directions
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredStores.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No stores found in {selectedCity}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreLocator;