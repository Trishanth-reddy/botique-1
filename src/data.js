// src/data.js

export const shopConfig = {
  name: "Velvet & Vine",
  whatsappNumber: "919876543210", 
  currency: "₹"
};

export const products = [
  // --- DRESSES & GOWNS ---
  {
    id: 1,
    name: "Emerald Silk Gown",
    price: 4999,
    category: "Gowns",
    sizes: ["S", "M", "L"],
    description: "Elegant emerald green silk gown perfect for evening parties. Features a cowl neck and adjustable straps.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Floral Summer Midi",
    price: 1899,
    category: "Dresses",
    sizes: ["XS", "S", "M", "L"],
    description: "Lightweight floral print dress for summer days. Breathable fabric with a flattering A-line cut.",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Midnight Blue Velvet",
    price: 5499,
    category: "Gowns",
    sizes: ["M", "L", "XL"],
    description: "A luxurious deep blue velvet dress with long sleeves and a high slit. Perfect for winter galas.",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Blush Pink Cocktail",
    price: 2899,
    category: "Dresses",
    sizes: ["S", "M"],
    description: "Flirty blush pink cocktail dress with ruffle details and a fitted bodice.",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Satin Slip Dress",
    price: 2199,
    category: "Dresses",
    sizes: ["XS", "S", "M", "L"],
    description: "Minimalist champagne satin slip dress. Layer it or wear it alone for a chic 90s look.",
    image: "https://images.unsplash.com/photo-1605763240004-7e93b172d754?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    name: "White Linen Maxi",
    price: 3200,
    category: "Dresses",
    sizes: ["S", "M", "L", "XL"],
    description: "Breathable white linen maxi dress with wooden buttons. Essential for beach vacations.",
    image: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "Scarlet Wrap Dress",
    price: 2699,
    category: "Dresses",
    sizes: ["M", "L", "XL"],
    description: "Classic red wrap dress that flatters every figure. Made from soft jersey fabric.",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 9,
    name: "Boho Lace Gown",
    price: 6500,
    category: "Gowns",
    sizes: ["S", "M"],
    description: "Intricate lace gown with bell sleeves and a vintage bohemian vibe.",
    image: "https://images.unsplash.com/photo-1545959779-881519069d2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 10,
    name: "Black Bodycon Midi",
    price: 1599,
    category: "Dresses",
    sizes: ["XS", "S", "M"],
    description: "Essential black ribbed bodycon dress. A versatile staple for any wardrobe.",
    image: "https://images.unsplash.com/photo-1503342394128-c104d54dba01?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },

  // --- BAGS ---
  {
    id: 2,
    name: "Minimalist Beige Tote",
    price: 2499,
    category: "Bags",
    sizes: ["One Size"],
    description: "A versatile beige tote bag made from vegan leather. Includes a detachable strap and inner pockets.",
    image: "https://images.unsplash.com/photo-1590874103328-327526802c6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 11,
    name: "Quilted Chain Bag",
    price: 3899,
    category: "Bags",
    sizes: ["One Size"],
    description: "Classic black quilted bag with gold chain hardware. Perfect for evening outings.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 12,
    name: "Leather Crossbody",
    price: 1999,
    category: "Bags",
    sizes: ["One Size"],
    description: "Tan leather crossbody bag. Compact yet spacious enough for your essentials.",
    image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 13,
    name: "Woven Straw Tote",
    price: 1499,
    category: "Bags",
    sizes: ["One Size"],
    description: "Handwoven straw tote bag with leather handles. The ultimate summer accessory.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 14,
    name: "Structured Mini Bag",
    price: 2299,
    category: "Bags",
    sizes: ["One Size"],
    description: "Trendy structured mini bag in pastel blue. Adds a pop of color to any outfit.",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 15,
    name: "Vintage Clutch",
    price: 3500,
    category: "Bags",
    sizes: ["One Size"],
    description: "Embroidered vintage-style clutch with beadwork. Adds sophisticated glamour.",
    image: "https://images.unsplash.com/photo-1564422170194-896b89110ef8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },

  // --- JEWELRY & ACCESSORIES ---
  {
    id: 16,
    name: "Gold Layered Necklace",
    price: 899,
    category: "Jewelry",
    sizes: ["Adjustable"],
    description: "Triple-layered gold plated necklace with delicate coin pendants.",
    image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 17,
    name: "Pearl Drop Earrings",
    price: 699,
    category: "Jewelry",
    sizes: ["One Size"],
    description: "Timeless freshwater pearl drop earrings with sterling silver hooks.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 18,
    name: "Chunky Gold Hoops",
    price: 599,
    category: "Jewelry",
    sizes: ["One Size"],
    description: "Bold chunky gold hoops. Lightweight and perfect for everyday wear.",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a51?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 19,
    name: "Silk Scarf - Paisley",
    price: 1200,
    category: "Accessories",
    sizes: ["One Size"],
    description: "100% silk scarf with an intricate paisley print. Wear it around your neck or bag.",
    image: "https://images.unsplash.com/photo-1584030373081-f37b7bb4fa33?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 20,
    name: "Cat-Eye Sunglasses",
    price: 1500,
    category: "Accessories",
    sizes: ["One Size"],
    description: "Retro-inspired cat-eye sunglasses with tortoise shell frames.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 21,
    name: "Wide Brim Hat",
    price: 1899,
    category: "Accessories",
    sizes: ["One Size"],
    description: "Wool felt wide brim hat in beige. Perfect for winter styling.",
    image: "https://images.unsplash.com/photo-1517231426092-20516757b1bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },

  // --- TOPS & OUTERWEAR ---
  {
    id: 22,
    name: "Cashmere Sweater",
    price: 4500,
    category: "Tops",
    sizes: ["S", "M", "L"],
    description: "Ultra-soft grey cashmere sweater. A luxurious basic for chilly days.",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 23,
    name: "Linen Blazer",
    price: 3999,
    category: "Outerwear",
    sizes: ["S", "M", "L"],
    description: "Structured linen blazer in cream. Ideal for smart-casual summer looks.",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 24,
    name: "White Silk Blouse",
    price: 2499,
    category: "Tops",
    sizes: ["XS", "S", "M", "L"],
    description: "Classic button-down silk blouse. Workwear that transitions to dinner easily.",
    image: "https://images.unsplash.com/photo-1598532163257-52601a0cb606?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 25,
    name: "Denim Jacket",
    price: 2100,
    category: "Outerwear",
    sizes: ["S", "M", "L", "XL"],
    description: "Oversized vintage wash denim jacket. A durable and stylish layer.",
    image: "https://images.unsplash.com/photo-1544642899-f0d6e5f6ed6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 26,
    name: "Crop Top - Sage",
    price: 899,
    category: "Tops",
    sizes: ["S", "M", "L"],
    description: "Sage green ribbed crop top. pairs perfectly with high-waisted jeans.",
    image: "https://images.unsplash.com/photo-1520591799316-6b30425429aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 27,
    name: "Trench Coat",
    price: 5999,
    category: "Outerwear",
    sizes: ["M", "L"],
    description: "Classic beige trench coat with a waist belt. Timeless outerwear.",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 28,
    name: "Leather Moto Jacket",
    price: 7500,
    category: "Outerwear",
    sizes: ["S", "M", "L"],
    description: "Premium faux leather moto jacket with silver hardware details.",
    image: "https://images.unsplash.com/photo-1551028919-ac6635f0e5c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 29,
    name: "Graphic Tee",
    price: 799,
    category: "Tops",
    sizes: ["S", "M", "L", "XL"],
    description: "Cotton graphic tee with vintage art print. Soft and comfortable.",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 30,
    name: "Pleated Skirt",
    price: 1899,
    category: "Bottoms",
    sizes: ["S", "M", "L"],
    description: "Metallic pleated midi skirt. Great for festive occasions.",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  }
];