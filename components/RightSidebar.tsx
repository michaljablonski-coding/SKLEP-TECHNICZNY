import React from 'react';
import { ChevronRight, Box, Star, Smartphone, Lock } from 'lucide-react';

export const RightSidebar: React.FC = () => {
  return (
    <aside className="space-y-6">
      
      {/* Katalogi Online Widget - Card Style */}
      <div className="bg-white border border-slate-200 rounded-xl p-1 shadow-sm group cursor-pointer hover:border-brand-red/50 hover:shadow-md transition-all">
        <div className="bg-slate-800 rounded-lg overflow-hidden relative h-48 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-700 to-slate-900 opacity-90"></div>
          {/* Decorative pattern */}
          <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
          
          <div className="relative z-10 flex flex-col items-center">
             <div className="w-20 h-28 bg-white shadow-2xl rounded-sm transform rotate-6 group-hover:rotate-0 transition-transform duration-500 border border-slate-200 flex flex-col items-center p-2">
                <div className="w-full h-2 bg-brand-red mb-2"></div>
                <div className="text-[6px] text-center uppercase font-bold text-slate-800">Katalog Techniczny</div>
                <div className="flex-grow flex items-center justify-center">
                  <span className="text-xl font-black text-slate-200">2025</span>
                </div>
             </div>
             <div className="mt-4 text-white text-xs font-bold uppercase tracking-widest text-center">
                Katalogi PDF
             </div>
          </div>
        </div>
        <div className="p-3">
          <button className="w-full bg-slate-50 hover:bg-brand-red hover:text-white text-slate-700 border border-slate-200 hover:border-brand-red text-[10px] font-bold uppercase py-2.5 rounded-md flex items-center justify-center gap-2 transition-all">
             Pobierz teraz <ChevronRight size={12} />
          </button>
        </div>
      </div>

      {/* Free Shipping Widget - Stamp Style */}
      <div className="bg-white border border-dashed border-slate-300 rounded-xl p-6 text-center relative overflow-hidden group hover:bg-slate-50 transition-colors">
        <div className="absolute -right-4 -top-4 w-12 h-12 bg-slate-100 rounded-full"></div>
        <div className="absolute -left-4 -bottom-4 w-12 h-12 bg-slate-100 rounded-full"></div>
        
        <div className="text-slate-400 font-black text-2xl uppercase tracking-tighter mb-1 opacity-20 group-hover:opacity-10 transition-opacity">Dostawa</div>
        <div className="text-brand-red font-bold text-lg uppercase tracking-[0.3em] mb-4">Gratis</div>
        
        <div className="flex justify-center mb-4 text-slate-700 transform group-hover:scale-110 transition-transform duration-300">
           <Box size={48} strokeWidth={1} />
        </div>
        <p className="text-[10px] text-slate-500 font-medium leading-tight px-4">
          Dla wszystkich zamówień powyżej<br/>
          <strong className="text-slate-900 text-xs">1000 PLN brutto</strong>
        </p>
      </div>

      {/* Trust Badges - Row */}
      <div className="grid grid-cols-2 gap-3">
         <div className="bg-white border border-slate-200 p-3 rounded-lg flex flex-col items-center justify-center text-center shadow-sm hover:border-slate-300 transition-colors">
            <Smartphone size={20} className="text-slate-400 mb-2" />
            <span className="text-[9px] font-bold text-slate-700 uppercase">Wersja Mobile</span>
         </div>
         <div className="bg-white border border-slate-200 p-3 rounded-lg flex flex-col items-center justify-center text-center shadow-sm hover:border-emerald-300 transition-colors group">
             <Lock size={20} className="text-emerald-500 mb-2 group-hover:text-emerald-600" />
             <div className="text-[8px] font-bold text-slate-500 uppercase">Bezpieczeństwo</div>
             <div className="text-[9px] font-black text-emerald-600">SSL SECURE</div>
         </div>
      </div>

      {/* Reviews Widget - Social Proof */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 flex items-center justify-between bg-gradient-to-r from-orange-50 to-white">
          <div>
             <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Opinie Klientów</div>
             <div className="flex items-center gap-1">
               {[1,2,3,4,5].map(i => <Star key={i} size={12} className="fill-orange-400 text-orange-400" />)}
             </div>
          </div>
          <div className="text-right">
             <span className="text-2xl font-black text-slate-800 leading-none">4.9</span>
             <span className="text-[9px] text-slate-400 block">/ 5.0</span>
          </div>
        </div>
        <div className="bg-orange-500 text-white text-center py-3 px-4">
           <div className="flex items-center justify-center gap-2 mb-1">
             <span className="font-bold text-lg">100%</span>
             <span className="text-[10px] opacity-90 uppercase tracking-wide">Pozytywnych</span>
           </div>
           <p className="text-[9px] opacity-80 leading-tight">
             Na podstawie 766 zweryfikowanych opinii
           </p>
        </div>
      </div>

    </aside>
  );
};