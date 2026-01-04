import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { Check, Truck, CreditCard, Wallet } from 'lucide-react';
import Loading from '../components/Loading';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, getTotalPrice, clearCart, parsePrice } = useContext(CartContext);
  const [loading, setLoading] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    shippingMethod: 'standard',
    paymentMethod: 'cod',
  });

  const [errors, setErrors] = useState({});

  const subtotal = cartItems.reduce(
    (total, item) => total + (parsePrice(item.currentPrice) * item.quantity),
    0
  );

  const shippingCost = formData.shippingMethod === 'express' ? 500 : 0;
  const total = subtotal + shippingCost;

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = 'Required';
    if (!formData.lastName) newErrors.lastName = 'Required';
    if (!formData.email) newErrors.email = 'Required';
    if (!formData.phone) newErrors.phone = 'Required';
    if (!formData.address) newErrors.address = 'Required';
    if (!formData.city) newErrors.city = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setOrderPlaced(true);
    clearCart();

    setTimeout(() => navigate('/'), 3000);
  };

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ marginTop: '82px' }}>
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Your bag is empty</h1>
          <button
            onClick={() => navigate('/')}
            className="px-8 py-3 bg-black text-white font-bold rounded hover:bg-gray-800"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50" style={{ marginTop: '82px' }}>
        <div className="text-center bg-white p-12 rounded-xl shadow-lg">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed!</h1>
          <p className="text-gray-600 mb-6">Thank you for your purchase.</p>
          <p className="text-sm text-gray-400">Redirecting to home...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" style={{ marginTop: '82px' }}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            <form onSubmit={handlePlaceOrder}>
              {/* Contact Info */}
              <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
                <h2 className="text-lg font-bold mb-4">Contact Information</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="First Name"
                      className={`w-full px-4 py-3 border rounded-lg ${errors.firstName ? 'border-red-500' : 'border-gray-300'}`}
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Last Name"
                      className={`w-full px-4 py-3 border rounded-lg ${errors.lastName ? 'border-red-500' : 'border-gray-300'}`}
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Email"
                      className={`w-full px-4 py-3 border rounded-lg ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Phone Number"
                      className={`w-full px-4 py-3 border rounded-lg ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                    />
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
                <h2 className="text-lg font-bold mb-4">Delivery Address</h2>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Street Address"
                  rows="2"
                  className={`w-full px-4 py-3 border rounded-lg mb-4 ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
                />
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="City"
                    className={`w-full px-4 py-3 border rounded-lg ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    placeholder="Postal Code (Optional)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
                <h2 className="text-lg font-bold mb-4">Shipping Method</h2>
                <div className="space-y-3">
                  <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${formData.shippingMethod === 'standard' ? 'border-black bg-gray-50' : 'border-gray-300'}`}>
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="standard"
                      checked={formData.shippingMethod === 'standard'}
                      onChange={handleInputChange}
                      className="w-4 h-4 mr-4"
                    />
                    <Truck size={20} className="mr-3 text-gray-600" />
                    <div className="flex-1">
                      <p className="font-medium">Standard Delivery (3-5 days)</p>
                      <p className="text-sm text-gray-500">Free</p>
                    </div>
                    <span className="font-bold text-green-600">FREE</span>
                  </label>
                  <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${formData.shippingMethod === 'express' ? 'border-black bg-gray-50' : 'border-gray-300'}`}>
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="express"
                      checked={formData.shippingMethod === 'express'}
                      onChange={handleInputChange}
                      className="w-4 h-4 mr-4"
                    />
                    <Truck size={20} className="mr-3 text-gray-600" />
                    <div className="flex-1">
                      <p className="font-medium">Express Delivery (1-2 days)</p>
                      <p className="text-sm text-gray-500">PKR 500</p>
                    </div>
                    <span className="font-bold">PKR 500</span>
                  </label>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
                <h2 className="text-lg font-bold mb-4">Payment Method</h2>
                <div className="space-y-3">
                  <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${formData.paymentMethod === 'cod' ? 'border-black bg-gray-50' : 'border-gray-300'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleInputChange}
                      className="w-4 h-4 mr-4"
                    />
                    <Wallet size={20} className="mr-3 text-gray-600" />
                    <span className="font-medium">Cash on Delivery</span>
                  </label>
                  <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${formData.paymentMethod === 'card' ? 'border-black bg-gray-50' : 'border-gray-300'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleInputChange}
                      className="w-4 h-4 mr-4"
                    />
                    <CreditCard size={20} className="mr-3 text-gray-600" />
                    <span className="font-medium">Credit/Debit Card</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-black text-white font-bold rounded-lg hover:bg-gray-800 transition-colors"
              >
                Place Order • PKR {total.toLocaleString()}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <h2 className="text-lg font-bold mb-4">Order Summary</h2>
              
              <div className="space-y-4 max-h-64 overflow-y-auto mb-4">
                {cartItems.map((item, idx) => (
                  <div key={`${item.id}-${item.size}-${idx}`} className="flex gap-3">
                    <div className="w-16 h-20 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.title}</p>
                      <p className="text-xs text-gray-500">Size: {item.size} × {item.quantity}</p>
                      <p className="text-sm font-bold mt-1">
                        PKR {(parsePrice(item.currentPrice) * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span>PKR {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className={shippingCost === 0 ? 'text-green-600' : ''}>
                    {shippingCost === 0 ? 'FREE' : `PKR ${shippingCost}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total</span>
                  <span>PKR {total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;