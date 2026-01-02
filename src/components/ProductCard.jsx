import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import SpotlightCard from '../assets/SpotlightCard';

const ProductCard = memo(({ product }) => {
  return (
    <Link 
      to={`/product/${product.id}`} 
      className="block h-full transform-gpu transition-transform duration-500 hover:-translate-y-2 group/card"
      style={{ contentVisibility: 'auto', contain: 'paint layout' }}
    >
      <SpotlightCard 
        className="h-full bg-[#FFF8E7] rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_20px_40px_-15px_rgba(197,160,89,0.3)] border border-[#C5A059]/20 relative"
        spotlightColor="rgba(255, 215, 0, 0.15)"
      >
        {/* GLITTER OVERLAY (Subtle shimmer on hover) */}
        <div className="absolute inset-0 z-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>

        <div className="relative z-10 h-full flex flex-col">
          
          {/* Image Container with Golden Border */}
          <div className="relative aspect-[3/4] overflow-hidden m-2 rounded-xl border border-[#C5A059]/10">
            <img 
              src={product.image} 
              alt={product.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-110"
            />
            
            {/* Hover Badge - Gold Gradient */}
            <div className="absolute top-3 right-3 bg-gradient-to-r from-[#C5A059] to-[#E6D5B8] text-white text-[9px] font-bold px-3 py-1 uppercase tracking-widest rounded-full shadow-md opacity-0 translate-y-2 group-hover/card:opacity-100 group-hover/card:translate-y-0 transition-all duration-500 delay-100">
              View
            </div>
          </div>

          {/* Product Details */}
          <div className="p-5 text-center flex-1 flex flex-col justify-between">
            <div>
              <p className="text-[10px] text-[#C5A059] font-bold uppercase tracking-[0.25em] mb-2 opacity-80">
                {product.category}
              </p>
              <h3 className="font-serif text-xl text-[#4A3933] mb-1 leading-tight group-hover/card:text-[#C5A059] transition-colors duration-300">
                {product.name}
              </h3>
            </div>
            
            <div className="mt-4 pt-3 border-t border-[#C5A059]/20 relative">
               <p className="font-bold text-lg text-[#967259]">
                ₹{product.price.toLocaleString()}
              </p>
              
              {/* "Tap to Order" with Gold Shimmer Text */}
              <span className="text-[9px] text-[#C5A059]/60 uppercase tracking-widest mt-1 block group-hover/card:text-[#C5A059] group-hover/card:font-bold transition-all duration-300">
                Tap to Explore
              </span>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}, (prev, next) => prev.product.id === next.product.id);

export default ProductCard;