import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Info, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedSpotlight() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Image zooms and slides in from left
      gsap.fromTo(
        imageRef.current,
        { scale: 0.85, x: -60, opacity: 0 },
        {
          scale: 1,
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          },
        }
      );

      // 2. Text components slide in from right
      gsap.fromTo(
        textRef.current.children,
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-28 md:py-36 bg-white text-primary-dark relative overflow-hidden"
    >
      {/* Decorative subtle visual elements */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-accent-gold/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute left-0 top-0 w-80 h-80 bg-stone-100 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-xs md:text-sm font-bold tracking-widest text-accent-gold uppercase mb-3 block">
            PRODUCT SPOTLIGHT
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-primary-dark tracking-wide">
            Featured <span className="font-bold text-accent-gold italic">Roast</span>
          </h2>
          <div className="w-12 h-[2px] bg-accent-gold mx-auto mt-4" />
        </div>

        {/* Two-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Premium Coffee Cup Visual */}
          <div className="lg:col-span-6 flex justify-center">
            <div
              ref={imageRef}
              className="relative w-full max-w-lg aspect-square rounded-2xl overflow-hidden shadow-2xl shadow-stone-800/10 group"
            >
              {/* Subtle gold outer frame */}
              <div className="absolute inset-4 border border-white/20 rounded-xl z-20 pointer-events-none transition-all duration-500 group-hover:inset-6 group-hover:border-accent-gold/40" />
              
              <img
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop"
                alt="House Of Desire - Espresso Blend"
                onLoad={() => ScrollTrigger.refresh()}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              
              {/* Image banner overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-primary-dark/85 backdrop-blur-md p-4 rounded-xl border border-accent-gold/15 z-10 text-left">
                <span className="text-[10px] font-bold tracking-widest text-accent-gold uppercase block">
                  CUPPING SCORE
                </span>
                <span className="font-serif text-white text-lg font-bold">
                  92.5 Points — Specialty Grade
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Text Details */}
          <div ref={textRef} className="lg:col-span-6 text-left flex flex-col justify-center">
            
            <span className="text-xs font-bold tracking-widest text-accent-gold uppercase mb-2">
              SIGNATURE HOUSE SELECTION
            </span>
            
            <h3 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-primary-dark mb-4">
              Espresso Blend
            </h3>
            
            <p className="text-stone-600 font-sans text-base md:text-lg leading-relaxed font-light mb-8">
              Our signature Espresso Blend is a meticulous, award-winning combination designed specifically to bring out bold notes and chocolatey undertones, while retaining a smooth, low-acid finish. Ideal for rich espresso extractions and milk-based pairings.
            </p>

            {/* SUITABLE FOR LIST */}
            <div className="mb-6">
              <span className="font-serif text-lg font-bold text-primary-dark mb-3 block flex items-center gap-2">
                <Award className="w-5 h-5 text-accent-gold" /> Best For:
              </span>
              <div className="flex flex-wrap gap-3">
                {['Espresso Shots', 'Velvet Lattes', 'Frothy Cappuccinos', 'Flat Whites'].map((method) => (
                  <span
                    key={method}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5EFE6] text-primary-dark text-xs font-semibold tracking-wider uppercase font-sans border border-[#e8dfd3]"
                  >
                    <Check className="w-3.5 h-3.5 text-accent-gold stroke-[3]" />
                    {method}
                  </span>
                ))}
              </div>
            </div>

            {/* PROFILE DETAILS GRID */}
            <div className="mt-4 pt-6 border-t border-stone-200">
              <span className="font-serif text-lg font-bold text-primary-dark mb-4 block flex items-center gap-2">
                <Info className="w-5 h-5 text-accent-gold" /> Roast Details:
              </span>
              
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Origin', value: 'Ethiopian Sidamo & Brazilian Mogiana' },
                  { label: 'Roast Level', value: 'Medium-Dark (Full City)' },
                  { label: 'Flavor Notes', value: 'Dark Cacao, Caramelized Almond, Blueberry' },
                  { label: 'Elevation', value: '1,600m - 2,100m' },
                ].map((item) => (
                  <li key={item.label} className="flex flex-col text-left">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400">
                      {item.label}
                    </span>
                    <span className="text-sm font-semibold text-primary-dark mt-0.5">
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
