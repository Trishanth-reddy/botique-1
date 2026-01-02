import React, { memo } from 'react';
import { products } from '../data'; 
import ProductCard from '../components/ProductCard';
import GradientText from '../assets/GradientText'; 

const ProductsHeader = memo(() => (
  <div className="flex flex-col items-center justify-center mb-24 opacity-100">
    
    <div className="mb-6 transform hover:scale-105 transition-transform duration-700 cursor-default">
      <GradientText
        // Pure Gold & Cream Gradient
        colors={["#C5A059", "#FFF8E7", "#C5A059"]} 
        animationSpeed={5}
        showBorder={false}
        className="font-serif text-5xl md:text-7xl font-bold tracking-widest uppercase drop-shadow-[0_5px_15px_rgba(197,160,89,0.3)]"
      >
        The Collection
      </GradientText>
    </div>

    {/* Refined Gold Dividers */}
    <div className="flex items-center gap-6 opacity-90">
      <span className="h-[1px] w-12 md:w-32 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent shadow-[0_0_8px_#C5A059]"></span>
      <span className="text-[#C5A059] text-[10px] tracking-[0.5em] uppercase font-bold drop-shadow-sm">
        Timeless Elegance
      </span>
      <span className="h-[1px] w-12 md:w-32 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent shadow-[0_0_8px_#C5A059]"></span>
    </div>

  </div>
));

const Products = memo(() => {
  return (
    // Updated background to a very light cream for the "Beige" feel, or keep dark if preferred.
    // Assuming you want the dark background from App.jsx, I'll keep this transparent.
    <div className="max-w-7xl mx-auto px-6 py-24 pt-40 min-h-screen">
      
      <ProductsHeader />

      <div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20"
        style={{ contentVisibility: 'auto', containIntrinsicSize: '500px' }}
      >
        {products.map((product, index) => (
          <div 
            key={product.id} 
            className="animate-fade-in-up"
            style={{ 
              contain: 'paint layout', 
              animationDelay: `${index * 50}ms` 
            }}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

    </div>
  );
});

export default Products;