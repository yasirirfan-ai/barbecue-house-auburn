
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] scale-100 group-hover:scale-110"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1920')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1917]/90 via-[#1c1917]/50 to-[#1c1917]/30"></div>
        <div className="absolute inset-0 bg-[#C2410C]/10 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-6 py-2 mb-8 bg-[#C2410C]/90 text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-full backdrop-blur-md border border-white/10 shadow-2xl">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
          Est. 1976 • {BUSINESS_INFO.yearsInBusiness} Years of BBQ History
        </div>
        
        <h1 className="text-7xl md:text-[10rem] font-serif font-bold text-white mb-6 drop-shadow-2xl leading-[0.85] tracking-tighter">
          Smoked <br/>
          <span className="text-[#C2410C] italic -ml-4">to Perfection</span>
        </h1>
        
        <p className="text-xl md:text-3xl text-stone-300 mb-12 font-light leading-relaxed max-w-2xl mx-auto italic">
          "The best Southern traditional breakfast and pit-smoked BBQ in the Plains."
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button 
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-12 py-5 bg-[#C2410C] hover:bg-[#EA580C] text-white font-bold rounded-2xl transition-all transform hover:scale-105 shadow-2xl shadow-orange-900/40 uppercase tracking-[0.2em] text-xs"
          >
            Explore the Menu
            <div className="absolute inset-0 rounded-2xl border-2 border-white/20 scale-105 opacity-0 group-hover:opacity-100 transition-all"></div>
          </button>
          <a 
            href={`tel:${BUSINESS_INFO.phone}`}
            className="px-12 py-5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl transition-all backdrop-blur-md border border-white/20 uppercase tracking-[0.2em] text-xs"
          >
            Order Takeout
          </a>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-12 text-white/90">
          <div className="space-y-1">
            <span className="block text-4xl font-serif font-bold text-[#C2410C]">48</span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-stone-500">Years in Auburn</span>
          </div>
          <div className="space-y-1">
            <span className="block text-4xl font-serif font-bold text-[#C2410C]">7AM</span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-stone-500">Fresh Biscuits</span>
          </div>
          <div className="space-y-1">
            <span className="block text-4xl font-serif font-bold text-[#C2410C]">#1</span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-stone-500">Pork Platter</span>
          </div>
          <div className="space-y-1">
            <span className="block text-4xl font-serif font-bold text-[#C2410C]">12H</span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-stone-500">Hickory Smoke</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.5em] text-white/30 font-black">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent"></div>
      </div>
    </div>
  );
};

export default Hero;
