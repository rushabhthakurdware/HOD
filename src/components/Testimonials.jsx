import { Quote, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Emily R.',
    role: 'Home Barista',
    initials: 'ER',
    quote: 'The Espresso Blend has completely elevated my morning coffee ritual. The deep chocolaty undertones are incredibly rich, and the crema is unbelievably velvety. A true masterpiece!',
  },
  {
    name: 'James T.',
    role: 'Coffee Enthusiast',
    initials: 'JT',
    quote: 'As a coffee connoisseur, I am extremely picky about roasting freshness. House Of Desire delivers absolute small-batch roasting perfection every single time. Ethical, fresh, and unmatched.',
  },
  {
    name: 'Sarah M.',
    role: 'Cafe Regular',
    initials: 'SM',
    quote: 'Sourcing ethically and using fresh, high-quality ingredients is very important to me. Knowing that each topping is sustainably harvested from local farms and the crust is hand-crafted with such care makes every single slice feel incredibly special.',
  },
];

export default function Testimonials() {
  return (
    <section
      className="relative py-28 md:py-36 bg-black overflow-hidden flex items-center justify-center text-white"
    >
      {/* Background Lifestyle Visual with Dimmed Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-primary-dark/85 backdrop-blur-[2px] z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-primary-dark z-10" />
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1920&auto=format&fit=crop"
          alt="People at House Of Desire"
          className="w-full h-full object-cover opacity-35"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-xs md:text-sm font-bold tracking-widest text-accent-gold uppercase mb-3 block">
            OUR COMMUNITY
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-wide text-white font-serif">
            What Our <span className="font-bold text-accent-gold italic">Customers Say</span>
          </h2>
          <div className="w-16 h-[2px] bg-accent-gold mx-auto mt-6" />
        </div>

        {/* 3 Glassmorphism Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="glass-card rounded-2xl p-8 md:p-10 flex flex-col items-start relative text-left hover:-translate-y-2 hover:border-accent-gold/40 transition-all duration-500 group"
            >
              {/* Quote Icon Accent */}
              <div className="absolute top-8 right-8 text-accent-gold/20 group-hover:text-accent-gold/40 transition-colors duration-300">
                <Quote className="w-10 h-10 transform scale-x-[-1]" />
              </div>

              {/* Gold Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent-gold fill-accent-gold" />
                ))}
              </div>

              {/* Italic Quote Text */}
              <p className="font-serif italic text-stone-200 text-base md:text-lg leading-relaxed mb-8 flex-grow font-light">
                "{t.quote}"
              </p>

              {/* Bottom Customer Info */}
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-accent-gold text-primary-dark font-sans font-bold flex items-center justify-center border border-accent-gold/30 shadow-md">
                  {t.initials}
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-white tracking-wide">
                    {t.name}
                  </h4>
                  <span className="text-stone-400 font-sans text-xs tracking-wider uppercase font-medium">
                    {t.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
