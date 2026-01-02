import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { shopConfig } from '../data';
import GradientText from '../assets/GradientText';

// 1. Wrap in memo to prevent unnecessary re-renders
const Home = memo(() => {
  return (
    <div className="h-[80vh] flex flex-col items-center justify-center text-center px-4">
      
      {/* Brand Title */}
      {/* 2. Added 'transform-gpu' for hardware acceleration */}
      {/* 3. Added 'will-change-transform' to hint browser about upcoming animation */}
      <div className="mb-8 transform-gpu will-change-transform  transition-transform duration-1000 p-1">
        <GradientText
          colors={["#E6D5B8", "#E45826", "#E6D5B8"]} 
          animationSpeed={5}
          showBorder={false}
          className="font-serif text-6xl md:text-9xl font-bold  drop-shadow-2xl p-2"
        >
          {shopConfig.name}
        </GradientText>
      </div>
      
      {/* Static text, no optimization needed other than standard rendering */}
      <p className="text-[#F0A500] text-lg md:text-2xl font-medium tracking-[0.5em] uppercase opacity-90 mb-12">
        Bold . Elegant . You
      </p>

      {/* Main CTA Button */}
      <Link 
        to="/products"
        // 4. Changed 'transition-all' to 'transition-colors' for better performance (layout doesn't change, only color)
        className="group relative px-10 py-4 border border-[#F0A500] text-[#F0A500] font-bold uppercase tracking-[0.2em] hover:bg-[#F0A500] hover:text-[#4A3933] transition-colors duration-300"
      >
        <span className="relative z-10">View Collection</span>
        
        {/* Background Slide Animation */}
        {/* Added 'transform-gpu' to ensure smooth 60fps sliding */}
        <span className="absolute inset-0 bg-[#F0A500]/20 transform-gpu scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
      </Link>

    </div>
  );
});

export default Home;