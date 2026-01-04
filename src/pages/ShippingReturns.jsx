import { useState, useEffect } from 'react';
import { Truck, RotateCcw, Clock, MapPin, Package, CheckCircle } from 'lucide-react';
import Loading from '../components/Loading';

const ShippingReturns = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('shipping');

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
          <h1 className="text-4xl font-bold mb-4">Shipping & Returns</h1>
          <p className="text-gray-400">Everything you need to know about delivery and returns</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('shipping')}
            className={`flex-1 py-4 rounded-lg font-semibold transition-all ${
              activeTab === 'shipping'
                ? 'bg-black text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Truck className="inline-block mr-2" size={20} />
            Shipping
          </button>
          <button
            onClick={() => setActiveTab('returns')}
            className={`flex-1 py-4 rounded-lg font-semibold transition-all ${
              activeTab === 'returns'
                ? 'bg-black text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <RotateCcw className="inline-block mr-2" size={20} />
            Returns
          </button>
        </div>

        {/* Shipping Content */}
        {activeTab === 'shipping' && (
          <div className="space-y-8">
            {/* Delivery Options */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Truck className="text-yellow-500" />
                Delivery Options
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">Standard Delivery</h3>
                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">FREE</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">3-5 Business Days</p>
                  <p className="text-gray-500 text-sm">Free on orders above PKR 2,000. PKR 199 for orders below.</p>
                </div>
                
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">Express Delivery</h3>
                    <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded">PKR 500</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">1-2 Business Days</p>
                  <p className="text-gray-500 text-sm">Available in major cities only (Lahore, Karachi, Islamabad).</p>
                </div>
              </div>
            </div>

            {/* Delivery Areas */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <MapPin className="text-yellow-500" />
                Delivery Areas
              </h2>
              <p className="text-gray-600 mb-4">
                We deliver across Pakistan! Here are our estimated delivery times by region:
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold">Major Cities</h4>
                  <p className="text-sm text-gray-600">Lahore, Karachi, Islamabad</p>
                  <p className="text-yellow-600 font-semibold mt-2">1-3 Days</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold">Provincial Capitals</h4>
                  <p className="text-sm text-gray-600">Peshawar, Quetta, etc.</p>
                  <p className="text-yellow-600 font-semibold mt-2">3-5 Days</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold">Other Areas</h4>
                  <p className="text-sm text-gray-600">All other cities & towns</p>
                  <p className="text-yellow-600 font-semibold mt-2">5-7 Days</p>
                </div>
              </div>
            </div>

            {/* Order Tracking */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Package className="text-yellow-500" />
                Order Tracking
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={18} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Order Confirmation</h4>
                    <p className="text-sm text-gray-600">You'll receive an email and SMS confirming your order.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={18} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Order Dispatched</h4>
                    <p className="text-sm text-gray-600">We'll send you a tracking number once your order ships.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={18} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Out for Delivery</h4>
                    <p className="text-sm text-gray-600">The courier will contact you before delivery.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Returns Content */}
        {activeTab === 'returns' && (
          <div className="space-y-8">
            {/* Return Policy */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <RotateCcw className="text-yellow-500" />
                Return Policy
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>We want you to be completely satisfied with your purchase. If you're not happy, you can return most items within <strong>30 days</strong> of delivery.</p>
                
                <h3 className="font-semibold text-black mt-6">Return Conditions:</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Items must be unworn, unwashed, and in original condition</li>
                  <li>All original tags must be attached</li>
                  <li>Items must be in original packaging</li>
                  <li>Proof of purchase (order confirmation or receipt) is required</li>
                </ul>

                <h3 className="font-semibold text-black mt-6">Non-Returnable Items:</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Underwear and intimate apparel (for hygiene reasons)</li>
                  <li>Swimwear with removed hygiene seal</li>
                  <li>Personalized or customized items</li>
                  <li>Items marked as "Final Sale"</li>
                </ul>
              </div>
            </div>

            {/* How to Return */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Clock className="text-yellow-500" />
                How to Return
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">1</div>
                  <div>
                    <h4 className="font-semibold">Initiate Return</h4>
                    <p className="text-sm text-gray-600">Log into your account, go to Order History, and click "Request Return" on the item you want to return.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">2</div>
                  <div>
                    <h4 className="font-semibold">Pack the Item</h4>
                    <p className="text-sm text-gray-600">Pack the item securely in its original packaging with all tags attached.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">3</div>
                  <div>
                    <h4 className="font-semibold">Schedule Pickup</h4>
                    <p className="text-sm text-gray-600">Our courier will pick up the package from your address. Alternatively, you can drop it at any TCS Express Center.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">4</div>
                  <div>
                    <h4 className="font-semibold">Receive Refund</h4>
                    <p className="text-sm text-gray-600">Once we receive and inspect the item, your refund will be processed within 5-7 business days.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Exchanges */}
            <div className="bg-yellow-50 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4">Need a Different Size?</h2>
              <p className="text-gray-600 mb-4">
                Size exchanges are <strong>FREE</strong>! Simply select "Exchange" instead of "Return" when initiating your request, 
                and choose your new size. We'll ship the new size as soon as we receive your return.
              </p>
              <a href="/contact" className="inline-block px-6 py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800">
                Contact Support
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShippingReturns;