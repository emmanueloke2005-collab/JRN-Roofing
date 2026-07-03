/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ServicesView from './components/ServicesView';
import ContactView from './components/ContactView';
import { Phone, MessageSquare } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [showMobileCallBar, setShowMobileCallBar] = useState(false);

  // Monitor scroll height to trigger the floating mobile call bar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowMobileCallBar(true);
      } else {
        setShowMobileCallBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Inject Local Business Schema Markup for Local SEO
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "RoofingContractor",
      "name": "JRN Roofing Contractors",
      "image": "https://images.unsplash.com/photo-1622322316447-750d535b443c?auto=format&fit=crop&w=1200&q=80",
      "telephone": "+447835375466",
      "url": window.location.origin,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Newton Abbot",
        "addressRegion": "Devon",
        "addressCountry": "GB"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "50.5284",
        "longitude": "-3.6120"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "32"
      }
    };

    // Remove any existing JRN Schema before adding a new one
    const existingScript = document.getElementById('jrn-localbusiness-schema');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.id = 'jrn-localbusiness-schema';
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const addedScript = document.getElementById('jrn-localbusiness-schema');
      if (addedScript) {
        addedScript.remove();
      }
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-brand-sand selection:bg-brand-terracotta selection:text-white">
      {/* 24h Warning header + Sticky Navigation bar */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Page View router */}
      <main className="flex-grow">
        {currentPage === 'home' && <HomeView setCurrentPage={setCurrentPage} />}
        {currentPage === 'services' && <ServicesView setCurrentPage={setCurrentPage} />}
        {currentPage === 'contact' && <ContactView setCurrentPage={setCurrentPage} />}
      </main>

      {/* Professional structured footer */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* STICKY MOBILE CALL-BAR (Slides up after 300px scroll) */}
      <div 
        className={`fixed bottom-0 left-0 right-0 bg-brand-charcoal border-t border-brand-terracotta/40 py-3.5 px-4 z-50 md:hidden flex gap-3 shadow-[0_-5px_15px_rgba(0,0,0,0.2)] transition-transform duration-300 ${
          showMobileCallBar ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {/* Click-to-call direct dialer */}
        <a 
          href="tel:+447835375466"
          className="flex-1 bg-brand-terracotta hover:bg-brand-terracotta/90 text-white font-display text-xs uppercase tracking-wider font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow"
        >
          <Phone className="w-4 h-4 fill-current" />
          <span>Call Ben</span>
        </a>
        {/* WhatsApp message */}
        <a 
          href="https://wa.me/447835375466"
          target="_blank"
          rel="noreferrer"
          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-display text-xs uppercase tracking-wider font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <span>WhatsApp Quote</span>
        </a>
      </div>
    </div>
  );
}
