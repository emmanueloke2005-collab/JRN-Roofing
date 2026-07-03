import React, { useState } from 'react';
import { Phone, CheckCircle2, Star, Calendar, Clock, MapPin, ChevronRight, MessageSquare, AlertTriangle, Hammer, Wrench, ShieldCheck, Tag } from 'lucide-react';
import { Page, SERVICES, REVIEWS, BEFORE_AFTER_JOBS, LOCALITIES } from '../types';
import BeforeAfterSlider from './BeforeAfterSlider';

interface ServicesViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function ServicesView({ setCurrentPage }: ServicesViewProps) {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [selectedTown, setSelectedTown] = useState<string>('Newton Abbot');

  const tags = ['All', 'Emergency', 'Leak Repair', 'Storm Damage', 'Tile Replacement', 'Inspection'];

  const filteredReviews = selectedTag === 'All'
    ? REVIEWS
    : REVIEWS.filter(rev => rev.tag === selectedTag);

  const processSteps = [
    {
      num: "01",
      title: "Call or Message Ben",
      desc: "Speak directly to Ben on 07835 375466. Give a brief description of the issue or send a quick photo over WhatsApp."
    },
    {
      num: "02",
      title: "Fast On-Site Assessment",
      desc: "We arrange a convenient window. For emergency storm leaks, Ben aims to be on-site within the hour to secure the structure."
    },
    {
      num: "03",
      title: "Honest Upfront Quote",
      desc: "A clear verbal and written price detailing materials and hours. No corporate sales pitching, just what you need to stay dry."
    },
    {
      num: "04",
      title: "Clean, Quality Repair",
      desc: "We source matching tiles, carry out the repair thoroughly, clear every piece of debris, and provide digital photographs."
    }
  ];

