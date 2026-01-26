
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import { BUSINESS_INFO } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      if (scrollPos < 500) setActiveSection('home');
      else if (scrollPos < 1500) setActiveSection('menu');
      else if (scrollPos < 2200) setActiveSection('reviews');
      else setActiveSection('contact');
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col scroll-smooth selection:bg-orange-200 selection:text-orange-900">
      <Navbar activeSection={activeSection} />
      
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>

        <section id="info" className="bg-[#292524] py-16 text-white border-y border-stone-800 relative">
          <div className="absolute inset-0 opacity-5 pointer-events-none" style={{backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")'}}></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
              <div className="p-4 flex flex-col items-center md:items-start">
                <div className="text-[#C2410C] mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-serif font-bold mb-2 uppercase tracking-widest text-orange-500">Service Hours</h3>
                <p className="text-stone-400 font-medium">Mon - Fri: <span className="text-white">7:00 am - 8:00 pm</span></p>
                <p className="text-xs mt-2 text-stone-500 italic">Open for all home game Saturdays!</p>
              </div>
              
              <div className="p-4 border-y md:border-y-0 md:border-x border-stone-800 flex flex-col items-center md:items-start">
                <div className="text-[#C2410C] mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-serif font-bold mb-2 uppercase tracking-widest text-orange-500">Find the Pit</h3>
                <p className="text-stone-400">{BUSINESS_INFO.address}</p>
                <p className="text-stone-400">{BUSINESS_INFO.city}, {BUSINESS_INFO.state} {BUSINESS_INFO.zip}</p>
              </div>

              <div className="p-4 flex flex-col items-center md:items-start">
                <div className="text-[#C2410C] mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-serif font-bold mb-2 uppercase tracking-widest text-orange-500">Contact Us</h3>
                <p className="text-2xl font-serif font-bold text-white mb-1">{BUSINESS_INFO.phone}</p>
                <a href={`tel:${BUSINESS_INFO.phone}`} className="text-xs uppercase tracking-[0.2em] font-bold text-orange-700 hover:text-orange-500 transition-colors">Call To Order</a>
              </div>
            </div>
          </div>
        </section>

        <section id="menu">
          <Menu />
        </section>

        <section id="reviews">
          <Reviews />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
