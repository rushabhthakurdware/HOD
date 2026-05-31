import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import All Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BestSellers from './components/BestSellers';
import CoffeeDelivered from './components/CoffeeDelivered';
import AboutUs from './components/AboutUs';
import WhyChooseUs from './components/WhyChooseUs';
import FeaturedSpotlight from './components/FeaturedSpotlight';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // standard easeOutExpo
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      autoRaf: false,
    });

    // 2. Synchronize Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // 3. Connect Lenis scroll ticking to GSAP requestAnimationFrame ticker
    const gsapTicker = (time) => {
      lenis.raf(time * 1000); // convert seconds to milliseconds
    };
    gsap.ticker.add(gsapTicker);

    // Disable GSAP's lag smoothing to keep scrolling fully synced
    gsap.ticker.lagSmoothing(0);

    // 4. Refresh ScrollTrigger after initializing Lenis and dynamic layout updates
    ScrollTrigger.refresh();

    // Listen to window load event to ensure all styling/images are accounted for
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);

    // Multiple delayed fallback refreshes for late-loading images or fonts
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 500);
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1500);

    // 5. Cleanup on unmount
    return () => {
      lenis.destroy();
      gsap.ticker.remove(gsapTicker);
      window.removeEventListener('load', handleLoad);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-white overflow-x-hidden selection:bg-accent-gold selection:text-primary-dark font-sans text-primary-dark">
      {/* 1. Sticky Navigation Header */}
      <Navbar />

      {/* 2. Cinematic Hero Intro */}
      <Hero />

      {/* 3. Horizontal Product Best Sellers */}
      <BestSellers />

      {/* 4. Full-width Parallax Coffee Club Campaign */}
      <CoffeeDelivered />

      {/* 5. Center-aligned About Narrative */}
      <AboutUs />

      {/* 6. Centered Values & Thin Line Columns */}
      <WhyChooseUs />

      {/* 7. Two-column Detailed Spotlight */}
      <FeaturedSpotlight />

      {/* 8. Overlay Lifestyle Reviews Glass Cards */}
      <Testimonials />

      {/* 9. Light Cream Staggered Cards Blog */}
      <Blog />

      {/* 10. Modern Dual-column Messaging Center */}
      <Contact />

      {/* 11. Luxury Footer Brand Hub */}
      <Footer />
    </div>
  );
}
