import { useState, useEffect } from 'react';
import { Search, Package, Truck, CheckCircle, MapPin } from 'lucide-react';
import Loading from '../components/Loading';

const TrackOrder = () => {
  const [loading, setLoading] = useState(true);
  const [orderNumber, setOrderNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleTrack = (e) => {
    e.preventDefault();
    setError('');
    
    if (!orderNumber.trim()) {
      setError('Please enter an order number');
      return;
    }

    // Simulate tracking result
    if (orderNumber.toLowerCase().startsWith('try')) {
      setTrackingResult({
        orderNumber: orderNumber.toUpperCase(),
        status: 'In Transit',
        estimatedDelivery: 'January 6, 2024',
        items: [
          { name: 'Premium Wool Coat', size: 'M', qty: 1 },
          { name: 'Cable Knit Sweater', size: 'L', qty: 2 },
        ],
        timeline: [
          { status: 'Order Placed', date: 'Jan 1, 2024 - 10:30 AM', completed: true },
          { status: 'Order Confirmed', date: 'Jan 1, 2024 - 11:00 AM', completed: true },
          { status: 'Dispatched', date: 'Jan 2, 2024 - 2:00 PM', completed: true },
          { status: 'In Transit', date: 'Jan 3, 2024 - 9:00 AM', completed: true, current: true },
          { status: 'Out for Delivery', date: 'Expected', completed: false },
          { status: 'Delivered', date: 'Expected Jan 6', completed: false },
        ]
      });
    } else {
      setError('Order not found. Please check your order number and try again.');
      setTrackingResult(null);
    }
  };

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50" style={{ marginTop: '82px' }}>
      {/* Hero */}
      <div className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Track Your Order</h1>
          <p className="text-gray-400">Enter your order number to see the delivery status</p>
        </div>
      </div>

      {/* Search Form */}
      <div className="max-w-2xl mx-auto px-4 -mt-8">
        <form onSubmit={handleTrack} className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="Enter order number (e.g., TRY123456)"
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-4 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
            >
              <Search size={20} />
              Track
            </button>
          </div>
          {error && (
            <p className="mt-4 text-red-500 text-sm">{error}</p>
          )}
        </form>
      </div>

      {/* Tracking Result */}
      {trackingResult && (
        <div className="max-w-2xl mx-auto px-4 py-8">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {/* Header */}
            <div className="bg-yellow-400 p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-black/60">Order Number</p>
                  <p className="text-xl font-bold">{trackingResult.orderNumber}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-black/60">Status</p>
                  <p className="text-xl font-bold text-green-700">{trackingResult.status}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-black/10">
                <p className="text-sm">
                  <span className="text-black/60">Estimated Delivery: </span>
                  <span className="font-semibold">{trackingResult.estimatedDelivery}</span>
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="p-6">
              <h3 className="font-bold mb-6">Tracking History</h3>
              <div className="space-y-6">
                {trackingResult.timeline.map((step, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.completed 
                          ? step.current 
                            ? 'bg-yellow-400' 
                            : 'bg-green-500'
                          : 'bg-gray-200'
                      }`}>
                        {step.completed ? (
                          step.current ? (
                            <Truck size={16} className="text-black" />
                          ) : (
                            <CheckCircle size={16} className="text-white" />
                          )
                        ) : (
                          <div className="w-2 h-2 bg-gray-400 rounded-full" />
                        )}
                      </div>
                      {idx < trackingResult.timeline.length - 1 && (
                        <div className={`w-0.5 h-12 ${step.completed ? 'bg-green-500' : 'bg-gray-200'}`} />
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <p className={`font-semibold ${step.current ? 'text-yellow-600' : step.completed ? 'text-gray-900' : 'text-gray-400'}`}>
                        {step.status}
                      </p>
                      <p className="text-sm text-gray-500">{step.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Items */}
            <div className="border-t p-6">
              <h3 className="font-bold mb-4">Order Items</h3>
              <div className="space-y-3">
                {trackingResult.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.name} (Size: {item.size})</span>
                    <span className="text-gray-900">x{item.qty}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Help */}
          <div className="mt-6 p-6 bg-gray-100 rounded-xl text-center">
            <p className="text-gray-600 mb-2">Need help with your order?</p>
            <a href="/contact" className="text-yellow-600 font-semibold hover:underline">
              Contact Customer Support
            </a>
          </div>
        </div>
      )}

      {/* Instructions */}
      {!trackingResult && (
        <div className="max-w-2xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package size={24} className="text-yellow-600" />
              </div>
              <h3 className="font-semibold mb-2">Find Order Number</h3>
              <p className="text-sm text-gray-600">Check your order confirmation email or SMS</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={24} className="text-yellow-600" />
              </div>
              <h3 className="font-semibold mb-2">Enter & Track</h3>
              <p className="text-sm text-gray-600">Enter your order number above and click Track</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin size={24} className="text-yellow-600" />
              </div>
              <h3 className="font-semibold mb-2">Stay Updated</h3>
              <p className="text-sm text-gray-600">See real-time delivery status and location</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackOrder;