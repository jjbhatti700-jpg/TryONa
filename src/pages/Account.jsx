import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Upload, RefreshCw, Edit3, ZoomIn, ZoomOut, Camera, Ruler, AlertCircle, Check, X } from 'lucide-react';
import Loading from '../components/Loading';

const Account = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [setupStep, setSetupStep] = useState(1); // 1: Avatar, 2: Measurements
  const [showMeasurementsModal, setShowMeasurementsModal] = useState(false);

  // User data
  const [userData, setUserData] = useState({
    fullName: '',
    email: '',
    password: '••••••••',
    memberSince: new Date().getFullYear(),
    tryOns: 0,
    savedLooks: 0,
  });

  // Avatar data
  const [avatarData, setAvatarData] = useState({
    image: null,
    hasAvatar: false,
    lastUpdated: null,
  });

  // Measurements data
  const [measurements, setMeasurements] = useState({
    height: '',
    weight: '',
    chest: '',
    waist: '',
    hips: '',
    bodyType: '',
    hasMeasurements: false,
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
    // Load user data
    const user = localStorage.getItem('tryona_user');
    if (user) {
      const parsed = JSON.parse(user);
      setUserData(prev => ({ ...prev, ...parsed }));
      setIsLoggedIn(true);
    }

    // Load avatar data
    const avatar = localStorage.getItem('tryona_avatar');
    if (avatar) {
      const parsedAvatar = JSON.parse(avatar);
      setAvatarData(parsedAvatar);
    }

    // Load measurements
    const savedMeasurements = localStorage.getItem('tryona_measurements');
    if (savedMeasurements) {
      setMeasurements(JSON.parse(savedMeasurements));
    }

    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const user = {
      fullName: formData.fullName || 'User',
      email: formData.email,
      memberSince: new Date().getFullYear(),
      tryOns: 0,
      savedLooks: 0,
    };
    localStorage.setItem('tryona_user', JSON.stringify(user));
    setUserData(prev => ({ ...prev, ...user }));
    setIsLoggedIn(true);

    // Show setup modal for new signups
    if (!isLogin) {
      setShowSetupModal(true);
      setSetupStep(1);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('tryona_user');
    localStorage.removeItem('tryona_avatar');
    localStorage.removeItem('tryona_measurements');
    setIsLoggedIn(false);
    setAvatarData({ image: null, hasAvatar: false, lastUpdated: null });
    setMeasurements({
      height: '',
      weight: '',
      chest: '',
      waist: '',
      hips: '',
      bodyType: '',
      hasMeasurements: false,
    });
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
        const newAvatarData = {
          image: event.target.result,
          hasAvatar: true,
          lastUpdated: 'Just now',
        };
        setAvatarData(newAvatarData);
        localStorage.setItem('tryona_avatar', JSON.stringify(newAvatarData));

        // If in setup modal, move to next step
        if (showSetupModal && setupStep === 1) {
          setSetupStep(2);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRegenerate = () => {
    if (avatarData.hasAvatar) {
      setAvatarData(prev => ({
        ...prev,
        lastUpdated: 'Just now',
      }));
    }
  };

  const handleSaveMeasurements = () => {
    const updatedMeasurements = {
      ...measurements,
      hasMeasurements: !!(measurements.height && measurements.bodyType),
    };
    setMeasurements(updatedMeasurements);
    localStorage.setItem('tryona_measurements', JSON.stringify(updatedMeasurements));
    setShowMeasurementsModal(false);
    setShowSetupModal(false);
  };

  const handleSkipSetup = () => {
    if (setupStep === 1) {
      setSetupStep(2);
    } else {
      setShowSetupModal(false);
    }
  };

  const getRecommendedSize = () => {
    if (!measurements.chest) return 'Not calculated';
    const chest = parseInt(measurements.chest);
    if (chest < 36) return 'Small (S)';
    if (chest < 40) return 'Medium (M)';
    if (chest < 44) return 'Large (L)';
    return 'Extra Large (XL)';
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
                  <h2 className="font-bold text-lg">{userData.fullName || 'User'}</h2>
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
                    <p className="text-gray-900">{userData.fullName || 'Not set'}</p>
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
                    <p className="text-gray-900">{userData.email || 'Not set'}</p>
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
                  {avatarData.hasAvatar && (
                    <button
                      onClick={handleRegenerate}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
                    >
                      <RefreshCw size={16} />
                      Regenerate
                    </button>
                  )}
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
              
              {avatarData.hasAvatar && (
                <p className="text-sm text-gray-500 mb-6">Last updated {avatarData.lastUpdated}</p>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                {/* Avatar Image */}
                <div className="relative bg-gray-100 rounded-xl overflow-hidden aspect-[3/4]">
                  {avatarData.hasAvatar ? (
                    <>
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
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                        <AlertCircle size={32} className="text-gray-400" />
                      </div>
                      <h4 className="font-semibold text-gray-700 mb-2">No Avatar Found</h4>
                      <p className="text-sm text-gray-500 mb-4">Upload a photo to create your digital avatar</p>
                      <button
                        onClick={handleUploadPhoto}
                        className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400"
                      >
                        <Camera size={16} />
                        Upload Photo
                      </button>
                    </div>
                  )}
                </div>

                {/* Avatar Details */}
                <div className="space-y-6">
                  {measurements.hasMeasurements ? (
                    <>
                      {/* Body Type */}
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500 uppercase">Body Type</span>
                          <button onClick={() => setShowMeasurementsModal(true)}>
                            <Edit3 size={14} className="text-gray-400 hover:text-black" />
                          </button>
                        </div>
                        <p className="font-semibold text-gray-900">{measurements.bodyType || 'Not set'}</p>
                        <div className="mt-2 h-2 bg-yellow-400 rounded-full w-3/4"></div>
                      </div>

                      {/* Height */}
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500 uppercase">Height</span>
                          <button onClick={() => setShowMeasurementsModal(true)}>
                            <Edit3 size={14} className="text-gray-400 hover:text-black" />
                          </button>
                        </div>
                        <p className="font-semibold text-gray-900">{measurements.height ? `${measurements.height} cm` : 'Not set'}</p>
                      </div>

                      {/* Recommended Size */}
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500 uppercase">Recommended Size</span>
                          <Edit3 size={14} className="text-gray-400" />
                        </div>
                        <p className="font-semibold text-gray-900">{getRecommendedSize()}</p>
                        <p className="text-xs text-gray-500 mt-1">Based on your measurements</p>
                      </div>
                    </>
                  ) : (
                    <div className="bg-gray-50 rounded-xl p-6 text-center">
                      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Ruler size={24} className="text-gray-400" />
                      </div>
                      <h4 className="font-semibold text-gray-700 mb-2">No Measurements Found</h4>
                      <p className="text-sm text-gray-500 mb-4">Add your measurements to get accurate size recommendations</p>
                      <button
                        onClick={() => setShowMeasurementsModal(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 mx-auto"
                      >
                        <Ruler size={16} />
                        Add Measurements
                      </button>
                    </div>
                  )}

                  {/* Edit Measurements Button */}
                  {measurements.hasMeasurements && (
                    <button
                      onClick={() => setShowMeasurementsModal(true)}
                      className="w-full py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2"
                    >
                      <Edit3 size={16} />
                      Edit Measurements Manually
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Setup Modal - After Signup */}
      {showSetupModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            {/* Step Indicator */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${setupStep >= 1 ? 'bg-yellow-500 text-black' : 'bg-gray-200 text-gray-500'}`}>
                1
              </div>
              <div className="w-12 h-1 bg-gray-200">
                <div className={`h-full ${setupStep >= 2 ? 'bg-yellow-500' : 'bg-gray-200'}`}></div>
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${setupStep >= 2 ? 'bg-yellow-500 text-black' : 'bg-gray-200 text-gray-500'}`}>
                2
              </div>
            </div>

            {setupStep === 1 ? (
              <>
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Camera size={28} className="text-yellow-600" />
                  </div>
                  <h2 className="text-xl font-bold mb-2">Create Your Avatar</h2>
                  <p className="text-gray-500 text-sm">Upload a full-body photo to create your digital avatar for virtual try-on</p>
                </div>

                {avatarData.hasAvatar ? (
                  <div className="text-center mb-6">
                    <div className="w-32 h-40 mx-auto rounded-lg overflow-hidden mb-3">
                      <img src={avatarData.image} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                    <p className="text-green-600 text-sm flex items-center justify-center gap-1">
                      <Check size={16} /> Photo uploaded successfully
                    </p>
                  </div>
                ) : (
                  <button
                    onClick={handleUploadPhoto}
                    className="w-full py-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-yellow-500 mb-6 flex flex-col items-center gap-2"
                  >
                    <Upload size={24} className="text-gray-400" />
                    <span className="text-sm text-gray-600">Click to upload photo</span>
                  </button>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={handleSkipSetup}
                    className="flex-1 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50"
                  >
                    Skip
                  </button>
                  <button
                    onClick={() => setSetupStep(2)}
                    className="flex-1 py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800"
                  >
                    Next
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Ruler size={28} className="text-yellow-600" />
                  </div>
                  <h2 className="text-xl font-bold mb-2">Add Your Measurements</h2>
                  <p className="text-gray-500 text-sm">Enter your measurements for accurate size recommendations</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 uppercase mb-1">Height (cm)</label>
                      <input
                        type="number"
                        value={measurements.height}
                        onChange={(e) => setMeasurements({ ...measurements, height: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                        placeholder="175"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 uppercase mb-1">Weight (kg)</label>
                      <input
                        type="number"
                        value={measurements.weight}
                        onChange={(e) => setMeasurements({ ...measurements, weight: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                        placeholder="70"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 uppercase mb-1">Chest (in)</label>
                      <input
                        type="number"
                        value={measurements.chest}
                        onChange={(e) => setMeasurements({ ...measurements, chest: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                        placeholder="40"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 uppercase mb-1">Waist (in)</label>
                      <input
                        type="number"
                        value={measurements.waist}
                        onChange={(e) => setMeasurements({ ...measurements, waist: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                        placeholder="32"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 uppercase mb-1">Hips (in)</label>
                      <input
                        type="number"
                        value={measurements.hips}
                        onChange={(e) => setMeasurements({ ...measurements, hips: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                        placeholder="38"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 uppercase mb-1">Body Type</label>
                    <select
                      value={measurements.bodyType}
                      onChange={(e) => setMeasurements({ ...measurements, bodyType: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                    >
                      <option value="">Select body type</option>
                      <option value="Athletic / Rectangular">Athletic / Rectangular</option>
                      <option value="Slim / Lean">Slim / Lean</option>
                      <option value="Regular / Average">Regular / Average</option>
                      <option value="Muscular / Built">Muscular / Built</option>
                      <option value="Plus Size">Plus Size</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleSkipSetup}
                    className="flex-1 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50"
                  >
                    Skip
                  </button>
                  <button
                    onClick={handleSaveMeasurements}
                    className="flex-1 py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800"
                  >
                    Save
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Measurements Modal - Edit */}
      {showMeasurementsModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Edit Measurements</h2>
              <button onClick={() => setShowMeasurementsModal(false)} className="p-1 hover:bg-gray-100 rounded">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 uppercase mb-1">Height (cm)</label>
                  <input
                    type="number"
                    value={measurements.height}
                    onChange={(e) => setMeasurements({ ...measurements, height: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                    placeholder="175"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 uppercase mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    value={measurements.weight}
                    onChange={(e) => setMeasurements({ ...measurements, weight: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                    placeholder="70"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 uppercase mb-1">Chest (in)</label>
                  <input
                    type="number"
                    value={measurements.chest}
                    onChange={(e) => setMeasurements({ ...measurements, chest: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                    placeholder="40"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 uppercase mb-1">Waist (in)</label>
                  <input
                    type="number"
                    value={measurements.waist}
                    onChange={(e) => setMeasurements({ ...measurements, waist: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                    placeholder="32"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 uppercase mb-1">Hips (in)</label>
                  <input
                    type="number"
                    value={measurements.hips}
                    onChange={(e) => setMeasurements({ ...measurements, hips: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                    placeholder="38"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-500 uppercase mb-1">Body Type</label>
                <select
                  value={measurements.bodyType}
                  onChange={(e) => setMeasurements({ ...measurements, bodyType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
                >
                  <option value="">Select body type</option>
                  <option value="Athletic / Rectangular">Athletic / Rectangular</option>
                  <option value="Slim / Lean">Slim / Lean</option>
                  <option value="Regular / Average">Regular / Average</option>
                  <option value="Muscular / Built">Muscular / Built</option>
                  <option value="Plus Size">Plus Size</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleSaveMeasurements}
              className="w-full py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800"
            >
              Save Measurements
            </button>
          </div>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};

export default Account;