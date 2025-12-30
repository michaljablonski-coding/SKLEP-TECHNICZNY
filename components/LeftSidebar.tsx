import React from 'react';
import { CATEGORIES } from '../constants';
import { ChevronRight, Layers, Box, Disc, Wrench, CircleDot, Database, Factory, Activity, Star } from 'lucide-react';

export const LeftSidebar: React.FC = () => {
  
  // Helper to get icon based on category ID
  const getIcon = (id: string) => {
    switch (id) {
      case 'lozyska': return <Disc size={18} />;
      case 'pasy': return <CircleDot size={18} />;
      case 'narzedzia': return <Wrench size={18} />;
      case 'chemia': return <Database size={18} />;
      case 'pneumatyka': return <Factory size={18} />;
      case 'bhp': return <Activity size={18} />;
      default: return <Box size={18} />;
    }
  };

  // Helper for mock featured product image in menu
  const getFeaturedImage = (id: string) => {
     switch(id) {
         case 'lozyska': return "https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_474eddf8df11e86190b5308b92b8027d.webp"; // Using Loctite as placeholder style technical image if real bearing unavailable in context
         case 'pasy': return "https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_3ae6cb5492edecbd2acd5ad0f821be81.webp"; // Using CKD filter part which looks like tech part
         case 'chemia': return "https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_474eddf8df11e86190b5308b92b8027d.webp";
         default: return "https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_af3fd20265030c0da7865f55b4a3e768.webp";
     }
  }

  return (
    <aside className="w-full h-full min-h-[320px] bg-white rounded-xl border border-slate-200 flex flex-col relative shadow-sm">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-2 bg-slate-50 rounded-t-xl">
           <Layers className="text-brand-red" size={20} />
           <h2 className="font-bold text-slate-800 uppercase text-xs tracking-widest">Kategorie</h2>
        </div>

        {/* List */}
        <div className="flex-1 py-1">
           <ul className="flex flex-col">
              {CATEGORIES.map((cat) => (
                <li key={cat.id} className="group static">
                   {/* Main Item */}
                   <div className="px-4 py-2.5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors border-l-2 border-transparent hover:border-brand-red text-slate-600 hover:text-brand-red group-hover:font-medium">
                      <div className="flex items-center gap-3">
                         <span className="text-slate-400 group-hover:text-brand-red transition-colors">{getIcon(cat.id)}</span>
                         <span className="text-xs md:text-sm">{cat.name}</span>
                      </div>
                      {cat.subcategories && (
                        <ChevronRight size={14} className="text-slate-300 group-hover:text-brand-red" />
                      )}
                   </div>

                   {/* MEGA MENU POP-OVER */}
                   {cat.subcategories && (
                     <div className="absolute top-0 left-full w-[700px] h-full min-h-[360px] bg-white border border-slate-200 rounded-r-xl shadow-xl z-50 hidden group-hover:flex flex-col p-6 ml-[-1px]">
                        
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2 border-b border-slate-100 pb-3">
                             {cat.name}
                             <a href="#" className="ml-auto text-xs font-normal text-brand-red hover:underline">Zobacz wszystko</a>
                          </h3>
                          
                          <div className="grid grid-cols-10 gap-8">
                             {/* Col 1: Subcategories (40%) */}
                             <div className="col-span-4">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Podkategorie</h4>
                                <ul className="space-y-2">
                                  {cat.subcategories.map(sub => (
                                    <li key={sub.id}>
                                       <a href="#" className="text-sm text-slate-600 hover:text-brand-red hover:underline flex items-center gap-2">
                                         <span className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-brand-red transition-colors"></span>
                                         {sub.name}
                                       </a>
                                    </li>
                                  ))}
                                  {/* Dummy Extra Items to fill space */}
                                  <li><a href="#" className="text-sm text-slate-600 hover:text-brand-red flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>Akcesoria montażowe</a></li>
                                  <li><a href="#" className="text-sm text-slate-600 hover:text-brand-red flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>Części zamienne</a></li>
                                </ul>
                             </div>
                             
                             {/* Col 2: Brands (30%) */}
                             <div className="col-span-3">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Popularne Marki</h4>
                                <div className="flex flex-wrap gap-2">
                                   {['FAG', 'SKF', 'Optibelt', 'Loctite', 'KTR', 'CX80', 'Gates'].map(brand => (
                                      <span key={brand} className="px-2 py-1 bg-white border border-slate-200 text-xs font-bold text-slate-700 rounded hover:border-brand-red cursor-pointer transition-colors hover:text-brand-red">
                                        {brand}
                                      </span>
                                   ))}
                                </div>
                             </div>

                             {/* Col 3: Hero Product Image (30%) */}
                             <div className="col-span-3">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Bestseller</h4>
                                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 group/item cursor-pointer hover:border-brand-red/30 transition-all">
                                   <div className="relative w-full h-24 mb-2 bg-white rounded border border-slate-100 flex items-center justify-center">
                                      <span className="absolute top-1 left-1 bg-yellow-400 text-white text-[9px] font-bold px-1.5 rounded">TOP</span>
                                      <img src={getFeaturedImage(cat.id)} className="max-w-full max-h-full object-contain mix-blend-multiply p-2 group-hover/item:scale-110 transition-transform" alt="Bestseller" />
                                   </div>
                                   <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">Polecany produkt</div>
                                   <div className="text-xs font-bold text-slate-800 leading-tight mb-2 group-hover/item:text-brand-red line-clamp-2">
                                      Profesjonalny Zestaw Przemysłowy
                                   </div>
                                   <button className="text-[10px] font-bold text-white bg-slate-800 w-full py-1.5 rounded group-hover/item:bg-brand-red transition-colors">
                                      Sprawdź cenę
                                   </button>
                                </div>
                             </div>
                          </div>
                        </div>

                     </div>
                   )}
                </li>
              ))}
           </ul>
        </div>
        
        {/* Footer Link */}
        <div className="p-3 border-t border-slate-100 text-center">
           <a href="#" className="text-xs font-bold text-brand-red hover:underline">Wszystkie kategorie</a>
        </div>

    </aside>
  );
};
