'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ArrowRight, MapPin, Phone, Clock, Star, 
  Instagram, Facebook, Twitter, Mail, ChevronLeft, ChevronRight
} from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// --- Data ---
const flavors = [
  {
    name: "Smoky Jollof & Plantain",
    desc: "Long-grain rice slow-cooked in a rich tomato and pepper base, served with sweet caramelized plantains and grilled chicken.",
    price: "R 185",
    colSpan: "md:col-span-2 md:row-span-2",
    img: "https://images.unsplash.com/photo-1602578984228-c98a9b995f3e?w=1200&auto=format&fit=crop&q=80"
  },
  {
    name: "Shisa Nyama Platter",
    desc: "A premium selection of wood-fired meats, boerewors, and chakalaka.",
    price: "R 320",
    colSpan: "md:col-span-1 md:row-span-1",
    img: "https://images.unsplash.com/photo-1654575998971-4f467c8a89c1?w=1200&auto=format&fit=crop&q=80"
  },
  {
    name: "Egusi & Pounded Yam",
    desc: "Rich melon seed soup with assorted meats and spinach.",
    price: "R 210",
    colSpan: "md:col-span-1 md:row-span-1",
    img: "https://images.unsplash.com/photo-1581006867287-9f90a3f3a8b0?w=1200&auto=format&fit=crop&q=80"
  }
];

