import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AboutUs() {
  const containerRef = useRef(null);
  const elementsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(elementsRef.current.filter(Boolean), {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
      });
    }, containerRef);

    const t = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      ctx.revert();
      clearTimeout(t);
    };
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-28 md:py-36 bg-white text-primary-dark relative overflow-hidden"
    >
      {/* Decorative side frames */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-48 h-96 opacity-10 bg-radial from-accent-gold to-transparent pointer-events-none rounded-full filter blur-2xl" />
      <div className="absolute left-0 top-1/3 w-32 h-64 opacity-10 bg-radial from-accent-gold to-transparent pointer-events-none rounded-full filter blur-2xl" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center flex flex-col items-center relative z-10">
        
        {/* Sub-label */}
        <span
          ref={(el) => { elementsRef.current[0] = el; }}
          className="text-xs md:text-sm font-bold tracking-widest text-accent-gold uppercase mb-3"
        >
          ABOUT US
        </span>

        {/* Heading */}
        <h2
          ref={(el) => { elementsRef.current[1] = el; }}
          className="text-4xl md:text-5xl font-light tracking-wide text-primary-dark font-serif"
        >
          Discover <span className="font-bold text-accent-gold italic font-serif">Our Story</span>
        </h2>

        {/* Premium Divider */}
        <div
          ref={(el) => { elementsRef.current[2] = el; }}
          className="flex items-center gap-3 my-8 w-full justify-center"
        >
          <div className="w-16 h-[1px] bg-accent-gold/45" />
          <Sparkles className="w-4 h-4 text-accent-gold animate-pulse" />
          <div className="w-16 h-[1px] bg-accent-gold/45" />
        </div>

        {/* Narrative Paragraphs */}
        <div className="space-y-6 text-stone-600 font-sans text-base md:text-lg leading-relaxed font-light">
          <p ref={(el) => { elementsRef.current[3] = el; }}>
            House Of Desire was born out of a simple, relentless passion: to bridge the gap between coffee farmers and true enthusiasts who appreciate the craft of a perfect roast. What started as a humble exploration of single-origin coffee beans in remote valleys has grown into a premium micro-roastery where every batch is monitored, cupped, and perfected by hand. We believe coffee is not just a morning routine; it is an artisanal experience.
          </p>
          <p ref={(el) => { elementsRef.current[4] = el; }}>
            Every cup we brew is a story of dedication, sourcing, and precision. We partner directly with ethical cultivators across high-altitude estates globally, ensuring sustainable practices and fair wages for all families involved. By roasting in small, meticulous batches, we lock in the volatile oils and distinct characteristics unique to each bean. From soil to brew, we commit to visual and sensory excellence.
          </p>
        </div>

        {/* Subtle Team Link/Text */}
        <div ref={(el) => { elementsRef.current[5] = el; }} className="mt-12 group cursor-pointer">
          <a
            href="#about"
            className="text-xs md:text-sm tracking-widest uppercase font-bold text-stone-400 group-hover:text-accent-gold transition-colors duration-300"
          >
            House Of Desire Team <span className="text-accent-gold ml-1 tracking-normal">……</span>
          </a>
        </div>

      </div>
    </section>
  );
}
