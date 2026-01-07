import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Upload, RefreshCw, Edit3, ZoomIn, ZoomOut, ChevronDown } from 'lucide-react';
import Loading from '../components/Loading';

const Account = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  // User data
  const [userData, setUserData] = useState({
    fullName: 'Alex Morgan',
    email: 'alex.morgan@example.com',
    password: '••••••••',
    memberSince: '2023',
    tryOns: 24,
    savedLooks: 8,
  });

  // Avatar data
  const [avatarData, setAvatarData] = useState({
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
    bodyType: 'Athletic / Rectangular',
    height: 175,
    recommendedSize: 'Medium (US 8)',
    lastUpdated: '2 days ago',
  });

  // Form data for login/signup
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
  });

  // Edit mode
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({ ...userData });

  useEffect(() => {
    const user = localStorage.getItem('tryona_user');
    if (user) {
      const parsed = JSON.parse(user);
      setUserData(prev => ({ ...prev, ...parsed }));
      setIsLoggedIn(true);
    }
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const user = {
      fullName: formData.fullName || 'Alex Morgan',
      email: formData.email,
    };
    localStorage.setItem('tryona_user', JSON.stringify(user));
    setUserData(prev => ({ ...prev, ...user }));
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('tryona_user');
    setIsLoggedIn(false);
  };

  const handleSaveChanges = () => {
    setUserData(editData);
    localStorage.setItem('tryona_user', JSON.stringify(editData));
    setEditMode(false);
  };

  const handleUploadPhoto = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setAvatarData(prev => ({
          ...prev,
          image: event.target.result,
          lastUpdated: 'Just now',
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRegenerate = () => {
    // Simulate regenerating avatar
    setAvatarData(prev => ({
      ...prev,
      lastUpdated: 'Just now',
    }));
  };

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  // Login/Signup Form
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4" style={{ marginTop: '82px' }}>
        <div className="max-w-md w-full bg-white rounded-2xl shadow-sm p-8">
          <h1 className="text-2xl font-bold text-center mb-6">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>

          <form onSubmit={handleLogin} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                  placeholder="Enter your name"
                  required={!isLogin}
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-yellow-600 font-semibold hover:underline"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    );
  }

  // Profile Page with Avatar
  return (
    <div className="min-h-screen bg-gray-100" style={{ marginTop: '82px' }}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">My Profile</h1>
          <span className="text-sm text-gray-500">Member since {userData.memberSince}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Account Details */}
          <div className="lg:col-span-1 space-y-6">
            {/* User Card */}
            <div className="bg-white rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-gray-200 rounded-xl flex items-center justify-center">
                  <User size={24} className="text-gray-500" />
                </div>
                <div>
                  <h2 className="font-bold text-lg">{userData.fullName}</h2>
                  <p className="text-sm text-yellow-600">Premium Member</p>
                </div>
              </div>

              <div className="flex gap-8">
                <div>
                  <p className="text-2xl font-bold">{userData.tryOns}</p>
                  <p className="text-xs text-gray-500">TRY-ONS</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{userData.savedLooks}</p>
                  <p className="text-xs text-gray-500">SAVED LOOKS</p>
                </div>
              </div>
            </div>

            {/* Account Details Form */}
            <div className="bg-white rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-6">
                <User size={18} className="text-yellow-500" />
                <h3 className="font-bold">Account Details</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-500 uppercase mb-1">Full Name</label>
                  {editMode ? (
                    <input
                      type="text"
                      value={editData.fullName}
                      onChange={(e) => setEditData({ ...editData, fullName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                    />
                  ) : (
                    <p className="text-gray-900">{userData.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs text-gray-500 uppercase mb-1">Email Address</label>
                  {editMode ? (
                    <input
                      type="email"
                      value={editData.email}
                      onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                    />
                  ) : (
                    <p className="text-gray-900">{userData.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs text-gray-500 uppercase mb-1">Password</label>
                  <p className="text-gray-900">{userData.password}</p>
                </div>

                <button className="text-sm text-yellow-600 hover:underline">
                  Change Password
                </button>

                {editMode ? (
                  <button
                    onClick={handleSaveChanges}
                    className="w-full py-2 bg-black text-white font-semibold rounded-lg hover:bg-gray-800"
                  >
                    Save Changes
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditData({ ...userData });
                      setEditMode(true);
                    }}
                    className="w-full py-2 bg-black text-white font-semibold rounded-lg hover:bg-gray-800"
                  >
                    Edit Profile
                  </button>
                )}
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50"
            >
              Sign Out
            </button>
          </div>

          {/* Right Column - Digital Avatar */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6">
              {/* Avatar Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <User size={18} className="text-yellow-500" />
                  <h3 className="font-bold">My Digital Avatar</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleRegenerate}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
                  >
                    <RefreshCw size={16} />
                    Regenerate
                  </button>
                  <button
                    onClick={handleUploadPhoto}
                    className="flex items-center gap-2 px-4 py-2 text-sm bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400"
                  >
                    <Upload size={16} />
                    Upload Photo
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              </div>
              
              <p className="text-sm text-gray-500 mb-6">Last updated {avatarData.lastUpdated}</p>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Avatar Image */}
                <div className="relative bg-gray-100 rounded-xl overflow-hidden aspect-[3/4]">
                  <img
                    src={avatarData.image}
                    alt="Digital Avatar"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Zoom Controls */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    <button className="p-2 bg-white/90 rounded-full hover:bg-white shadow">
                      <ZoomIn size={18} />
                    </button>
                    <button className="p-2 bg-white/90 rounded-full hover:bg-white shadow">
                      <ZoomOut size={18} />
                    </button>
                  </div>
                </div>

                {/* Avatar Details */}
                <div className="space-y-6">
                  {/* Body Type */}
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500 uppercase">Body Type</span>
                      <Edit3 size={14} className="text-gray-400" />
                    </div>
                    <p className="font-semibold text-gray-900">{avatarData.bodyType}</p>
                    <div className="mt-2 h-2 bg-yellow-400 rounded-full w-3/4"></div>
                  </div>

                  {/* Height */}
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500 uppercase">Height</span>
                      <Edit3 size={14} className="text-gray-400" />
                    </div>
                    <p className="font-semibold text-gray-900">{avatarData.height} cm</p>
                  </div>

                  {/* Recommended Size */}
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500 uppercase">Recommended Size</span>
                      <Edit3 size={14} className="text-gray-400" />
                    </div>
                    <p className="font-semibold text-gray-900">{avatarData.recommendedSize}</p>
                    <p className="text-xs text-gray-500 mt-1">Based on 12 recent try-ons</p>
                  </div>

                  {/* Edit Measurements Button */}
                  <button
                    onClick={() => navigate('/measurements')}
                    className="w-full py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2"
                  >
                    <Edit3 size={16} />
                    Edit Measurements Manually
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;