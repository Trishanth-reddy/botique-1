import React, { useState, useMemo, memo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data';

const ProductImage = memo(({ src, alt }) => (
  <div className="h-[400px] md:h-auto relative bg-[#4A3933] aspect-[3/4] md:aspect-auto overflow-hidden">
    <img 
      src={src} 
      alt={alt} 
      fetchPriority="high" 
      loading="eager"
      className="absolute inset-0 w-full h-full object-cover"
    />
  </div>
));

const ProductDetail = () => {
  const { id } = useParams();
  const product = useMemo(() => products.find(p => p.id === parseInt(id)), [id]);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0]);

  // --- UPDATED WHATSAPP LOGIC ---
  const whatsappLink = useMemo(() => {
    if (!product) return '#';

   
    const text = `Hi! I want to order this:

*${product.name}*
Price: ₹${product.price.toLocaleString()}
Size: ${selectedSize}

Product Image:
${product.image}`;

    return `https://wa.me/${'6304353589'}?text=${encodeURIComponent(text)}`;
  }, [product, selectedSize]);

  if (!product) return <div className="min-h-screen bg-[#4A3933] text-[#E6D5B8] flex items-center justify-center">Product not found</div>;

  return (
    <div className="min-h-screen bg-[#4A3933] pt-32 pb-12 px-4 md:px-8">
      
      <div className="max-w-6xl mx-auto">
        <Link 
          to="/products" 
          className="inline-flex items-center text-[#E6D5B8] hover:text-[#C5A059] mb-8 transition-colors tracking-wide uppercase text-xs font-bold"
        >
          <span className="mr-2 text-lg">←</span> Back to Collection
        </Link>

        <div className="bg-[#E6D5B8] rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 relative z-10" style={{ contain: 'content' }}>
          
          <ProductImage src={product.image} alt={product.name} />

          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-[#E6D5B8]">
            <span className="text-[#967259] font-bold text-xs uppercase tracking-[0.25em] mb-4">
              {product.category}
            </span>
            
            <h1 className="font-serif text-4xl md:text-5xl text-[#4A3933] font-bold mb-4 leading-none">
              {product.name}
            </h1>

            <p className="text-3xl text-[#967259] font-bold mb-6">
              ₹{product.price.toLocaleString()}
            </p>
            
            <p className="text-[#4A3933]/80 leading-relaxed mb-8 text-sm md:text-base font-light">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mb-8">
              <span className="block text-xs font-bold text-[#4A3933] uppercase tracking-wider mb-3">
                Select Size
              </span>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[50px] px-4 py-2 text-sm font-bold border transition-colors duration-200 rounded-md transform-gpu ${
                      selectedSize === size 
                        ? 'border-[#4A3933] bg-[#4A3933] text-[#E6D5B8] shadow-md' 
                        : 'border-[#4A3933]/30 text-[#4A3933] hover:border-[#4A3933]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-gradient-to-r from-[#C5A059] to-[#967259] hover:from-[#d4af37] hover:to-[#8b5e3c] text-white py-4 rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg hover:shadow-xl transition-all transform-gpu hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <span>Order on WhatsApp</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;