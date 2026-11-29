import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getSettings } from '../services/api';

const HeroSection = () => {
  const [settings, setSettings] = useState({});
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    getSettings().then(data => setSettings(data));
  }, []);

  const images = settings.heroImages || [];
  
  useEffect(() => {
    if (images.length > 1) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % images.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [images.length]);

  // Admin se settings - agar Admin me nahi hai to ye default chalega
  const showTitle = settings.heroShowTitle !== false; // Default ON
  const showSubtitle = settings.heroShowSubtitle !== false;
  const showButton = settings.heroShowButton !== false;
  const buttonText = settings.heroButtonText || "Shop Masalas";
  const buttonLink = settings.heroButtonLink || "/shop";
  const textAlign = settings.heroTextAlign || "left"; // left / center / right
  const overlayOpacity = settings.heroOverlayOpacity ?? 0.45; // 0 se 0.8 tak
  const badgeText = settings.heroBadgeText || "BROZENTO PREMIUM";

  const alignClass = textAlign === 'center' ? 'items-center text-center mx-auto' : textAlign === 'right' ? 'items-end text-right ml-auto' : 'items-start text-left';

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="relative w-full overflow-hidden bg-black">
      {/* FULL SCREEN BANNER - Shopify Style */}
      <div className="relative w-full h-[520px] md:h-[650px] lg:h-[720px]">
        
        {/* Video ya Image Background - FULL COVER */}
        {settings.heroVideoUrl ? (
          <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
            <source src={settings.heroVideoUrl} type="video/mp4" />
          </video>
        ) : images.length > 0 ? (
          images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
            />
          ))
        ) : (
          <div className="absolute inset-0 w-full h-full bg-[#c40000]" />
        )}
        
        {/* Black Overlay - Taake Text Saaf Nazar Aaye */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"
          style={{ opacity: overlayOpacity + 0.4 }}
        />

        {/* Text Content */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className={`container mx-auto px-4 md:px-8 flex flex-col max-w-3xl ${alignClass}`}>
            
            {showTitle && (
              <>
                <span className="bg-white/20 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-bold tracking-widest mb-4 inline-block border border-white/30">
                  {badgeText}
                </span>
                <h2 
                  className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-4 drop-shadow-lg"
                  style={{ color: settings.heroTitleColor || '#ffffff' }}
                >
                  {settings.heroTitle || "Restaurant Taste At Your Home."}
                </h2>
              </>
            )}

            {showSubtitle && (
              <p className="text-white/90 font-medium mb-8 text-base md:text-xl max-w-xl drop-shadow-md">
                {settings.heroSubtitle || "Premium restaurant masalas aur injectors."}
              </p>
            )}

            {showButton && (
              <div className="flex flex-wrap gap-3">
                <Link 
                  to={buttonLink} 
                  className="bg-black text-white px-8 py-3.5 rounded-full font-bold inline-flex items-center gap-2 hover:bg-white hover:text-black transition shadow-xl"
                >
                  {buttonText} <ArrowRight size={20} />
                </Link>
                <Link 
                  to="/shop" 
                  className="bg-white/15 backdrop-blur-md border border-white/40 text-white px-8 py-3.5 rounded-full font-bold inline-flex items-center gap-2 hover:bg-white hover:text-black transition"
                >
                  View All Products
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Prev / Next Arrows - Shopify jese */}
        {images.length > 1 && (
          <>
            <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white text-white hover:text-black backdrop-blur-md p-3 rounded-full transition">
              <ChevronLeft size={22} />
            </button>
            <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white text-white hover:text-black backdrop-blur-md p-3 rounded-full transition">
              <ChevronRight size={22} />
            </button>
          </>
        )}

        {/* Slider Dots */}
        {images.length > 1 && (
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-20">
            {images.map((_, index) => (
              <button 
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`rounded-full transition-all ${currentSlide === index ? 'bg-white w-8 h-2.5' : 'bg-white/50 w-2.5 h-2.5'}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroSection;