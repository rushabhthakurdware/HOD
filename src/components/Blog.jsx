import { Calendar, ArrowRight } from 'lucide-react';

const BLOGS = [
  {
    id: 1,
    title: 'Coffee Land',
    category: 'Sourcing & Origins',
    date: 'May 28, 2026',
    image: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?q=80&w=600&auto=format&fit=crop',
    desc: 'Embark on a visual journey through the world’s finest high-altitude, organic coffee plantations and meet the farming families behind our beans.',
  },
  {
    id: 2,
    title: 'Coffee Beans',
    category: 'Roasting Science',
    date: 'May 15, 2026',
    image: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?q=80&w=600&auto=format&fit=crop',
    desc: 'Demystifying coffee chemistry: understanding bean varieties (Arabica vs Robusta), modern processing methods, and complex tasting profiles.',
  },
  {
    id: 3,
    title: 'Coffee Tips',
    category: 'Brewing Guide',
    date: 'May 02, 2026',
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=600&auto=format&fit=crop',
    desc: 'Professional barista techniques for dialing in your espresso shots, mastering the pour-over water ratio, and creating micro-foam at home.',
  },
];

export default function Blog() {
  return (
    <section
      className="py-24 md:py-32 bg-[#F5EFE6] text-primary-dark relative overflow-hidden"
    >
      {/* Visual background accents */}
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-[#c8922a]/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-primary-dark/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-xs md:text-sm font-bold tracking-widest text-accent-gold uppercase mb-3 block">
            ARTISANAL KNOWLEDGE
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-primary-dark tracking-wide">
            Read Our <span className="font-bold text-accent-gold italic font-serif">Latest Blog</span>
          </h2>
          <div className="w-16 h-[2px] bg-accent-gold mx-auto mt-6" />
        </div>

        {/* 3 Blog Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {BLOGS.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg shadow-stone-850/5 hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 flex flex-col group"
            >
              {/* Card Image Header with Zoom Hover */}
              <div className="h-56 md:h-64 overflow-hidden relative bg-stone-100">
                {/* Category Badge overlay */}
                <span className="absolute top-4 left-4 bg-primary-dark/85 backdrop-blur-sm text-accent-gold text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-accent-gold/15 z-10">
                  {blog.category}
                </span>
                
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Card Body Details */}
              <div className="p-6 md:p-8 flex flex-col flex-grow text-left">
                
                {/* Date stamp */}
                <div className="flex items-center gap-2 text-stone-400 text-xs font-sans mb-3">
                  <Calendar className="w-3.5 h-3.5 text-accent-gold" />
                  <span>{blog.date}</span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl md:text-2xl font-bold tracking-tight text-primary-dark mb-3 group-hover:text-accent-gold transition-colors duration-300">
                  {blog.title}
                </h3>

                {/* Description */}
                <p className="text-stone-600 font-sans text-sm leading-relaxed font-light mb-6 flex-grow">
                  {blog.desc}
                </p>

                {/* Read More button */}
                <div className="mt-auto">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-primary-dark uppercase group-hover:text-accent-gold transition-colors duration-300"
                  >
                    Read Story
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                  </a>
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
