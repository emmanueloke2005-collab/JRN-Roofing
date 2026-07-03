import React, { useState, useEffect } from 'react';
import { Phone, CheckCircle2, Star, Shield, Clock, MessageSquare, ArrowRight, Wrench, AlertTriangle, ChevronRight, Eye } from 'lucide-react';
import { Page, REVIEWS, SERVICES, BEFORE_AFTER_JOBS, IMAGES } from '../types';
import StatsCounter from './StatsCounter';
import BeforeAfterSlider from './BeforeAfterSlider';

interface HomeViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function HomeView({ setCurrentPage }: HomeViewProps) {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  // Auto-scroll testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReviewIndex((prev) => (prev + 1) % 3); // top 3 main reviews
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const trustPillars = [
    {
      icon: <Clock className="w-6 h-6 text-brand-terracotta" />,
      title: "Fast Response Speed",
      desc: "On-site within the hour for active storm damage and water leaks. Ben makes quick, safe decisions to prevent massive internal ceiling damage."
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-brand-terracotta" />,
      title: "Fair & Economical Pricing",
      desc: "Honest quotes, upfront pricing, and no high-pressure jargon. We diagnose what needs fixing now and provide the most affordable, safe options."
    },
    {
      icon: <Wrench className="w-6 h-6 text-brand-terracotta" />,
      title: "Personal Trade Service",
      desc: "No corporate middleman. Ben oversees and carries out every single roof repair himself, ensuring high-quality, long-term craftsmanship."
    },
    {
      icon: <Shield className="w-6 h-6 text-brand-terracotta" />,
      title: "Fully Insured & Reliable",
      desc: "Equipped with massive liability insurance cover and a track record of 32+ high-praise local reviews. A name you can sleep easy under."
    }
  ];

