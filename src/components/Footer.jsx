import { Coffee, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8 border-t border-accent-gold/15 relative overflow-hidden">
      
      {/* Dynamic coffee ring overlay */}
      <div className="absolute -right-24 -bottom-24 w-80 h-80 border-[30px] border-accent-gold/5 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main 3-Column Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center pb-12 border-b border-white/10">
          
          {/* Logo (Left) */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#" className="flex items-center space-x-2 text-white group">
              <Coffee className="w-6 h-6 text-accent-gold group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-serif text-xl md:text-2xl font-bold tracking-wider bg-gradient-to-r from-white via-white to-accent-gold bg-clip-text text-transparent">
                House Of Desire
              </span>
            </a>
            <p className="mt-4 text-stone-400 font-sans text-xs md:text-sm leading-relaxed font-light max-w-xs">
              Specialty micro-roastery crafting premium organic blends roasted in small batches. Savor the art of coffee.
            </p>
          </div>

          {/* Nav Links (Center) */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {[
              { label: 'Menu', href: '#menu' },
              { label: 'About Us', href: '#about' },
              { label: 'Services', href: '#services' },
              { label: 'Contact Us', href: '#contact' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-sans text-xs tracking-widest uppercase font-semibold text-stone-300 hover:text-accent-gold transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Social Icons & Back to top (Right) */}
          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex items-center gap-4">
              {[
                { 
                  name: 'Instagram', 
                  href: 'https://instagram.com', 
                  svg: (
                    <svg className="w-4 h-4 text-stone-300 group-hover:text-accent-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  ) 
                },
                { 
                  name: 'Facebook', 
                  href: 'https://facebook.com', 
                  svg: (
                    <svg className="w-4 h-4 fill-current text-stone-300 group-hover:text-accent-gold" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                    </svg>
                  ) 
                },
                { 
                  name: 'Twitter', 
                  href: 'https://twitter.com', 
                  svg: (
                    <svg className="w-4 h-4 fill-current text-stone-300 group-hover:text-accent-gold" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  ) 
                },
              ].map((social, idx) => {
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-accent-gold hover:bg-white/5 transition-all duration-300 shadow-inner group"
                  >
                    {social.svg}
                  </a>
                );
              })}
            </div>

            <a
              href="#"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-accent-gold hover:text-white transition-colors duration-300"
            >
              Back to Top
              <ArrowUp className="w-3.5 h-3.5 animate-bounce" />
            </a>
          </div>

        </div>

        {/* Bottom Bar: copyright */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between text-stone-400 font-sans text-xs text-center md:text-left gap-4">
          <p>© 2026 House Of Desire. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-accent-gold transition-colors">Privacy Policy</a>
            <a href="#about" className="hover:text-accent-gold transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
