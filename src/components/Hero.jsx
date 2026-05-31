import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1920&auto=format&fit=crop',
    headingNormal: 'Experience the',
    headingBold: 'Art of Coffee.',
    subtext: 'Explore our premium selection of handcrafted coffee blends, brewed to perfection by champion baristas.',
  },
  {
    image: '/images/H2.jpeg',
    headingNormal: 'Savor Every',
    headingBold: 'Handcrafted Drop.',
    subtext: 'Sourced ethically from organic single-origin farms, roasted locally for unmatched richness and depth.',
  },
  {
    image: '/images/H3.jpeg',
    headingNormal: 'Ignite Your',
    headingBold: 'Daily Ritual.',
    subtext: 'Awaken your senses with bold espresso notes and smooth velvet textures designed for true coffee connoisseurs.',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const bgRef = useRef(null);
  const containerRef = useRef(null);
  const slideInterval = useRef(null);

  // Restart autoplay timer
  const resetAutoplay = () => {
    if (slideInterval.current) clearInterval(slideInterval.current);
    slideInterval.current = setInterval(() => {
      handleNext();
    }, 7000);
  };

  useEffect(() => {
    resetAutoplay();
    return () => {
      if (slideInterval.current) clearInterval(slideInterval.current);
    };
  }, [current]);

  useEffect(() => {
    // 1. Ken Burns continuous zoom effect
    gsap.killTweensOf(bgRef.current);
    gsap.fromTo(
      bgRef.current,
      { scale: 1 },
      {
        scale: 1.08,
        duration: 8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      }
    );

    // 2. Staggered text entrance
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-animate',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [current]);

  const handleNext = () => {
    setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-start"
    >
      {/* Background Container with Ken Burns Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-black/45 z-10" />
        <img
          ref={bgRef}
          src={SLIDES[current].image}
          alt="House Of Desire Premium Background"
          className="w-full h-full object-cover origin-center opacity-70 transition-opacity duration-1000 ease-in-out"
        />
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-start text-left mt-16 md:mt-24">
        <span className="hero-animate text-xs md:text-sm font-bold tracking-widest text-accent-gold uppercase mb-3 flex items-center gap-2">
          <span className="w-8 h-[1px] bg-accent-gold inline-block" /> Welcome to House Of Desire
        </span>

        <h1 className="hero-animate text-5xl md:text-7xl font-light text-white leading-tight font-serif tracking-tight max-w-3xl">
          {SLIDES[current].headingNormal} <br />
          <span className="font-bold text-accent-gold italic block mt-1">
            {SLIDES[current].headingBold}
          </span>
        </h1>

        <p className="hero-animate mt-6 text-base md:text-lg text-stone-300 max-w-xl font-sans leading-relaxed font-light">
          {SLIDES[current].subtext}
        </p>

        <div className="hero-animate mt-10 flex flex-wrap gap-4">
          <a
            href="#menu"
            className="group px-8 py-4 bg-accent-gold text-primary-dark font-bold tracking-wider text-xs uppercase rounded hover:bg-white hover:text-primary-dark transition-all duration-300 shadow-xl shadow-accent-gold/20 flex items-center gap-2 scale-100 active:scale-95"
          >
            Shop Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </a>
          <a
            href="#about"
            className="px-8 py-4 border border-white/20 text-white font-bold tracking-wider text-xs uppercase rounded hover:border-accent-gold hover:text-accent-gold transition-all duration-300 bg-white/5 backdrop-blur-sm"
          >
            Our Story
          </a>
        </div>
      </div>

      {/* Slide Navigation Controls */}
      <div className="absolute right-6 md:right-12 bottom-12 z-30 flex items-center gap-4">
        <button
          onClick={handlePrev}
          className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-accent-gold hover:text-accent-gold hover:bg-white/5 transition-all duration-300"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-accent-gold hover:text-accent-gold hover:bg-white/5 transition-all duration-300"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Carousel Selection Indicators (Dots) */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2.5 rounded-full transition-all duration-500 ${
              current === index ? 'w-8 bg-accent-gold' : 'w-2.5 bg-white/40 hover:bg-white'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