const testimonials = [
  {
    quote: "The best Jollof I've had outside of Lagos. And when the DJ starts at 9 PM, the whole vibe shifts. Absolutely incredible experience.",
    name: "Thabo M.",
    tag: "Johannesburg Local"
  },
  {
    quote: "A stunning venue! We came for dinner and ended up staying until 2 AM in the lounge. The cocktails are uniquely African and delicious.",
    name: "Sarah V.",
    tag: "Food Critic"
  },
  {
    quote: "Service was impeccable. The Egusi soup was rich and authentic. Baskim has quickly become our go-to spot for celebrations.",
    name: "Kwame D.",
    tag: "Regular Guest"
  }
];

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-play testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useGSAP(() => {
    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // 1. Hero Entrance
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl.from('.hero-badge', { opacity: 0, y: 20, duration: 0.6 })
          .from('.hero-title', { opacity: 0, y: 60, duration: 1, stagger: 0.2 }, '-=0.4')
          .from('.hero-sub', { opacity: 0, y: 40, duration: 0.8 }, '-=0.6')
          .from('.hero-cta', { opacity: 0, scale: 0.9, duration: 0.6 }, '-=0.4')
          .from('.hero-image-wrapper', { opacity: 0, x: 100, duration: 1.2, ease: 'power4.out' }, '-=1');

    // Hero Parallax
    gsap.to('.hero-bg', { 
      yPercent: 30, 
      ease: 'none', 
      scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true } 
    });

    // 2. Section Headings Fade-in
    const headings = gsap.utils.toArray('.section-heading');
    headings.forEach((heading: any) => {
      gsap.from(heading, {
        opacity: 0, y: 50, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: heading, start: 'top 85%', toggleActions: 'play none none reverse' }
      });
    });

    // 3. Slide-in for About Section
    gsap.from('.about-left', { 
      opacity: 0, x: -80, duration: 1, ease: 'power3.out', 
      scrollTrigger: { trigger: '.about-section', start: 'top 70%' } 
    });
    gsap.from('.about-right', { 
      opacity: 0, x: 80, duration: 1, ease: 'power3.out', 
      scrollTrigger: { trigger: '.about-section', start: 'top 70%' } 
    });

    // 4. Staggered Bento Flavors
    ScrollTrigger.batch('.flavor-card', {
      onEnter: (elements) => gsap.from(elements, { opacity: 0, y: 50, stagger: 0.15, duration: 0.8, ease: 'power2.out', overwrite: true }),
      start: 'top 80%',
    });

    // 5. Lounge Transition (Dark mode feel)
    gsap.from('.lounge-content', {
      opacity: 0, y: 60, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.lounge-section', start: 'top 60%' }
    });

    // 6. Gallery Stagger
    ScrollTrigger.batch('.gallery-item', {
      onEnter: (elements) => gsap.from(elements, { opacity: 0, scale: 0.9, stagger: 0.1, duration: 0.8, ease: 'back.out(1.2)', overwrite: true }),
      start: 'top 85%',
    });

    // 7. Scale-up CTA
    gsap.from('.cta-block', { 
      opacity: 0, scale: 0.88, y: 40, duration: 1.2, ease: 'back.out(1.4)', 
      scrollTrigger: { trigger: '.cta-section', start: 'top 80%' } 
    });

    // 8. Find Us Slide Up
    gsap.from('.find-us-item', {
      opacity: 0, y: 40, stagger: 0.2, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: '.find-us-section', start: 'top 80%' }
    });

  }, { scope: containerRef });

  return (
    <main ref={containerRef} className="relative w-full overflow-hidden">
      
      {/* Navigation (Simple overlay) */}
      <nav className="absolute top-0 left-0 w-full z-50 py-6 px-6 md:px-12 flex justify-between items-center text-cream">
        <div className="font-heading text-2xl md:text-3xl font-bold tracking-wider text-muted-gold">BASKIM.</div>
        <div className="hidden md:flex gap-8 font-medium tracking-wide text-sm">
          <a href="#story" className="hover:text-muted-gold transition-colors">Story</a>
          <a href="#menu" className="hover:text-muted-gold transition-colors">Menu</a>
          <a href="#lounge" className="hover:text-muted-gold transition-colors">Lounge</a>
          <a href="#contact" className="hover:text-muted-gold transition-colors">Contact</a>
        </div>
        <a href="#book" className="bg-terracotta hover:bg-burnt-orange text-cream px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg shadow-terracotta/30">
          Book Table
        </a>
      </nav>

      {/* 1. IMMERSIVE HERO */}
      <section className="hero-section relative min-h-[100svh] flex items-center bg-charcoal clip-diagonal overflow-hidden pt-20">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0 will-change-transform">
          <div className="absolute inset-0 bg-charcoal/80 z-10 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-transparent z-10"></div>
          <Image 
            src="https://images.unsplash.com/photo-1577948000111-9c970dfe3743?w=1200&auto=format&fit=crop&q=80"
            alt="African Spices and Cuisine"
            fill
            className="hero-bg object-cover opacity-60 scale-110"
            priority
          />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <span className="hero-badge inline-block py-1 px-3 border border-muted-gold/40 text-muted-gold rounded-full text-xs font-bold tracking-widest uppercase mb-6 bg-muted-gold/10 backdrop-blur-sm">
              Johannesburg's Premier Destination
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading text-cream leading-[1.05] mb-6">
              <span className="hero-title block">A Taste of</span>
              <span className="hero-title block text-terracotta">Africa.</span>
              <span className="hero-title block text-4xl md:text-6xl lg:text-7xl mt-2 text-muted-gold italic">A Vibe Like No Other.</span>
            </h1>
            <p className="hero-sub text-lg md:text-xl text-cream/80 mb-10 text-balance max-w-lg font-light">
              Experience the dual heartbeat of Jozi. Authentic, rich culinary traditions meet a sophisticated, high-energy premium lounge.
            </p>
            <div className="hero-cta flex flex-wrap gap-4">
              <a href="#book" className="bg-terracotta hover:bg-burnt-orange text-cream px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 group">
                Reserve Your Table
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#menu" className="px-8 py-4 rounded-full font-semibold text-cream border border-cream/20 hover:bg-cream/10 transition-all duration-300">
                Explore Menu
              </a>
            </div>
          </div>

          {/* Right side abstract floating element */}
          <div className="hero-image-wrapper relative hidden md:block h-[600px] w-full">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-terracotta/20 rounded-full blur-3xl"></div>
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Simulating a cutout/floating dish using border-radius and shadow */}
              <div className="w-[350px] h-[350px] lg:w-[450px] lg:h-[450px] rounded-full overflow-hidden border-4 border-muted-gold/30 shadow-[0_0_50px_rgba(200,75,49,0.3)] animate-[spin_60s_linear_infinite]">
                 <Image 
                  src="https://images.unsplash.com/photo-1602578984228-c98a9b995f3e?w=800&auto=format&fit=crop&q=80"
                  alt="Signature Dish"
                  width={500}
                  height={500}
                  className="w-full h-full object-cover scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE BASKIM STORY */}
      <section id="story" className="about-section py-24 md:py-32 bg-cream relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-12 gap-12 md:gap-8 items-center">
            
            <div className="about-left md:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded-t-full rounded-b-xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://images.unsplash.com/photo-1671917057310-88d5fd951ece?w=800&auto=format&fit=crop&q=80"
                  alt="Chef cooking with passion"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-terracotta/10 mix-blend-overlay"></div>
              </div>
              {/* Overlapping element */}
              <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full border-[8px] border-cream overflow-hidden shadow-xl hidden md:block">
                <Image 
                  src="https://images.unsplash.com/photo-1636706519609-988babca3dd5?w=400&auto=format&fit=crop&q=80"
                  alt="Fresh ingredients"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="about-right md:col-span-6 md:col-start-7 pt-10 md:pt-0">
              <h2 className="section-heading text-sm font-bold tracking-widest text-terracotta uppercase mb-4 flex items-center gap-4">
                <span className="w-12 h-[1px] bg-terracotta"></span> Our Roots
              </h2>
              <h3 className="section-heading text-4xl md:text-5xl font-heading text-charcoal mb-8 leading-tight">
                Crafting the Soul of <br/><span className="text-muted-gold italic">African Cuisine.</span>
              </h3>
              
              <div className="prose prose-lg text-charcoal/70">
                <p className="first-letter:text-7xl first-letter:font-heading first-letter:text-terracotta first-letter:mr-3 first-letter:float-left leading-relaxed">
                  Born from a deep love for the diverse flavors of the continent, Baskim was created to be more than just a restaurant. It is a celebration of heritage, brought to life in the vibrant heart of Johannesburg. 
                </p>
                <p className="mt-4 leading-relaxed">
                  We source the freshest local ingredients and blend them with traditional recipes passed down through generations, adding a modern flair that excites the palate. Whether you're gathering for a family feast or transitioning into a night of rhythm and connection, Baskim is your home.
                </p>
              </div>
              
              <div className="mt-10 flex gap-8 border-t border-charcoal/10 pt-8">
                <div>
                  <div className="text-3xl font-heading text-terracotta">15+</div>
                  <div className="text-sm font-medium text-charcoal/60 uppercase tracking-wide">Signature Dishes</div>
                </div>
                <div>
                  <div className="text-3xl font-heading text-terracotta">Daily</div>
                  <div className="text-sm font-medium text-charcoal/60 uppercase tracking-wide">Live DJ Sets</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SIGNATURE FLAVORS (Bento Grid) */}
      <section id="menu" className="py-24 md:py-32 bg-white relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-cream/50 clip-diagonal-reverse z-0"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 section-heading">
            <div className="max-w-xl">
              <h2 className="text-sm font-bold tracking-widest text-terracotta uppercase mb-4">The Menu</h2>
              <h3 className="text-4xl md:text-5xl font-heading text-charcoal leading-tight">
                Flavors that tell a <span className="text-muted-gold italic">Story.</span>
              </h3>
            </div>
            <a href="#" className="mt-6 md:mt-0 text-terracotta font-semibold flex items-center gap-2 hover:text-burnt-orange transition-colors group">
              View Full Menu <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 md:gap-8 h-auto md:h-[600px]">
            {flavors.map((flavor, idx) => (
              <div 
                key={idx} 
                className={`flavor-card group relative rounded-3xl overflow-hidden bg-cream p-8 flex flex-col justify-end ${flavor.colSpan} border border-charcoal/5 hover:shadow-2xl transition-all duration-500`}
              >
                {/* Image acting as background for the card */}
                <div className="absolute inset-0 z-0">
                  <Image 
                    src={flavor.img}
                    alt={flavor.name}
                    fill
                    className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent"></div>
                </div>

                <div className="relative z-10 text-cream">
                  <div className="inline-block bg-terracotta text-white px-4 py-1 rounded-full text-sm font-bold mb-4 shadow-lg">
                    {flavor.price}
                  </div>
                  <h4 className="text-2xl md:text-3xl font-heading mb-2">{flavor.name}</h4>
                  <p className="text-cream/80 text-sm md:text-base max-w-md line-clamp-2 group-hover:line-clamp-none transition-all">
                    {flavor.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE LOUNGE EXPERIENCE */}
      <section id="lounge" className="lounge-section py-32 bg-charcoal relative text-cream clip-diagonal-reverse -mt-10 pb-40">
        <div className="absolute inset-0 opacity-20 bg-noise mix-blend-overlay"></div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            <div className="lounge-content order-2 md:order-1">
              <h2 className="text-sm font-bold tracking-widest text-muted-gold uppercase mb-4 flex items-center gap-4">
                <span className="w-12 h-[1px] bg-muted-gold"></span> After Dark
              </h2>
              <h3 className="text-5xl md:text-6xl font-heading mb-8 leading-none">
                Not just dinner.<br/>
                <span className="text-terracotta italic">A Destination.</span>
              </h3>
              <p className="text-lg text-cream/70 mb-8 max-w-md font-light leading-relaxed">
                As the evening deepens, Baskim transforms. Our premium lounge offers an exclusive nightlife experience right here in Jozi. Sip on signature African-inspired cocktails while live Afrobeat and Amapiano DJs set the perfect rhythm.
              </p>
              <ul className="space-y-4 mb-10">
                {['Signature Mixology', 'VIP Bottle Service', 'Live DJ Sets Wed-Sun', 'Exclusive Atmosphere'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-cream/90">
                    <Star className="w-5 h-5 text-muted-gold fill-muted-gold/20" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="inline-block border border-muted-gold text-muted-gold hover:bg-muted-gold hover:text-charcoal px-8 py-4 rounded-full font-semibold transition-all duration-300">
                VIP Table Enquiries
              </a>
            </div>

            <div className="order-1 md:order-2 relative h-[500px] md:h-[700px] w-full rounded-[2rem] overflow-hidden">
               <Image 
                src="https://images.unsplash.com/photo-1581007156996-99fe0ece1d9c?w=1200&auto=format&fit=crop&q=80"
                alt="Lounge Atmosphere"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/80 to-transparent"></div>
              {/* Neon accent */}
              <div className="absolute top-10 right-10 w-32 h-32 bg-terracotta/30 blur-[50px] rounded-full"></div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. VIBE & ATMOSPHERE (Gallery) */}
      <section className="py-24 bg-cream relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16 section-heading">
            <h2 className="text-sm font-bold tracking-widest text-terracotta uppercase mb-4">The Vibe</h2>
            <h3 className="text-4xl md:text-5xl font-heading text-charcoal">Immerse Yourself</h3>
          </div>

          {/* Asymmetric Masonry Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
            <div className="gallery-item col-span-2 row-span-2 relative rounded-2xl overflow-hidden group">
              <Image src="https://images.unsplash.com/photo-1664959949762-18e51541ae4c?w=800&auto=format&fit=crop&q=80" alt="Gallery 1" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-terracotta/0 group-hover:bg-terracotta/20 transition-colors duration-300"></div>
            </div>
            <div className="gallery-item col-span-2 md:col-span-1 row-span-1 relative rounded-2xl overflow-hidden group">
              <Image src="https://images.unsplash.com/photo-1636706519609-988babca3dd5?w=600&auto=format&fit=crop&q=80" alt="Gallery 2" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-muted-gold/0 group-hover:bg-muted-gold/20 transition-colors duration-300"></div>
            </div>
            <div className="gallery-item col-span-1 row-span-2 relative rounded-2xl overflow-hidden group hidden md:block">
              <Image src="https://images.unsplash.com/photo-1654575998971-4f467c8a89c1?w=600&auto=format&fit=crop&q=80" alt="Gallery 3" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-300"></div>
            </div>
            <div className="gallery-item col-span-2 md:col-span-1 row-span-1 relative rounded-2xl overflow-hidden group">
              <Image src="https://images.unsplash.com/photo-1581006867287-9f90a3f3a8b0?w=600&auto=format&fit=crop&q=80" alt="Gallery 4" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-burnt-orange/0 group-hover:bg-burnt-orange/20 transition-colors duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WORD OF MOUTH (Testimonials) */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Giant decorative quotes */}
        <div className="absolute top-10 left-10 text-[20rem] font-heading text-cream leading-none select-none z-0">"</div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10 section-heading">
          <div className="text-center mb-16">
             <h2 className="text-sm font-bold tracking-widest text-terracotta uppercase mb-4">Word of Mouth</h2>
          </div>

          <div className="max-w-4xl mx-auto relative min-h-[300px] flex items-center justify-center">
            {testimonials.map((test, idx) => (
              <div 
                key={idx}
                className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-1000 ${
                  idx === activeTestimonial ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-8 pointer-events-none'
                }`}
              >
                <p className="text-2xl md:text-4xl font-heading text-charcoal leading-relaxed mb-8">
                  "{test.quote}"
                </p>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta font-heading text-xl mb-3">
                    {test.name.charAt(0)}
                  </div>
                  <h4 className="font-bold text-charcoal">{test.name}</h4>
                  <span className="text-sm text-muted-gold font-medium">{test.tag}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Slider Controls */}
          <div className="flex justify-center gap-4 mt-12">
            {testimonials.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === activeTestimonial ? 'bg-terracotta w-8' : 'bg-charcoal/20 hover:bg-charcoal/40'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. BOOK YOUR TABLE */}
      <section id="book" className="cta-section py-32 relative">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1602578984228-c98a9b995f3e?w=1920&auto=format&fit=crop&q=80"
            alt="Dining Table"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"></div>
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 flex justify-center">
          <div className="cta-block w-full max-w-3xl glass-panel-light rounded-3xl p-8 md:p-16 shadow-2xl">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-heading text-charcoal mb-4">Reserve Your Experience</h2>
              <p className="text-charcoal/70">Join us for an unforgettable culinary journey.</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-charcoal/80 uppercase tracking-wide">Date</label>
                  <input type="date" className="w-full bg-transparent border-b-2 border-charcoal/20 py-3 text-charcoal focus:outline-none focus:border-terracotta transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-charcoal/80 uppercase tracking-wide">Time</label>
                  <input type="time" className="w-full bg-transparent border-b-2 border-charcoal/20 py-3 text-charcoal focus:outline-none focus:border-terracotta transition-colors" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-charcoal/80 uppercase tracking-wide">Guests</label>
                  <select className="w-full bg-transparent border-b-2 border-charcoal/20 py-3 text-charcoal focus:outline-none focus:border-terracotta transition-colors appearance-none">
                    {[1,2,3,4,5,6,7,8,"8+"].map(num => <option key={num} value={num}>{num} People</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-charcoal/80 uppercase tracking-wide">Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-transparent border-b-2 border-charcoal/20 py-3 text-charcoal focus:outline-none focus:border-terracotta transition-colors placeholder:text-charcoal/30" />
                </div>
              </div>

              <button className="w-full bg-terracotta hover:bg-burnt-orange text-cream py-4 rounded-xl font-bold text-lg transition-all duration-300 mt-8 shadow-lg shadow-terracotta/20">
                Confirm Reservation
              </button>
              
              <p className="text-center text-xs text-charcoal/50 mt-4">
                *For VIP Lounge bookings or parties larger than 8, please <a href="#contact" className="underline text-terracotta">contact us directly</a>.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* 8. FIND US */}
      <section id="contact" className="find-us-section py-24 bg-cream">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-12">
              <div className="find-us-item">
                <h2 className="text-4xl font-heading text-charcoal mb-8">Visit Baskim</h2>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-terracotta w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-charcoal text-lg">Location</h4>
                    <p className="text-charcoal/70 mt-1">124 Main Street, Maboneng Precinct<br/>Johannesburg, 2094, South Africa</p>
                    <button className="text-terracotta text-sm font-semibold mt-2 hover:underline">Open in Maps</button>
                  </div>
                </div>
              </div>

              <div className="find-us-item flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center shrink-0">
                  <Clock className="text-terracotta w-6 h-6" />
                </div>
                <div className="w-full">
                  <h4 className="font-bold text-charcoal text-lg mb-3">Hours</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="block text-muted-gold font-bold uppercase tracking-wide mb-1">Restaurant</span>
                      <span className="block text-charcoal/70">Tue - Sun: 12 PM - 10 PM</span>
                      <span className="block text-charcoal/70">Mon: Closed</span>
                    </div>
                    <div>
                      <span className="block text-muted-gold font-bold uppercase tracking-wide mb-1">Lounge</span>
                      <span className="block text-charcoal/70">Wed - Sun: 9 PM - 2 AM</span>
                      <span className="block text-charcoal/70">Mon - Tue: Closed</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="find-us-item flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center shrink-0">
                  <Phone className="text-terracotta w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal text-lg">Contact</h4>
                  <p className="text-charcoal/70 mt-1">+27 72 874 4451</p>
                  <p className="text-charcoal/70">reservations@baskim.co.za</p>
                </div>
              </div>
            </div>

            {/* Stylized Map Area */}
            <div className="find-us-item relative h-[400px] w-full rounded-3xl overflow-hidden bg-dark-gray flex items-center justify-center group cursor-pointer">
              {/* Abstract map representation */}
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
              <div className="absolute w-64 h-64 bg-terracotta/20 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 text-center">
                <div className="w-16 h-16 bg-terracotta rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(200,75,49,0.5)] group-hover:scale-110 transition-transform">
                  <MapPin className="text-white w-8 h-8" />
                </div>
                <span className="bg-charcoal text-cream px-4 py-2 rounded-full text-sm font-medium tracking-wide border border-white/10">
                  Maboneng, JHB
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-charcoal text-cream pt-20 pb-10 border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            
            <div className="md:col-span-1">
              <div className="font-heading text-3xl font-bold tracking-wider text-muted-gold mb-6">BASKIM.</div>
              <p className="text-cream/60 text-sm leading-relaxed mb-6">
                A celebration of African heritage, culinary excellence, and vibrant nightlife in the heart of Johannesburg.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-muted-gold hover:text-charcoal transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-muted-gold hover:text-charcoal transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-muted-gold hover:text-charcoal transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Explore</h4>
              <ul className="space-y-3 text-cream/60 text-sm">
                <li><a href="#story" className="hover:text-muted-gold transition-colors">Our Story</a></li>
                <li><a href="#menu" className="hover:text-muted-gold transition-colors">Full Menu (PDF)</a></li>
                <li><a href="#lounge" className="hover:text-muted-gold transition-colors">The Lounge</a></li>
                <li><a href="#gallery" className="hover:text-muted-gold transition-colors">Gallery</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Legal</h4>
              <ul className="space-y-3 text-cream/60 text-sm">
                <li><a href="#" className="hover:text-muted-gold transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-muted-gold transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-muted-gold transition-colors">Dress Code Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Join the Family</h4>
              <p className="text-cream/60 text-sm mb-4">Subscribe for exclusive event invites and seasonal menu updates.</p>
              <form className="flex" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 w-full text-sm focus:outline-none focus:border-muted-gold"
                />
                <button className="bg-muted-gold text-charcoal px-4 py-2 rounded-r-lg hover:bg-white transition-colors">
                  <Mail className="w-5 h-5" />
                </button>
              </form>
            </div>

          </div>

          <div className="pt-8 border-t border-white/10 text-center text-cream/40 text-sm flex flex-col md:flex-row justify-between items-center">
            <p>&copy; 2026 Baskim Restaurant and Lounge. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Designed in Johannesburg.</p>
          </div>
        </div>
      </footer>

    </main>
  );
}
