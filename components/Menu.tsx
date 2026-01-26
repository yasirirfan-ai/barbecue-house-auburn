
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

const Menu: React.FC = () => {
  const [filter, setFilter] = useState<'all' | MenuItem['category']>('all');

  const filteredItems = filter === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === filter);

  const categories: { id: 'all' | MenuItem['category'], label: string }[] = [
    { id: 'all', label: 'Full Menu' },
    { id: 'breakfast', label: 'Breakfast' },
    { id: 'mains', label: 'Main Courses' },
    { id: 'sandwiches', label: 'Sandwiches' },
    { id: 'sides', label: 'Sides' },
    { id: 'desserts', label: 'Desserts' }
  ];

  return (
    <div className="py-24 bg-[#FDFCF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[#C2410C] font-bold uppercase tracking-[0.3em] text-xs mb-4">Old-Fashioned Pit BBQ</h2>
          <h3 className="text-5xl md:text-6xl font-serif font-bold text-[#292524] mb-6">Feast on the Plains</h3>
          <p className="text-stone-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Since 1976, we've been smoking the finest meats and baking the fluffiest biscuits in Auburn. 
            Select a category below to browse our favorites.
          </p>
          <div className="w-24 h-1 bg-[#C2410C] mx-auto mt-8 opacity-30"></div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-2 rounded-lg font-bold transition-all duration-300 border ${
                filter === cat.id 
                ? 'bg-[#C2410C] border-[#C2410C] text-white shadow-lg' 
                : 'bg-white border-stone-200 text-stone-600 hover:border-[#C2410C] hover:text-[#C2410C]'
              } uppercase tracking-widest text-xs`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="flex flex-col sm:flex-row gap-6 group"
            >
              <div className="sm:w-48 sm:h-48 h-64 overflow-hidden rounded-2xl shadow-md shrink-0">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-2xl font-serif font-bold text-[#292524] leading-tight">
                    {item.name}
                  </h4>
                  <span className="text-[#C2410C] font-bold font-serif text-xl">{item.price}</span>
                </div>
                {item.tags && item.tags.length > 0 && (
                  <div className="flex gap-2 mb-3">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase font-black tracking-tighter text-white bg-orange-800 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-stone-500 leading-relaxed italic text-sm mb-4">
                  {item.description}
                </p>
                <div className="mt-auto flex items-center gap-2">
                  <div className="h-px bg-stone-200 flex-grow"></div>
                  <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">
                    {item.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 p-1 rounded-3xl bg-gradient-to-r from-orange-900 to-orange-700 shadow-2xl">
          <div className="bg-[#292524] rounded-[calc(1.5rem-1px)] p-10 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px'}}></div>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 relative z-10">Bring the Pit Home</h3>
            <p className="text-stone-400 text-lg max-w-2xl mx-auto mb-10 relative z-10">
              Planning a gameday tailgate or a graduation party? We offer bulk orders 
              and full-service catering for groups of 10 to 1,000.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <button className="px-10 py-4 bg-[#C2410C] hover:bg-[#EA580C] text-white font-bold rounded-xl transition-all uppercase tracking-widest">
                Download Catering PDF
              </button>
              <button className="px-10 py-4 border border-stone-600 text-white hover:bg-stone-800 font-bold rounded-xl transition-all uppercase tracking-widest">
                Custom Inquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
