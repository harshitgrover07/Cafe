import React, { useState } from 'react';
import { MENU_ITEMS, CATEGORIES } from '../constants';
import { Download, Leaf, Flame, Info } from 'lucide-react';
import { DietaryType } from '../types';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const DietaryIcon = ({ type }: { type: DietaryType }) => {
    switch (type) {
      case DietaryType.VEG:
        return <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full border border-green-200">Veg</span>;
      case DietaryType.VEGAN:
        return <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200"><Leaf size={10} /> Vegan</span>;
      case DietaryType.GLUTEN_FREE:
        return <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-200">GF</span>;
      case DietaryType.NON_VEG:
        return <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded-full border border-red-200">Non-Veg</span>;
      default:
        return null;
    }
  };

  return (
    <div className="py-16 bg-white" id="menu">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-brand-terracotta font-bold uppercase tracking-widest text-sm mb-2">Our Offerings</h2>
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">Discover Our Menu</h3>
          <p className="text-gray-600">
            From quick bites to wholesome meals. We source fresh ingredients to bring you authentic flavors.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 overflow-x-auto pb-4 scrollbar-hide">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                activeCategory === category 
                  ? 'bg-brand-terracotta text-white shadow-md transform scale-105' 
                  : 'bg-brand-cream text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 max-w-5xl mx-auto">
          {filteredItems.map(item => (
            <div key={item.id} className="group relative flex justify-between items-start gap-4 border-b border-dashed border-gray-200 pb-6 hover:bg-gray-50 transition-colors p-2 rounded-lg">
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-serif font-bold text-lg text-gray-800 group-hover:text-brand-terracotta transition-colors">
                    {item.name}
                  </h4>
                  {item.popular && (
                    <span className="text-xs text-brand-terracotta flex items-center gap-0.5 font-bold">
                      <Flame size={12} fill="currentColor" /> Bestseller
                    </span>
                  )}
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                <div className="flex gap-2 mt-2">
                  {item.dietary.map(d => <DietaryIcon key={d} type={d} />)}
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-bold text-gray-900 text-lg">₹{item.price}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Download & Notice */}
        <div className="mt-16 text-center space-y-4">
          <button className="inline-flex items-center gap-2 text-brand-terracotta border border-brand-terracotta px-6 py-3 rounded-lg hover:bg-brand-terracotta hover:text-white transition-colors font-bold text-sm">
            <Download size={18} />
            Download Full Menu (PDF)
          </button>
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-4">
            <Info size={14} />
            <p>Prices are exclusive of taxes. Please inform our staff about any allergies.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;