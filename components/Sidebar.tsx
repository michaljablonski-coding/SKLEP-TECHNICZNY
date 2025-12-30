import React, { useState } from 'react';
import { CATEGORIES } from '../constants';
import { ChevronRight, ChevronDown, Menu } from 'lucide-react';

export const Sidebar: React.FC = () => {
  // Track open categories by ID
  const [openCategories, setOpenCategories] = useState<Set<string>>(new Set(['bearings', 'chemicals']));

  const toggleCategory = (id: string) => {
    setOpenCategories(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <aside className="w-full md:w-64 flex-shrink-0 bg-white border-r border-brand-border h-full min-h-screen hidden md:block">
      <div className="p-4 border-b border-brand-border bg-gray-50">
        <h2 className="font-bold text-gray-900 flex items-center gap-2 uppercase text-sm tracking-wide">
          <Menu size={16} className="text-brand-red" />
          Kategorie Produktów
        </h2>
      </div>
      <nav className="p-2">
        <ul className="space-y-1">
          {CATEGORIES.map(category => {
            const isOpen = openCategories.has(category.id);
            const hasSub = category.subcategories && category.subcategories.length > 0;

            return (
              <li key={category.id} className="select-none">
                <div 
                  className={`flex items-center justify-between p-3 cursor-pointer group transition-colors ${isOpen ? 'bg-gray-50' : 'hover:bg-gray-50'}`}
                  onClick={() => hasSub && toggleCategory(category.id)}
                >
                  <span className={`text-sm font-semibold ${isOpen ? 'text-brand-red' : 'text-gray-700 group-hover:text-gray-900'}`}>
                    {category.name}
                  </span>
                  {hasSub && (
                    <span className="text-gray-400">
                      {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </span>
                  )}
                </div>
                
                {/* Subcategories */}
                {isOpen && hasSub && (
                  <ul className="ml-4 pl-4 border-l border-gray-200 mt-1 mb-2 space-y-1">
                    {category.subcategories!.map(sub => (
                      <li key={sub.id}>
                        <a 
                          href={`#${sub.id}`} 
                          className="block py-1.5 text-sm text-gray-500 hover:text-brand-red hover:translate-x-1 transition-all"
                        >
                          {sub.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
      
      {/* Sidebar Ad/Promo (Common in B2B) */}
      <div className="p-4 mt-8 border-t border-brand-border">
        <div className="bg-gray-100 p-4 border border-gray-200 text-center">
          <h4 className="font-bold text-gray-800 text-sm mb-2">Katalog Online</h4>
          <p className="text-xs text-gray-600 mb-3">Pobierz najnowszy katalog Optibelt 2025</p>
          <button className="text-xs font-bold text-brand-red hover:underline uppercase">Pobierz PDF</button>
        </div>
      </div>
    </aside>
  );
};