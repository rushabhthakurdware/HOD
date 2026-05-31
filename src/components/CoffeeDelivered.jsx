import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function CoffeeDelivered() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. True Background Parallax Effect
      gsap.fromTo(
        bgRef.current,
        { yPercent: -15 },
        {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // 2. Left-aligned Text Slide-in
      gsap.from(textRef.current.children, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        x: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="parallax-section relative w-full h-[550px] md:h-[650px] overflow-hidden flex items-center justify-start bg-black"
    >
      {/* Parallax Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/85 to-primary-dark/50 z-10" />
        <img
          ref={bgRef}
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1920&auto=format&fit=crop"
          alt="Premium House Of Desire Counters"
          onLoad={() => ScrollTrigger.refresh()}
          className="parallax-bg w-full h-[130%] object-cover absolute top-0 left-0 scale-105 opacity-60 filter contrast-125 brightness-75 blur-[1px]"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div ref={textRef} className="max-w-2xl text-left">
          <span className="text-xs md:text-sm font-bold tracking-widest text-accent-gold uppercase mb-3 block">
            House Of Desire CLUB
          </span>
          
          <h2 className="text-4xl md:text-6xl font-light text-white font-serif tracking-tight leading-tight">
            Coffee Delivered <br />
            <span className="font-bold text-accent-gold italic">to Your Door.</span>
          </h2>
          
          <p className="mt-6 text-stone-300 font-sans text-base md:text-lg leading-relaxed font-light">
            Join our Coffee Club and get your favorite artisanal blends freshly roasted and delivered directly to your doorstep on your schedule. Choose from custom weekly, bi-weekly, or monthly shipping options. Cancel or modify anytime.
          </p>
          
          <div className="mt-10">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 px-8 py-4 border border-white text-white font-bold tracking-wider text-xs uppercase rounded hover:bg-white hover:text-primary-dark hover:border-white transition-all duration-300 scale-100 active:scale-95"
            >
              Join the Club
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
