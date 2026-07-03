import React from 'react';
import { Phone, MapPin, Clock, Calendar, Mail, Star, ExternalLink, ShieldCheck } from 'lucide-react';
import { Page, LOCALITIES } from '../types';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  
  const handleNavClick = (pageId: Page) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-charcoal text-white pt-16 pb-8 border-t-4 border-brand-terracotta">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
              <div className="w-8 h-8 bg-brand-terracotta text-white rounded flex items-center justify-center font-display font-black text-lg">
                R
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl font-black uppercase tracking-tight leading-none text-white">
                  JRN <span className="text-brand-terracotta">Roofing</span>
                </span>
                <span className="text-[9px] font-bold text-brand-slate uppercase tracking-widest leading-none mt-0.5">
                  Contractors
                </span>
              </div>
            </div>
            
            <p className="text-sm text-gray-400 leading-relaxed">
              Rugged local roofing repairs built around trust, fast action, and Ben's hands-on reputation. Keeping Devon dry, one slate at a time.
            </p>
            
            {/* Google review star summary */}
            <div className="bg-brand-slate/15 p-3.5 rounded-xl border border-gray-800 flex items-center gap-3">
              <div className="bg-amber-400 p-1.5 rounded text-brand-charcoal">
                <Star className="w-5 h-5 fill-current" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">4.8 out of 5 Stars</div>
                <div className="text-xs text-gray-400">Based on 32 Google reviews</div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display text-sm uppercase tracking-wider text-brand-terracotta font-extrabold">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <button onClick={() => handleNavClick('home')} className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left">
                  Home Page
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('services')} className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left">
                  Our Roofing Services
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')} className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left">
                  Request a Free Quote
                </button>
              </li>
              <li>
                <a href="tel:+447835375466" className="text-brand-terracotta font-bold hover:underline block mt-4">
                  Emergency Speed-Dial
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details & Info */}
          <div className="space-y-4">
            <h4 className="font-display text-sm uppercase tracking-wider text-brand-terracotta font-extrabold">
              Contact Ben
            </h4>
            <ul className="space-y-3.5 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-terracotta mt-0.5 shrink-0" />
                <div>
                  <a href="tel:+447835375466" className="text-white hover:underline font-bold block">
                    07835 375466
                  </a>
                  <span className="text-xs text-gray-400">Direct mobile (Click to call)</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-terracotta mt-0.5 shrink-0" />
                <div>
                  <span className="text-white font-bold block">Open 24 Hours</span>
                  <span className="text-xs text-gray-400">Available day & night for emergencies</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-brand-success mt-0.5 shrink-0" />
                <div>
                  <span className="text-white font-bold block">100% Fully Insured</span>
                  <span className="text-xs text-gray-400">Comprehensive public liability cover</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Service Area / Coverage Info */}
          <div className="space-y-4">
            <h4 className="font-display text-sm uppercase tracking-wider text-brand-terracotta font-extrabold">
              Devon Service Area
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              We travel across South West England to deliver rapid roofing fixes. Key areas covered:
            </p>
            {/* Tag cloud layout */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {LOCALITIES.slice(0, 9).map((town) => (
                <span 
                  key={town} 
                  className="text-[11px] bg-brand-slate/10 hover:bg-brand-slate/20 transition-all text-gray-300 border border-gray-800 px-2 py-0.5 rounded"
                >
                  {town}
                </span>
              ))}
              <span className="text-[11px] text-brand-terracotta font-bold self-center ml-1">
                + more towns
              </span>
            </div>
          </div>
        </div>

        {/* Local Business Schema / JSON-LD structured data representation */}
        <div className="mt-12 pt-8 border-t border-gray-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400 text-center">
          <div>
            &copy; {new Date().getFullYear()} JRN Roofing Contractors SW. All rights reserved. Registered in Devon, UK.
          </div>
          <div className="flex gap-4">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span>&bull;</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms & Conditions</span>
            <span>&bull;</span>
            <span className="hover:text-white transition-colors cursor-pointer flex items-center gap-1">
              Devon Local Trades <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