  return (
    <div className="space-y-0">
      
      {/* 1. HERO SECTION WITH KEN-BURNS BACKGROUND */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-brand-charcoal overflow-hidden py-16 md:py-24">
        
        {/* Background Image with slow Ken-Burns zoom and dark slate tint overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.hero} 
            alt="Roof repairs under clay tiles in Devon" 
            className="w-full h-full object-cover opacity-35 scale-105 animate-[pulse_10s_infinite_alternate]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/80 to-transparent"></div>
        </div>

        {/* Floating visual angle elements to represent roofline silhouettes */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-brand-sand clip-path-roofline hidden md:block"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 text-center text-white space-y-8">
          
          {/* Shimmering Trust Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 shadow-sm shimmer-badge animate-pulse">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-300 flex items-center gap-1">
              ★ 4.8 Rating from 32 Devon Reviews
            </span>
          </div>

          {/* Bold Industrial Headline */}
          <h1 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight leading-none text-white max-w-4xl mx-auto">
            Devon's Trusted <br className="hidden sm:inline"/>
            <span className="text-brand-terracotta">Roofing Contractor</span> — Fixed Fast, Done Right.
          </h1>

          {/* Simple Reassuring Subhead */}
          <p className="font-sans text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Emergency leak repairs, direct tile replacements & storm damage protection. No complex contracts, just honest craftsmanship by Ben. Available 24 hours.
          </p>

          {/* CTAs with active scale presses */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <a 
              href="tel:+447835375466"
              className="w-full sm:w-auto bg-brand-terracotta hover:bg-brand-terracotta/95 text-white font-display text-lg uppercase tracking-wider font-extrabold px-8 py-4 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:shadow-brand-terracotta/20 transition-all duration-200 active:scale-95"
            >
              <Phone className="w-5 h-5 fill-current" />
              <span>Call Ben: 07835 375466</span>
            </a>
            <button 
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto bg-white hover:bg-gray-50 text-brand-charcoal font-display text-lg uppercase tracking-wider font-extrabold px-8 py-4 rounded-xl flex items-center justify-center gap-2 border border-gray-100 shadow-lg transition-all duration-200 active:scale-95"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Quick trust metrics strip */}
          <div className="grid grid-cols-3 max-w-lg mx-auto pt-8 border-t border-white/10 gap-2 text-center">
            <div>
              <div className="text-sm font-bold text-white">Newton Abbot Based</div>
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Devon-Wide Coverage</div>
            </div>
            <div className="border-x border-white/10">
              <div className="text-sm font-bold text-brand-terracotta">100% Insured</div>
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Public Liability</div>
            </div>
            <div>
              <div className="text-sm font-bold text-white">Open 24 Hours</div>
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Active Emergency Call</div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. STATS & REASSURANCE BAR */}
      <section className="bg-white py-12 border-y border-gray-100 relative z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatsCounter targetValue={4.8} decimals={1} suffix="/5" label="Google Star Rating" />
            <StatsCounter targetValue={32} suffix="+" label="Happy Customer Reviews" />
            <StatsCounter targetValue={24} suffix=" Hours" label="Emergency Availability" />
            <StatsCounter targetValue={15} suffix="+" label="Years Active Experience" />
          </div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW (TEASER) */}
      <section className="py-20 bg-brand-sand">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand-slate tracking-widest uppercase bg-brand-slate/10 px-2.5 py-1 rounded">
                What We Do
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tight text-brand-charcoal">
                Our Primary Roofing Services
              </h2>
              <p className="text-gray-600 max-w-xl font-medium">
                Slipping slates, broken tiles, storm repair, or proactive inspections — Ben has the South West covered with clean, watertight craftsmanship.
              </p>
            </div>
            <button 
              onClick={() => {
                setCurrentPage('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-4 md:mt-0 inline-flex items-center gap-2 font-display text-brand-terracotta uppercase font-bold tracking-wider group hover:underline"
            >
              <span>View All Services</span>
              <ChevronRight className="w-5 h-5 transition-transform duration-150 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service, index) => (
              <div 
                key={service.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all duration-300"
              >
                {/* Compact Service Image with no-referrer */}
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={service.imageUrl} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {index === 0 && (
                    <div className="absolute top-4 left-4 bg-red-600 text-white font-display text-xs tracking-wider px-2 py-1 rounded shadow font-bold uppercase animate-pulse">
                      Urgent Request
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl text-brand-charcoal uppercase tracking-tight leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setCurrentPage('services');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1 text-sm font-bold text-brand-slate hover:text-brand-terracotta transition-colors group cursor-pointer self-start"
                  >
                    <span>Read repair details</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE JRN (Pillars from real review themes) */}
      <section className="py-20 bg-brand-charcoal text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-bold text-brand-terracotta tracking-widest uppercase bg-brand-terracotta/10 px-2.5 py-1 rounded">
              The JRN Standard
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
              Why Devon Neighbors Choose Ben
            </h2>
            <p className="text-gray-400 font-sans">
              We run a clean, honest local operation. No flashy sales tactics, just high-tensile roof repairs that hold strong during Devon's wet winters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {trustPillars.map((pillar, i) => (
              <div 
                key={i}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4 hover:bg-white/10 transition-all duration-300"
              >
                <div className="bg-white/10 p-3 rounded-xl w-fit">
                  {pillar.icon}
                </div>
                <h3 className="font-display text-xl text-white uppercase tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Quick quote prompt */}
          <div className="mt-16 bg-brand-terracotta/10 border border-brand-terracotta/25 p-8 rounded-2xl text-center max-w-3xl mx-auto space-y-4">
            <h3 className="font-display text-2xl uppercase tracking-tight text-white">
              Need a fast quote or on-site visual check?
            </h3>
            <p className="text-sm text-gray-300 max-w-xl mx-auto">
              Send Ben a direct description or photo of your roof issue. He usually replies to WhatsApp messages or callback requests within 30 minutes.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <a 
                href="tel:+447835375466"
                className="bg-brand-terracotta hover:bg-brand-terracotta/90 text-white font-display text-sm uppercase tracking-wider font-extrabold px-6 py-3 rounded-lg flex items-center gap-2 shadow"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call 07835 375466</span>
              </a>
              <a 
                href="https://wa.me/447835375466"
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-display text-sm uppercase tracking-wider font-extrabold px-6 py-3 rounded-lg flex items-center gap-2 shadow"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Ben</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 5. FEATURED REVIEWS CAROUSEL */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold text-brand-slate tracking-widest uppercase bg-brand-slate/10 px-2.5 py-1 rounded">
              Verified Google Reviews
            </span>
            <h2 className="font-display text-4xl font-black uppercase tracking-tight text-brand-charcoal">
              What Homeowners Say About JRN
            </h2>
            <p className="text-gray-600 max-w-md mx-auto">
              Real repair experiences from neighbors across Newton Abbot, Torquay, and Exeter.
            </p>
          </div>

          {/* Carousel container */}
          <div className="relative bg-brand-sand rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm overflow-hidden">
            
            {/* Carousel Item */}
            <div className="space-y-6 transition-all duration-500">
              <div className="flex justify-between items-start">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-brand-slate uppercase bg-white px-2.5 py-1 rounded border border-gray-200 shadow-sm">
                  {REVIEWS[activeReviewIndex].tag}
                </span>
              </div>

              <blockquote className="font-sans text-lg md:text-xl text-brand-charcoal italic font-medium leading-relaxed">
                "{REVIEWS[activeReviewIndex].text}"
              </blockquote>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-200/60">
                <div className="w-10 h-10 bg-brand-charcoal text-white rounded-full flex items-center justify-center font-display font-bold">
                  {REVIEWS[activeReviewIndex].name.charAt(0)}
                </div>
                <div>
                  <cite className="not-italic font-display text-base text-brand-charcoal uppercase tracking-tight font-extrabold block">
                    {REVIEWS[activeReviewIndex].name}
                  </cite>
                  <span className="text-xs text-gray-500 block">
                    {REVIEWS[activeReviewIndex].location} &bull; {REVIEWS[activeReviewIndex].date}
                  </span>
                </div>
              </div>
            </div>

            {/* Slider Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveReviewIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    activeReviewIndex === idx ? 'bg-brand-terracotta w-6' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to review ${idx + 1}`}
                />
              ))}
            </div>

          </div>

          <div className="text-center mt-8">
            <button 
              onClick={() => {
                setCurrentPage('services');
                // Scroll specifically down to the reviews section on services page
                setTimeout(() => {
                  const el = document.getElementById('full-reviews-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-sm font-bold text-brand-slate hover:text-brand-terracotta transition-colors underline cursor-pointer"
            >
              Read all 32 verified customer reviews on the services page
            </button>
          </div>

        </div>
      </section>

      {/* 6. BEFORE/AFTER GALLERY TEASER */}
      <section className="py-20 bg-brand-sand">
        <div className="max-w-4xl mx-auto px-4 md:px-6 space-y-10">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-bold text-brand-slate tracking-widest uppercase bg-brand-slate/10 px-2.5 py-1 rounded">
              Aesthetic Proof
            </span>
            <h2 className="font-display text-4xl font-black uppercase tracking-tight text-brand-charcoal">
              Recent On-Site Repairs
            </h2>
            <p className="text-gray-600 max-w-lg mx-auto">
              We match tile shapes and weathering closely so you can’t tell where the original damage was. Drag the bar below to see.
            </p>
          </div>

          {/* Embed draggable slider */}
          <div className="max-w-xl mx-auto">
            <BeforeAfterSlider 
              beforeImg={BEFORE_AFTER_JOBS[0].beforeImg} 
              afterImg={BEFORE_AFTER_JOBS[0].afterImg} 
              title={BEFORE_AFTER_JOBS[0].title}
              category={BEFORE_AFTER_JOBS[0].category}
            />
          </div>

          <div className="text-center">
            <button
              onClick={() => {
                setCurrentPage('services');
                setTimeout(() => {
                  const el = document.getElementById('before-after-gallery');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="inline-flex items-center gap-2 bg-brand-charcoal text-white font-display text-sm uppercase tracking-wider font-bold px-6 py-3.5 rounded-lg shadow hover:bg-brand-charcoal/90 transition-all duration-150 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>See More Before / After Case Studies</span>
            </button>
          </div>

        </div>
      </section>

      {/* 7. EMERGENCY CTA BANNER */}
      <section className="bg-brand-terracotta text-white py-12 relative overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        
        <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <AlertTriangle className="w-3.5 h-3.5" /> Active Storm Damage or Ceiling Drip?
            </div>
            <h3 className="font-display text-3xl md:text-4xl font-black uppercase tracking-tight">
              Don't wait for the leak to rot your ceiling.
            </h3>
            <p className="text-sm text-white/90">
              Ben is available 24 hours a day for immediate storm tarping and clay tile replacements across Devon. Safe, fast, and economical.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a 
              href="tel:+447835375466"
              className="bg-brand-charcoal hover:bg-brand-charcoal/90 text-white font-display text-base uppercase tracking-wider font-extrabold px-6 py-3.5 rounded-xl flex items-center justify-center gap-2.5 shadow-lg active:scale-95"
            >
              <Phone className="w-4 h-4 fill-current text-brand-terracotta" />
              <span>Call Ben: 07835 375466</span>
            </a>
            <a 
              href="https://wa.me/447835375466"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-display text-base uppercase tracking-wider font-extrabold px-6 py-3.5 rounded-xl flex items-center justify-center gap-2.5 shadow-lg active:scale-95"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>WhatsApp Message</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