  return (
    <div className="space-y-0 bg-brand-sand">
      
      {/* 1. PAGE HERO (COMPACT) */}
      <section className="bg-brand-charcoal text-white py-16 relative overflow-hidden border-b border-brand-terracotta/20">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal to-brand-charcoal/40 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-slate mb-4">
            <span onClick={() => setCurrentPage('home')} className="hover:text-white cursor-pointer transition-colors">Home</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-brand-terracotta">Roofing Services</span>
          </div>

          <div className="max-w-2xl space-y-4">
            <h1 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tight leading-none text-white">
              What We Do & How We Fix It
            </h1>
            <p className="text-gray-300 text-base md:text-lg">
              From loose slate replacements above glass conservatories to 24-hour storm tarping. Look through our full service list and recent repairs in Devon.
            </p>
          </div>

        </div>
      </section>

      {/* 2. SERVICE DETAIL BLOCKS (Alternating image/text layout) */}
      <section className="py-20 max-w-7xl mx-auto px-4 md:px-6 space-y-24">
        {SERVICES.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div 
              key={service.id}
              className={`flex flex-col md:flex-row items-center gap-10 md:gap-16 ${
                isEven ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              
              {/* Image Column */}
              <div className="w-full md:w-1/2 rounded-2xl overflow-hidden border border-gray-100 shadow-md h-80 md:h-96 relative">
                <img 
                  src={service.imageUrl} 
                  alt={service.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 bg-brand-charcoal/90 text-white font-display text-xs tracking-wider px-3 py-1.5 rounded uppercase font-bold border border-white/10">
                  JRN Verified Service
                </div>
              </div>

              {/* Text Column */}
              <div className="w-full md:w-1/2 space-y-5">
                <div className="inline-flex items-center gap-1.5 bg-brand-slate/10 px-3 py-1 rounded-full text-xs font-bold text-brand-slate uppercase tracking-wider">
                  <Tag className="w-3.5 h-3.5" /> Services Suite
                </div>
                
                <h2 className="font-display text-3xl md:text-4xl font-black uppercase tracking-tight text-brand-charcoal">
                  {service.title}
                </h2>
                
                <p className="text-gray-600 leading-relaxed font-medium">
                  {service.longDesc}
                </p>

                {/* Bullet Points with check icons */}
                <ul className="space-y-3 font-sans text-sm text-brand-charcoal font-semibold">
                  {service.bulletPoints.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-success shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3">
                  <a 
                    href="tel:+447835375466"
                    className="inline-flex items-center gap-2 bg-brand-terracotta hover:bg-brand-terracotta/90 text-white font-display text-xs uppercase tracking-wider font-extrabold px-5 py-3 rounded-lg shadow-sm active:scale-95 transition-all"
                  >
                    <Phone className="w-3.5 h-3.5 fill-current" />
                    <span>Ask Ben About This Repair</span>
                  </a>
                </div>
              </div>

            </div>
          );
        })}
      </section>

      {/* 3. PROCESS / HOW IT WORKS */}
      <section className="py-20 bg-brand-charcoal text-white relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-bold text-brand-terracotta tracking-widest uppercase bg-brand-terracotta/10 px-2.5 py-1 rounded">
              Straightforward Trade
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
              The 4-Step Repair Process
            </h2>
            <p className="text-gray-400">
              We make the repair process as simple and friction-free as possible. No complicated contracts, just quality work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-brand-terracotta/55 transition-all">
                <div className="absolute -top-6 left-6 font-display text-5xl font-black text-brand-terracotta/40">
                  {step.num}
                </div>
                <div className="pt-4 space-y-2">
                  <h3 className="font-display text-lg text-white uppercase tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. BEFORE / AFTER CASE STUDY GALLERY */}
      <section id="before-after-gallery" className="py-20 max-w-7xl mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold text-brand-slate tracking-widest uppercase bg-brand-slate/10 px-2.5 py-1 rounded">
            Our Portfolio
          </span>
          <h2 className="font-display text-4xl font-black uppercase tracking-tight text-brand-charcoal">
            Before & After Case Studies
          </h2>
          <p className="text-gray-600">
            Slide the divider lines back and forth to inspect the weathering color match and clean slate alignments of our completed roof repairs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {BEFORE_AFTER_JOBS.map((job) => (
            <BeforeAfterSlider 
              key={job.id}
              beforeImg={job.beforeImg}
              afterImg={job.afterImg}
              title={job.title}
              category={job.category}
            />
          ))}
        </div>
      </section>

      {/* 5. FULL REVIEWS SECTION WITH TAG FILTERING */}
      <section id="full-reviews-section" className="py-20 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold text-brand-slate tracking-widest uppercase bg-brand-slate/10 px-2.5 py-1 rounded">
              Verified Feedback
            </span>
            <h2 className="font-display text-4xl font-black uppercase tracking-tight text-brand-charcoal">
              Read Our Real Customer Reviews
            </h2>
            <p className="text-gray-600">
              Filtered by problem tags. Homeowners love Ben's speed of communications and fair estimates.
            </p>
          </div>

          {/* Tags cloud filtering */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-brand-terracotta border-brand-terracotta text-white shadow-sm'
                    : 'bg-brand-sand border-gray-200 text-brand-slate hover:bg-gray-100'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredReviews.map((rev) => (
              <div 
                key={rev.id}
                className="bg-brand-sand rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 fill-current ${
                            i < rev.rating ? 'text-amber-400' : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-brand-slate uppercase bg-white px-2 py-0.5 rounded border border-gray-200">
                      {rev.tag}
                    </span>
                  </div>
                  <p className="text-xs text-gray-700 italic leading-relaxed">
                    "{rev.text}"
                  </p>
                </div>

                <div className="flex items-center gap-2.5 pt-3 border-t border-gray-200/50">
                  <div className="w-8 h-8 bg-brand-charcoal text-white rounded-full flex items-center justify-center font-display font-bold text-xs">
                    {rev.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-display text-sm text-brand-charcoal uppercase tracking-tight font-extrabold leading-none">
                      {rev.name}
                    </h4>
                    <span className="text-[10px] text-gray-500 block mt-0.5">
                      {rev.location} &bull; {rev.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {filteredReviews.length === 0 && (
              <div className="col-span-full text-center py-12 text-gray-500 text-sm">
                No reviews found under this specific category tag.
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 6. SERVICE AREA MAP / LIST WITH SEO TARGET SELECTION */}
      <section className="py-20 max-w-7xl mx-auto px-4 md:px-6">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm flex flex-col lg:flex-row gap-10 items-center">
          
          <div className="w-full lg:w-1/2 space-y-5">
            <span className="text-xs font-bold text-brand-slate tracking-widest uppercase bg-brand-slate/10 px-2.5 py-1 rounded">
              Coverage Scope
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-black uppercase tracking-tight text-brand-charcoal">
              Our Devon Service Area
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              We travel to homeowners and businesses throughout the South West. Click on any major town below to confirm our standard dispatch response times.
            </p>

            {/* Coverage interactive selection */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {LOCALITIES.slice(0, 12).map((town) => (
                <button
                  key={town}
                  onClick={() => setSelectedTown(town)}
                  className={`text-left px-3 py-2 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                    selectedTown === town
                      ? 'bg-brand-charcoal border-brand-charcoal text-white'
                      : 'bg-brand-sand border-gray-100 text-brand-charcoal hover:bg-gray-100'
                  }`}
                >
                  📍 {town}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive feedback card for selected town */}
          <div className="w-full lg:w-1/2 bg-brand-sand rounded-2xl p-6 border border-gray-100 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-brand-terracotta rounded-xl text-white">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl text-brand-charcoal uppercase tracking-tight font-extrabold">
                  Roofing in {selectedTown}
                </h3>
                <span className="text-[10px] font-bold text-brand-success uppercase">
                  ✓ Active Standard Dispatch Area
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed font-medium">
              We routinely handle clay tile repairs, wet mortar re-pointing, and emergency post-storm checkups in <strong>{selectedTown}</strong> and adjacent parishes. Ben or a team member can typically provide an on-site look within a few hours of contact.
            </p>

            <div className="border-t border-gray-200/80 pt-4 flex justify-between text-xs text-brand-charcoal font-bold">
              <div>
                <span className="text-gray-500 block uppercase text-[9px] tracking-wider">Emergency Response</span>
                <span>Under 1 Hour</span>
              </div>
              <div className="text-right">
                <span className="text-gray-500 block uppercase text-[9px] tracking-wider">Quote Timing</span>
                <span>Same Day Guarantee</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 7. CTA BANNER (Photo upload style) */}
      <section className="bg-brand-slate text-white py-12 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2 max-w-xl">
            <h3 className="font-display text-2xl md:text-3xl font-black uppercase tracking-tight">
              Not sure what needs fixing?
            </h3>
            <p className="text-sm text-gray-300">
              Send Ben a quick photo of your ceiling stain, moss-build-up, or dislodged tile directly over WhatsApp. We'll identify the tile type and give a fast estimate.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a 
              href="https://wa.me/447835375466"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-display text-sm uppercase tracking-wider font-extrabold px-6 py-3.5 rounded-lg flex items-center justify-center gap-2 shadow active:scale-95 transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Send Photo on WhatsApp</span>
            </a>
            <button 
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-brand-terracotta hover:bg-brand-terracotta/90 text-white font-display text-sm uppercase tracking-wider font-extrabold px-6 py-3.5 rounded-lg flex items-center justify-center gap-2 shadow active:scale-95 transition-all"
            >
              <span>Use Online Quote Form</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
