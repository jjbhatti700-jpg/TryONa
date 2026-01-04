import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides } from '../../data/products';

const HeroCarousel = ({ activeGender }) => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = heroSlides[activeGender] || heroSlides.men;

  useEffect(() => {
    setCurrentSlide(0);
  }, [activeGender]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const handleExplore = (slide) => {
    // Navigate to the appropriate category page
    if (slide.link) {
      navigate(slide.link);
    } else {
      navigate(`/gender/${activeGender}`);
    }
  };

  return (
    <section className="relative" style={{ marginTop: '82px' }}>
      <div className="relative h-[50vh] md:h-[70vh] max-h-[600px] overflow-hidden">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-4 w-full">
                <div className="max-w-lg">
                  <span className="inline-block px-3 py-1 bg-yellow-400 text-black text-xs font-bold rounded mb-4">
                    {slide.category || activeGender.toUpperCase()}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-3 leading-tight">
                    {slide.title}
                  </h2>
                  <p className="text-white/80 text-sm md:text-base mb-6">
                    {slide.subtitle}
                  </p>
                  <button
                    onClick={() => handleExplore(slide)}
                    className="px-6 py-3 bg-white text-black font-semibold rounded hover:bg-yellow-400 transition-colors"
                  >
                    Explore Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors"
        >
          <ChevronRight size={24} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentSlide ? 'bg-white w-6' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;