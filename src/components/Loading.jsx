import { useEffect, useState } from 'react';

const Loading = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(() => {
              onComplete?.();
            }, 500);
          }, 200);
          return 100;
        }
        return prev + 5;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Logo Animation */}
      <div className="relative mb-8">
        <h1
          className="text-5xl md:text-7xl font-black tracking-[0.3em] text-black"
        >
          TRYONA
        </h1>
        
        {/* Underline animation */}
        <div className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400"
          style={{ width: `${progress}%`, transition: 'width 0.1s ease-out' }}
        />
      </div>

      {/* Progress bar */}
      <div className="w-48 h-0.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Loading text */}
      <p className="mt-4 text-gray-500 text-xs tracking-[0.5em] uppercase">
        {progress < 100 ? 'Loading...' : 'Welcome'}
      </p>

      {/* CSS for shimmer animation */}
      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
  );
};

export default Loading;