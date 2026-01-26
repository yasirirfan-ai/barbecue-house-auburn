
import React, { useState } from 'react';
import { BUSINESS_INFO } from '../constants';

interface NavbarProps {
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' }
  ];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#292524]/90 backdrop-blur-md text-white border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex items-center cursor-pointer group" onClick={() => scrollTo('home')}>
            <div className="bg-[#C2410C] p-2.5 rounded-xl mr-3 shadow-lg shadow-orange-900/30 group-hover:scale-110 transition-transform">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-serif font-bold tracking-tighter leading-none italic">Price's</h1>
              <p className="text-[10px] uppercase tracking-[0.4em] text-orange-500 font-black">Barbecue House</p>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-10">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-300 ${
                    activeSection === link.id ? 'text-orange-500' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-orange-500 rounded-full"></span>
                  )}
                </button>
              ))}
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="bg-[#C2410C] hover:bg-[#EA580C] text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-orange-900/30 active:scale-95"
              >
                Order Now
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-3 rounded-xl text-stone-400 hover:text-white bg-white/5 transition-all"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#292524] border-t border-white/5 animate-in slide-in-from-top duration-300">
          <div className="px-6 pt-4 pb-8 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="block w-full text-left py-4 text-xs font-black uppercase tracking-[0.3em] text-stone-300 hover:text-orange-500 transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-6">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="block w-full text-center bg-[#C2410C] text-white py-4 rounded-xl font-black uppercase tracking-[0.2em] text-xs shadow-xl"
              >
                Call (334) 826-8277
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
