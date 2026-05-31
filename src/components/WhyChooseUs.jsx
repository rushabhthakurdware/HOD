import { Sprout, Flame, Award, Check, ArrowRight } from 'lucide-react';

const FEATURES = [
  {
    id: '01',
    icon: Sprout,
    title: 'Sustainably Sourced',
    tagline: '100% Organic & Direct Trade',
    desc: 'We partner directly with high-altitude farms who employ ethical agricultural methods, ensuring standard-of-living wages and zero chemical footprint.',
    bullets: ['Direct Trade Certified', '100% Shade-Grown Arabica', 'Fair Wage Guarantee'],
    linkText: 'Our Sourcing Standard',
    linkHref: '#about',
  },
  {
    id: '02',
    icon: Flame,
    title: 'Freshly Roasted',
    tagline: 'Precision Small-Batch Roasting',
    desc: 'Roasting in small, temperature-controlled micro-batches captures the absolute peak aroma, taste compounds, and body profile of every bean.',
    bullets: ['Loring Eco-Roaster', 'Under 48h Roast to Ship', 'Strict Sensory Cupping'],
    linkText: 'Explore Roast Process',
    linkHref: '#menu',
  },
  {
    id: '03',
    icon: Award,
    title: 'Expertly Crafted',
    tagline: 'Q-Grader Approved Blends',
    desc: 'Each custom roast is carefully dialed in by professional cuppers to emphasize the bean’s native origin flavors, acidity, and floral notes.',
    bullets: ['Specialty Scores (90+)', 'Custom Water-Profile Brews', 'Champion Barista Balanced'],
    linkText: 'Sensory Cupping Standard',
    linkHref: '#about',
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="services"
      className="py-24 md:py-32 bg-[#F5EFE6] text-primary-dark relative overflow-hidden"
    >
      {/* Decorative organic background blurs */}
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-accent-gold/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-64 h-64 bg-primary-dark/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-xs md:text-sm font-bold tracking-widest text-accent-gold uppercase mb-3 block">
            OUR ARTISANAL STANDARDS
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-primary-dark tracking-wide">
            Why Choose <span className="font-bold text-accent-gold italic">Us?</span>
          </h2>
          <div className="w-16 h-[1px] bg-accent-gold/45 mx-auto mt-6" />
        </div>

        {/* Dynamic Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-stretch">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="relative bg-white/70 hover:bg-white border border-[#e8dfd3] hover:border-accent-gold/40 backdrop-blur-md rounded-2xl p-8 flex flex-col items-start text-left shadow-lg shadow-stone-850/5 hover:-translate-y-3 hover:shadow-2xl hover:shadow-stone-900/10 transition-all duration-500 ease-out group"
              >
                {/* Large Background Serif Number (Corner) */}
                <span className="absolute top-2 right-4 text-7xl font-bold font-serif text-stone-200/50 group-hover:text-accent-gold/10 select-none pointer-events-none transition-colors duration-500">
                  {feat.id}
                </span>

                {/* Double-Ringed Gold Icon Holder */}
                <div className="relative w-16 h-16 rounded-full bg-primary-dark text-white flex items-center justify-center mb-6 group-hover:bg-accent-gold group-hover:text-primary-dark transition-all duration-500 shadow-md">
                  <div className="absolute inset-0 rounded-full border border-dashed border-accent-gold/40 scale-110 group-hover:rotate-45 transition-transform duration-1000 pointer-events-none" />
                  <Icon className="w-6 h-6 stroke-[1.5]" />
                </div>

                {/* Card Title & Tagline */}
                <h3 className="font-serif text-2xl font-bold tracking-tight text-primary-dark mb-1 group-hover:text-accent-gold transition-colors duration-300">
                  {feat.title}
                </h3>
                
                <span className="text-stone-400 font-sans text-[10px] tracking-widest uppercase font-bold mb-4 block">
                  {feat.tagline}
                </span>

                {/* Core Description */}
                <p className="text-stone-600 font-sans text-sm leading-relaxed font-light mb-6">
                  {feat.desc}
                </p>

                {/* Structured Features Attribute List */}
                <ul className="w-full space-y-2.5 pt-5 border-t border-stone-200/60 mb-6 flex-grow">
                  {feat.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2.5 text-xs text-stone-700 font-sans font-medium">
                      <span className="w-4 h-4 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Interactive Footer Text Link */}
                <a
                  href={feat.linkHref}
                  className="group/link inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-primary-dark uppercase hover:text-accent-gold transition-colors duration-300 mt-auto nav-link-underline py-0.5"
                >
                  {feat.linkText}
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform duration-300" />
                </a>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
