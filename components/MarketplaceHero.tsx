import React from 'react';
import { ArrowRight, Zap, Star, ShieldAlert, Timer, ChevronRight } from 'lucide-react';

export const MarketplaceHero: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-full min-h-[460px]">
      
      {/* Main Feature Product (8 cols) - Replaces Dark Blue Banner */}
      <div className="md:col-span-8 bg-white border border-slate-200 rounded-xl relative overflow-hidden group flex flex-col md:flex-row h-full">
         
         {/* Background Elements */}
         <div className="absolute top-0 right-0 w-2/3 h-full bg-slate-50 -skew-x-12 translate-x-20 z-0"></div>
         
         {/* Left Content */}
         <div className="relative z-10 p-8 flex flex-col justify-center w-full md:w-1/2">
            <div className="inline-flex items-center gap-2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded mb-4 w-fit">
               <Star size={10} className="text-yellow-400 fill-yellow-400" /> 
               HIT CENOWY
            </div>
            
            <h2 className="text-3xl font-black text-slate-900 leading-tight mb-2 tracking-tight">
              Szlifierka Kątowa <br/>
              <span className="text-blue-600">Bosch GWS 9-125 S</span>
            </h2>
            <p className="text-sm text-slate-500 mb-6 leading-relaxed">
              Profesjonalna szlifierka z regulacją obrotów. Moc 900W. Zwiększona żywotność szczotek węglowych.
            </p>

            <div className="bg-white/80 backdrop-blur border border-slate-200 rounded-lg p-4 mb-6 shadow-sm">
               <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                  <Timer size={14} className="text-brand-red" />
                  <span>Oferta kończy się za: <span className="text-slate-900 font-mono font-bold">08:12:44</span></span>
               </div>
               <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2">
                  <div className="bg-brand-red h-1.5 rounded-full w-[75%]"></div>
               </div>
               <div className="flex justify-between mt-1 text-[10px] text-slate-400">
                  <span>Sprzedano: 85 szt.</span>
                  <span>Zostało: 15 szt.</span>
               </div>
            </div>

            <div className="mt-auto">
               <div className="flex items-baseline gap-3 mb-3">
                  <span className="text-4xl font-bold text-brand-red">389,00</span>
                  <span className="text-xl text-slate-600 font-medium">zł</span>
                  <span className="text-sm text-slate-400 line-through decoration-slate-300">549,00 zł</span>
               </div>
               <button className="bg-brand-red hover:bg-brand-redHover text-white px-8 py-3 rounded-lg font-bold text-sm uppercase flex items-center justify-center gap-2 w-full sm:w-auto shadow-lg shadow-brand-red/20 transition-all transform hover:-translate-y-0.5">
                  Dodaj do koszyka <ArrowRight size={16} />
               </button>
            </div>
         </div>

         {/* Right Image */}
         <div className="relative z-10 w-full md:w-1/2 flex items-center justify-center p-6">
             {/* Badge */}
             <div className="absolute top-6 right-6 bg-yellow-400 text-slate-900 font-black text-lg px-3 py-4 rounded-full shadow-lg z-20 flex flex-col items-center justify-center leading-none transform rotate-12">
                <span>-29%</span>
                <span className="text-[8px] uppercase">Taniej</span>
             </div>

             <img 
               src="https://i.postimg.cc/W1YmLDYv/1.png"
               onError={(e) => {
                   // Fallback to a clear placeholder if image fails
                   e.currentTarget.src = "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=500";
               }}
               alt="Bosch GWS" 
               className="max-w-[75%] md:max-w-[85%] object-contain drop-shadow-2xl transform transition-transform duration-700 hover:scale-105"
             />
         </div>
      </div>

      {/* Side Promos (4 cols) - 3 Rows Compact */}
      <div className="hidden md:flex md:col-span-4 flex-col gap-3 h-full">
        
        {/* Box 1: Wera */}
        <div className="flex-1 bg-white border border-slate-200 rounded-xl p-4 relative overflow-hidden group cursor-pointer hover:shadow-md hover:border-brand-red/30 transition-all flex items-center">
           <div className="relative z-10 w-2/3">
              <div className="flex items-center gap-2 mb-1">
                 <Zap className="text-yellow-500 fill-yellow-500" size={12} />
                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Wyprzedaż</span>
              </div>
              <h3 className="text-sm font-bold text-slate-800 mb-1 leading-tight group-hover:text-brand-red transition-colors">
                Narzędzia Wera
              </h3>
              <p className="text-[10px] text-slate-500 mb-0">Zestawy kluczy -25%</p>
           </div>
           <div className="w-1/3 flex justify-end">
              <img 
                src="https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_af3fd20265030c0da7865f55b4a3e768.webp" 
                className="w-16 h-16 object-contain mix-blend-multiply group-hover:scale-110 transition-transform"
                alt="Wera"
              />
           </div>
           <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight size={14} className="text-brand-red" />
           </div>
        </div>

        {/* Box 2: Loctite */}
        <div className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 relative overflow-hidden group cursor-pointer hover:shadow-md hover:border-brand-red/30 transition-all flex items-center">
           <div className="relative z-10 w-2/3">
              <div className="flex items-center gap-2 mb-1">
                 <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Nowość</span>
              </div>
              <h3 className="text-sm font-bold text-slate-800 mb-1 leading-tight group-hover:text-brand-red transition-colors">
                Kleje Hybrydowe
              </h3>
              <p className="text-[10px] text-slate-500 mb-0">Loctite HY 4070</p>
           </div>
           <div className="w-1/3 flex justify-end">
             <img 
               src="https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_474eddf8df11e86190b5308b92b8027d.webp" 
               className="w-16 h-16 object-contain mix-blend-multiply group-hover:scale-110 transition-transform"
               alt="Loctite"
             />
           </div>
           <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight size={14} className="text-brand-red" />
           </div>
        </div>

        {/* Box 3: 3M Safety (New) */}
        <div className="flex-1 bg-white border border-slate-200 rounded-xl p-4 relative overflow-hidden group cursor-pointer hover:shadow-md hover:border-brand-red/30 transition-all flex items-center">
           <div className="relative z-10 w-2/3">
              <div className="flex items-center gap-2 mb-1">
                 <ShieldAlert className="text-orange-500" size={12} />
                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">BHP</span>
              </div>
              <h3 className="text-sm font-bold text-slate-800 mb-1 leading-tight group-hover:text-brand-red transition-colors">
                Ochrona Słuchu 3M
              </h3>
              <p className="text-[10px] text-slate-500 mb-0">Nauszniki Peltor X5</p>
           </div>
           <div className="w-1/3 flex justify-end">
             <img 
               src="https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_281d4beebc39af84b616e6060a5f968a.webp" // Reusing placeholder that looks technical/equipment
               className="w-14 h-14 object-contain mix-blend-multiply group-hover:scale-110 transition-transform"
               alt="3M"
             />
           </div>
           <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight size={14} className="text-brand-red" />
           </div>
        </div>

      </div>
    </div>
  );
};