import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Camera, X, Download, RotateCcw, Palette, ZoomIn, ZoomOut, FlipHorizontal, ShoppingBag } from 'lucide-react';
import Loading from '../components/Loading';

const TryOn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [selectedColor, setSelectedColor] = useState('black');
  const [screenshot, setScreenshot] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [mirrored, setMirrored] = useState(true);

  const product = location.state?.product || {
    id: 'default',
    title: 'Premium Winter Coat',
    currentPrice: 'PKR 7,999',
    image: 'https://picsum.photos/seed/tryonproduct/300/400'
  };

  const colors = [
    { name: 'Black', value: 'black', hex: '#000000' },
    { name: 'Navy', value: 'navy', hex: '#001F3F' },
    { name: 'Charcoal', value: 'charcoal', hex: '#36454F' },
    { name: 'Brown', value: 'brown', hex: '#8B4513' },
    { name: 'Beige', value: 'beige', hex: '#F5F5DC' },
    { name: 'Olive', value: 'olive', hex: '#808000' },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const startCamera = async () => {
    try {
      setCameraError('');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      setCameraError('Unable to access camera. Please check permissions.');
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
    }
    setCameraActive(false);
    setScreenshot(null);
  };

  const capturePhoto = () => {
    if (!canvasRef.current || !videoRef.current) return;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    if (mirrored) {
      context.translate(canvas.width, 0);
      context.scale(-1, 1);
    }
    context.drawImage(video, 0, 0);
    setScreenshot(canvas.toDataURL('image/png'));
  };

  const downloadPhoto = () => {
    if (!screenshot) return;
    const link = document.createElement('a');
    link.href = screenshot;
    link.download = `tryona-tryon-${Date.now()}.png`;
    link.click();
  };

  if (loading) {
    return <Loading onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-100" style={{ marginTop: '82px' }}>
      {/* Header */}
      <div className="bg-black text-white py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Virtual Try-On</h1>
            <p className="text-gray-400 text-sm">See how it looks on you</p>
          </div>
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full">
            <X size={24} />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Camera Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="relative bg-gray-900 aspect-video">
                {cameraActive ? (
                  <>
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                      style={{ transform: mirrored ? 'scaleX(-1)' : 'none' }}
                    />
                    <canvas ref={canvasRef} className="hidden" />
                  </>
                ) : screenshot ? (
                  <img src={screenshot} alt="Captured" className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-4">
                      <Camera size={36} className="text-white/60" />
                    </div>
                    <p className="text-lg font-medium mb-1">Camera Preview</p>
                    <p className="text-white/60 text-sm">Click Start Camera to begin</p>
                    {cameraError && <p className="text-red-400 text-sm mt-4">{cameraError}</p>}
                  </div>
                )}

                {cameraActive && !screenshot && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                    <button onClick={() => setZoom(Math.max(1, zoom - 0.1))} className="p-2 bg-black/50 rounded-full text-white">
                      <ZoomOut size={18} />
                    </button>
                    <button onClick={() => setMirrored(!mirrored)} className="p-2 bg-black/50 rounded-full text-white">
                      <FlipHorizontal size={18} />
                    </button>
                    <button onClick={() => setZoom(Math.min(2, zoom + 0.1))} className="p-2 bg-black/50 rounded-full text-white">
                      <ZoomIn size={18} />
                    </button>
                  </div>
                )}
              </div>

              <div className="p-4 border-t flex flex-wrap gap-3 justify-center">
                {!cameraActive && !screenshot && (
                  <button onClick={startCamera} className="px-6 py-3 bg-black text-white font-medium rounded-lg flex items-center gap-2">
                    <Camera size={18} /> Start Camera
                  </button>
                )}
                {cameraActive && !screenshot && (
                  <>
                    <button onClick={capturePhoto} className="px-6 py-3 bg-yellow-400 text-black font-medium rounded-lg flex items-center gap-2">
                      <Camera size={18} /> Capture
                    </button>
                    <button onClick={stopCamera} className="px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg">
                      Stop
                    </button>
                  </>
                )}
                {screenshot && (
                  <>
                    <button onClick={downloadPhoto} className="px-6 py-3 bg-green-500 text-white font-medium rounded-lg flex items-center gap-2">
                      <Download size={18} /> Download
                    </button>
                    <button onClick={() => setScreenshot(null)} className="px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg flex items-center gap-2">
                      <RotateCcw size={18} /> Retake
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Steps */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {['Start camera', 'Select color', 'Capture photo'].map((step, i) => (
                <div key={i} className="bg-white rounded-lg p-3 text-center">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="font-bold text-yellow-600 text-sm">{i + 1}</span>
                  </div>
                  <p className="text-xs text-gray-600">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Product */}
            <div className="bg-white rounded-xl p-4">
              <h3 className="font-semibold mb-3">Selected Product</h3>
              <div className="flex gap-3">
                <div className="w-20 h-24 bg-gray-100 rounded-lg overflow-hidden">
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-medium text-sm">{product.title}</p>
                  <p className="text-lg font-bold mt-1">{product.currentPrice}</p>
                </div>
              </div>
            </div>

            {/* Colors */}
            <div className="bg-white rounded-xl p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Palette size={18} /> Select Color
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColor(color.value)}
                    className={`p-2 rounded-lg border-2 ${selectedColor === color.value ? 'border-black' : 'border-gray-200'}`}
                  >
                    <div className="w-full aspect-square rounded-md mb-1" style={{ backgroundColor: color.hex }} />
                    <p className="text-xs text-center">{color.name}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-xl p-4 space-y-3">
              <button
                onClick={() => navigate(`/products/${product.id}`)}
                className="w-full py-3 bg-black text-white font-medium rounded-lg flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} /> Add to Cart
              </button>
              <button
                onClick={() => navigate('/')}
                className="w-full py-3 border border-gray-300 text-gray-700 font-medium rounded-lg"
              >
                Continue Shopping
              </button>
            </div>

            {/* Tips */}
            <div className="bg-yellow-50 rounded-xl p-4">
              <h4 className="font-semibold text-sm mb-2">Tips for best results</h4>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• Use good lighting</li>
                <li>• Stand at arm's length from camera</li>
                <li>• Wear fitted clothing</li>
                <li>• Use a plain background</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TryOn;