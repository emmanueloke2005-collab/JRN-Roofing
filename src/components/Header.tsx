import React, { useState, useEffect } from 'react';
import { Phone, ArrowRight, Menu, X, ShieldCheck } from 'lucide-react';
import { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scroll for header styling & sticky mobile trigger
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; id: Page }[] = [
    { label: 'Home', id: 'home' },
    { label: 'Our Services', id: 'services' },
    { label: 'Contact Ben', id: 'contact' },
  ];

  const handleNavClick = (pageId: Page) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* 24-Hour Emergency Banner */}
      <div className="bg-brand-charcoal border-b border-brand-terracotta/20 text-white py-2 px-4 text-xs font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="font-bold text-brand-terracotta uppercase">24HR Emergency Callout:</span>
            <span>Storm damage, active leaks & loose tiles across Devon</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+447835375466" className="font-bold text-brand-terracotta hover:underline flex items-center gap-1 transition-all">
              <Phone className="w-3.5 h-3.5 fill-current" />
              <span>07835 375466</span>
            </a>
            <span className="text-gray-400 hidden md:inline">|</span>
            <span className="text-gray-300 hidden md:inline flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-success" /> Fully Insured Local Tradesman
            </span>
          </div>
        </div>
      </div>

      {/* Primary Sticky Header */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-brand-charcoal/95 backdrop-blur-md shadow-md py-3 text-white' 
          : 'bg-brand-charcoal py-5 text-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
          
          {/* Logo with settled tile micro-animation */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <div className="relative flex flex-col items-center justify-center">
              {/* Roof tile icon */}
              <div className="w-9 h-9 bg-brand-terracotta text-white rounded flex items-center justify-center font-display font-black text-xl shadow-md transition-all duration-300 group-hover:rotate-6">
                R
              </div>
              {/* Micro-animating slate badge */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-brand-slate rounded-sm border border-white transform rotate-45 animate-bounce"></div>
            </div>
            
            <div className="flex flex-col">
              <span className="font-display text-2xl font-black uppercase tracking-tight leading-none text-white">
                JRN <span className="text-brand-terracotta">Roofing</span>
              </span>
              <span className="text-[10px] font-bold text-brand-slate uppercase tracking-widest leading-none mt-0.5">
                Contractors
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-medium">
            {navItems.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1.5 text-sm tracking-wide transition-colors cursor-pointer select-none font-sans ${
                    active ? 'text-brand-terracotta font-bold' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {/* Sliding Underline indicator */}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-terracotta rounded-full transition-all duration-300"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA Action button with click feedback */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="tel:+447835375466"
              className="bg-brand-terracotta hover:bg-brand-terracotta/90 text-white font-display text-sm uppercase tracking-wider font-extrabold px-5 py-2.5 rounded-lg flex items-center gap-2 shadow-sm transition-all duration-200 active:scale-95 active:shadow-inner"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Call Ben: 07835 375466</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2 text-gray-300 hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-brand-charcoal border-b border-brand-terracotta/20 py-4 px-6 shadow-xl flex flex-col gap-4 animate-fade-in">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left py-2.5 font-display text-lg tracking-wide uppercase border-b border-gray-800/60 ${
                  currentPage === item.id ? 'text-brand-terracotta font-bold' : 'text-gray-300'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <a 
                href="tel:+447835375466"
                className="bg-brand-terracotta hover:bg-brand-terracotta/90 text-white font-display uppercase tracking-wider text-center font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call Ben Now</span>
              </a>
              <a 
                href="https://wa.me/447835375466"
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-display uppercase tracking-wider text-center font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow"
              >
                {/* Whatsapp SVG Icon */}
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.968C16.63 1.97 14.155.941 11.53.941c-5.44 0-9.863 4.373-9.867 9.802-.001 1.764.47 3.483 1.365 5.013l-.989 3.61 3.733-.967zm12.39-7.234c-.318-.16-.1.085-1.554-.805-.285-.165-.492-.246-.701.066-.208.313-.807 1.013-.989 1.219-.181.206-.363.23-.68.07-.318-.16-1.341-.493-2.553-1.574-.943-.84-1.58-1.879-1.764-2.194-.186-.314-.02-.484.14-.641.143-.14.318-.371.477-.556.16-.186.213-.317.318-.528.106-.211.053-.396-.026-.556-.079-.16-.701-1.687-.96-2.311-.252-.607-.508-.525-.701-.535-.181-.01-.389-.012-.596-.012-.208 0-.547.078-.833.393-.286.315-1.093 1.069-1.093 2.607 0 1.538 1.12 3.024 1.275 3.233.156.21 2.2 3.355 5.328 4.701.744.32 1.325.511 1.777.654.747.238 1.428.204 1.966.124.6-.089 1.848-.755 2.11-1.448.262-.693.262-1.287.184-1.414-.078-.127-.285-.208-.603-.369z" />
                </svg>
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
