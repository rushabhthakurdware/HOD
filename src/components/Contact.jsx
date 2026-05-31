import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const containerRef = useRef(null);
  const infoRef = useRef(null);
  const formRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Info Panel slide from left
      gsap.from(infoRef.current.children, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        x: -40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
      });

      // Form Panel slide from right
      gsap.from(formRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        x: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-28 md:py-36 bg-white text-primary-dark relative overflow-hidden"
    >
      {/* Visual styling accents */}
      <div className="absolute left-0 bottom-0 w-84 h-84 bg-accent-gold/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute right-0 top-0 w-64 h-64 bg-stone-100 rounded-full filter blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-xs md:text-sm font-bold tracking-widest text-accent-gold uppercase mb-3 block">
            GET IN TOUCH
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-primary-dark tracking-wide">
            Contact <span className="font-bold text-accent-gold italic">Us</span>
          </h2>
          <p className="mt-4 text-stone-500 font-sans text-sm md:text-base leading-relaxed">
            We’d Love to Hear from You! Whether you have questions about our blends, catering, or subscriptions, our team is here to help.
          </p>
        </div>

        {/* 2-Column Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* Left Column: Contact info panel */}
          <div ref={infoRef} className="lg:col-span-5 flex flex-col justify-between space-y-10 text-left">
            <div>
              <h3 className="font-serif text-3xl font-bold tracking-tight text-primary-dark mb-4">
                Let's Coffee Chat.
              </h3>
              <p className="text-stone-600 font-sans text-sm md:text-base leading-relaxed font-light">
                Drop by our micro-roastery, send an email, or call us. We brew specialty experiences and are always open to discuss custom blends, subscription details, and special events.
              </p>
            </div>

            {/* List details */}
            <div className="space-y-6">
              
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full border border-[#C8922A]/20 flex items-center justify-center text-accent-gold bg-[#F5EFE6] group-hover:bg-accent-gold group-hover:text-primary-dark transition-all duration-300">
                  <Mail className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400">
                    Email Us
                  </span>
                  <p className="text-sm font-semibold text-primary-dark tracking-wide mt-0.5">
                    hello@houseofcafe.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full border border-[#C8922A]/20 flex items-center justify-center text-accent-gold bg-[#F5EFE6] group-hover:bg-accent-gold group-hover:text-primary-dark transition-all duration-300">
                  <Phone className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400">
                    Call Us
                  </span>
                  <p className="text-sm font-semibold text-primary-dark tracking-wide mt-0.5">
                    +91-9876543210
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full border border-[#C8922A]/20 flex items-center justify-center text-accent-gold bg-[#F5EFE6] group-hover:bg-accent-gold group-hover:text-primary-dark transition-all duration-300">
                  <MapPin className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-stone-400">
                    Visit Us
                  </span>
                  <p className="text-sm font-semibold text-primary-dark tracking-wide mt-0.5">
                    102 Artisanal Lane, Coffee District, Mumbai, India
                  </p>
                </div>
              </div>

            </div>

            {/* Micro details */}
            <p className="text-stone-400 text-xs font-sans tracking-wide">
              * Micro-Roastery Hours: Mon - Sat: 8:00 AM to 8:00 PM (Closed Sundays)
            </p>
          </div>

          {/* Right Column: Custom Message Form */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-[#F5EFE6]/40 border border-[#e8dfd3] p-8 md:p-10 rounded-2xl shadow-xl shadow-stone-800/5 text-left flex flex-col gap-6 relative"
            >
              {/* Submission success screen overlay */}
              {submitted && (
                <div className="absolute inset-0 bg-[#F5EFE6] rounded-2xl flex flex-col items-center justify-center text-center p-6 z-20 animate-fade-in">
                  <CheckCircle2 className="w-16 h-16 text-accent-gold mb-4 animate-bounce" />
                  <h4 className="font-serif text-2xl font-bold text-primary-dark">
                    Message Sent!
                  </h4>
                  <p className="text-stone-600 font-sans text-sm mt-2 max-w-sm">
                    Thank you for reaching out. A House Of Desire representative will respond to your inquiry shortly.
                  </p>
                </div>
              )}

              {/* Form Heading */}
              <div>
                <h4 className="font-serif text-xl font-bold tracking-tight text-primary-dark">
                  Send a Message
                </h4>
                <div className="w-10 h-[1.5px] bg-[#C8922A] mt-2" />
              </div>

              {/* Inputs */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-stone-500">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your name"
                  className="w-full bg-white border border-stone-200 focus:border-accent-gold rounded px-4 py-3 text-sm text-primary-dark outline-none transition-all duration-300 font-sans mt-1"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-stone-500">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your email"
                  className="w-full bg-white border border-stone-200 focus:border-accent-gold rounded px-4 py-3 text-sm text-primary-dark outline-none transition-all duration-300 font-sans mt-1"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold tracking-widest text-stone-500">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  placeholder="Tell us what you have in mind..."
                  className="w-full bg-white border border-stone-200 focus:border-accent-gold rounded px-4 py-3 text-sm text-primary-dark outline-none transition-all duration-300 font-sans resize-none mt-1"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-primary-dark text-white font-bold tracking-wider text-xs uppercase py-4 rounded hover:bg-accent-gold hover:text-primary-dark transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-98"
              >
                Send Message
                <Send className="w-3.5 h-3.5" />
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
