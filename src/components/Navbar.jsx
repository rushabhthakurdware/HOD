import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu as MenuIcon, X as XIcon, Coffee } from 'lucide-react';

export default function Navbar() {
  const navbarRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // 1. Scroll event to transition navbar background
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    // 2. GSAP Entrance Animation on load
    const tl = gsap.timeline();
    tl.fromTo(
      navbarRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }
    );
    tl.fromTo(
      logoRef.current,
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    );
    tl.fromTo(
      linksRef.current.filter(Boolean),
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' },
      '-=0.6'
    );

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Menu', href: '#menu' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Contact Us', href: '#contact' },
  ];

  return (
    <nav
      ref={navbarRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
        isScrolled
          ? 'bg-primary-dark/95 shadow-2xl py-4 backdrop-blur-md border-b border-accent-gold/15'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#"
          ref={logoRef}
          className="flex items-center space-x-2 text-white group"
        >
          <Coffee className="w-6 h-6 text-accent-gold group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-serif text-xl md:text-2xl font-semibold tracking-wider bg-gradient-to-r from-white via-white to-accent-gold bg-clip-text text-transparent group-hover:text-accent-gold transition-colors duration-300">
            House Of Desire
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              ref={(el) => { linksRef.current[idx] = el; }}
              className="font-sans text-sm tracking-widest uppercase font-medium text-stone-300 hover:text-accent-gold transition-colors duration-300 nav-link-underline py-1"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#menu"
            className="px-5 py-2 text-xs font-bold tracking-widest uppercase border border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-primary-dark transition-all duration-300 rounded"
          >
            Reserve Table
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-accent-gold transition-colors focus:outline-none"
        >
          {isOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-[70px] left-0 w-full h-[calc(100vh-70px)] bg-primary-dark/98 backdrop-blur-xl border-t border-accent-gold/10 transition-transform duration-500 md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 pb-20">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="font-serif text-2xl tracking-widest text-stone-200 hover:text-accent-gold transition-colors duration-300"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#menu"
            onClick={() => setIsOpen(false)}
            className="px-8 py-3 text-sm font-bold tracking-widest uppercase bg-accent-gold text-primary-dark hover:bg-white hover:text-primary-dark transition-all duration-300 rounded-full shadow-lg shadow-accent-gold/20"
          >
            Reserve Table
          </a>
        </div>
      </div>
    </nav>
  );
}
