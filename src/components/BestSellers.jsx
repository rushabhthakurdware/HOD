import { ShoppingBag, ArrowRight } from 'lucide-react';

const PRODUCTS = [
  {
    id: 1,
    name: 'Espresso Blend',
    price: ' 150 ₹',
    size: '12 oz',
    rating: 4.9,
    reviews: 128,
    roast: 'Dark Roast',
    roastProgress: 80,
    origin: 'Ethiopian Sidamo & Brazilian Highlands',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop',
    desc: 'Bold flavor profile, low acidity, rich chocolaty undertones, and a velvety smooth crema finish.',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'House Blend',
    price: '120 ₹',
    size: '12 oz',
    rating: 4.8,
    reviews: 94,
    roast: 'Medium Roast',
    roastProgress: 55,
    origin: 'Colombian Supremo & Costa Rica Tarrazu',
    image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=600&auto=format&fit=crop',
    desc: 'Perfectly balanced, medium-bodied roast with sweet caramel notes and a pleasant bright citrus finish.',
    badge: 'Signature Blend',
  },
  {
    id: 3,
    name: 'Cold Brew Concentrate',
    price: ' 180 INR',
    size: '16 oz',
    rating: 5.0,
    reviews: 76,
    roast: 'Slow Steeped',
    roastProgress: 35,
    origin: 'Guatemalan Huehuetenango Highlands',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop',
    desc: 'Smooth, full-bodied 24-hour slow cold extraction with hints of ripe stone fruit and raw cacao.',
    badge: 'Organic Batch',
  },
];

export default function BestSellers() {
  return (
    <section
      id="menu"
      className="py-24 md:py-32 bg-[#F5EFE6] text-primary-dark relative overflow-hidden"
    >
      {/* Organic coffee stain overlays */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#c8922a]/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#1a0f0a]/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-xs md:text-sm font-bold tracking-widest text-accent-gold uppercase mb-3 block">
            House Of Desire FAVORITES
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-wide text-primary-dark">
            — Best <span className="font-bold text-accent-gold">Sellers</span> —
          </h2>
          <div className="w-12 h-[1px] bg-accent-gold/45 mx-auto my-5" />
          <p className="text-stone-600 font-sans text-sm md:text-base leading-relaxed font-light">
            Discover our most popular micro-batch signature blends, sourced sustainably from direct-trade farms and roasted locally.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-stretch">
          
          {PRODUCTS.map((prod) => (
            <div
              key={prod.id}
              className="relative bg-white border border-[#e8dfd3] hover:border-accent-gold/40 rounded-2xl p-6 md:p-8 flex flex-col items-center text-center shadow-lg shadow-stone-850/5 hover:-translate-y-3 hover:shadow-2xl hover:shadow-stone-900/10 transition-all duration-500 ease-out group"
            >
              {/* Product Badge Tag */}
              <span className="absolute top-4 left-4 bg-primary-dark text-accent-gold text-[9px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-accent-gold/20 shadow-md z-20">
                {prod.badge}
              </span>

              {/* Coffee Cup Visual with Interactive Rotating Golden Circle */}
              <div className="relative w-40 h-40 md:w-44 md:h-44 rounded-full mb-6 bg-stone-50 flex items-center justify-center p-1.5 border border-stone-150 shadow-inner group-hover:border-accent-gold/30 transition-colors duration-500">
                <div className="absolute inset-0 rounded-full border border-dashed border-accent-gold/25 scale-105 group-hover:rotate-45 transition-transform duration-1000 pointer-events-none" />
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-[#1a0f0a]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                </div>
              </div>

              {/* Gold Star Ratings */}
              <div className="flex items-center gap-1 mb-2">
                <div className="flex text-accent-gold gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs font-semibold text-stone-500 font-sans mt-0.5">
                  {prod.rating.toFixed(1)} <span className="text-stone-400 font-light">({prod.reviews})</span>
                </span>
              </div>

              {/* Product Header */}
              <h3 className="font-serif text-xl md:text-2xl font-bold tracking-tight text-primary-dark group-hover:text-accent-gold transition-colors duration-300">
                {prod.name}
              </h3>
              
              <span className="text-stone-400 font-sans text-[10px] tracking-widest uppercase font-semibold mt-1 block">
                {prod.origin}
              </span>

              {/* Gold Micro line */}
              <div className="w-12 h-[1px] bg-accent-gold/45 my-4 group-hover:w-20 transition-all duration-500" />

              {/* Description */}
              <p className="text-stone-600 font-sans text-sm leading-relaxed mb-4 font-light flex-grow">
                {prod.desc}
              </p>

              {/* Technical Specifications: Roast Meter */}
              <div className="w-full flex items-center justify-between mt-2 mb-6 font-sans text-xs bg-stone-50 border border-stone-150 p-3 rounded-lg">
                <span className="text-stone-400 font-semibold uppercase tracking-wider text-[10px]">Roast profile</span>
                <div className="flex items-center gap-2">
                  <span className="text-stone-700 font-bold text-[11px]">{prod.roast}</span>
                  <div className="w-14 h-1.5 bg-stone-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent-gold rounded-full transition-all duration-500"
                      style={{ width: `${prod.roastProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Price & Action */}
              <div className="w-full flex items-center justify-between mt-auto pt-2">
                <div className="flex flex-col text-left">
                  <span className="text-stone-400 font-sans text-[9px] uppercase tracking-widest font-bold">Standard bag</span>
                  <span className="font-serif text-2xl font-bold text-primary-dark mt-0.5">
                    {prod.price} <span className="text-xs text-stone-400 font-sans font-light">/ {prod.size}</span>
                  </span>
                </div>
                
                <button
                  aria-label="Add to cart"
                  className="w-11 h-11 bg-primary-dark text-white hover:bg-accent-gold hover:text-primary-dark hover:scale-110 active:scale-95 transition-all duration-300 rounded-full flex items-center justify-center cursor-pointer shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
          
        </div>

        {/* View More External Circular Button */}
        <div className="mt-16 flex justify-center md:justify-end">
          <a
            href="#menu"
            className="flex items-center gap-4 group cursor-pointer"
          >
            <span className="font-sans text-xs md:text-sm font-bold tracking-widest uppercase text-primary-dark group-hover:text-accent-gold transition-colors duration-300">
              View More Blends
            </span>
            <div className="w-12 h-12 rounded-full border border-primary-dark/20 flex items-center justify-center group-hover:border-accent-gold group-hover:bg-accent-gold group-hover:text-primary-dark transition-all duration-300">
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </a>
        </div>

      </div>
    </section>
  );
}
