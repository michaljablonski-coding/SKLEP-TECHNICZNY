import React from 'react';
import { Timer, ShoppingCart, FileText, Check, Shield, Zap, ArrowRight, Star } from 'lucide-react';

export const SuperPromo: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm mb-8 overflow-hidden group hover:shadow-md transition-shadow duration-300">
      <div className="flex flex-col md:flex-row min-h-[380px]">
        
        {/* Left: Image Section (Clean Gray Background) */}
        <div className="w-full md:w-5/12 bg-slate-50 flex flex-col items-center justify-center p-8 relative border-b md:border-b-0 md:border-r border-slate-100">
           
           {/* Minimalist Badge */}
           <div className="absolute top-6 left-6 z-10">
              <span className="bg-white border border-slate-200 text-brand-red text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                -27% Oferta Tygodnia
              </span>
           </div>

           <div className="relative z-0 group-hover:scale-105 transition-transform duration-500 ease-out">
              <div className="absolute inset-0 bg-white rounded-full blur-2xl opacity-60"></div>
              <img 
                src="https://i.postimg.cc/t4vdQ1v9/2.png" 
                alt="Smar Loctite" 
                className="w-56 h-56 object-contain relative z-10"
              />
           </div>
        </div>

        {/* Right: Content Section (White Clean) */}
        <div className="w-full md:w-7/12 p-6 md:p-10 flex flex-col justify-center">
            
            {/* Header: Timer & Rating */}
            <div className="flex items-center justify-between mb-6">
               <div className="flex items-center gap-2 text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                  <Timer size={14} className="text-brand-red" />
                  <span className="text-xs font-medium">Koniec za: <span className="text-slate-900 font-mono font-bold">12:45:03</span></span>
               </div>
               <div className="hidden sm:flex items-center gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} size={12} className="fill-slate-300 text-slate-300" />)}
                  <span className="text-[10px] text-slate-400 font-medium ml-1">(42 opinie)</span>
               </div>
            </div>

            {/* Product Title & Desc */}
            <div className="mb-8">
               <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">
                 Smar MoS2 <span className="text-slate-400 font-light">Loctite 8103</span>
               </h2>
               <p className="text-sm text-slate-500 leading-relaxed max-w-lg mb-6">
                 Profesjonalny smar mineralny z dwusiarczkiem molibdenu. Przeznaczony do pracy w trudnych warunkach, przy dużych obciążeniach i wibracjach.
               </p>

               {/* Clean Specs Row */}
               <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                     <Shield size={14} className="text-emerald-500" /> Wodoodporny
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                     <Zap size={14} className="text-slate-400" /> Temp: +125°C
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                     <Check size={14} className="text-blue-500" /> Atest PZH
                  </div>
               </div>
            </div>

            {/* Footer: Price & Actions */}
            <div className="mt-auto flex flex-col sm:flex-row items-center justify-between gap-6">
               
               <div>
                  <div className="text-xs text-slate-400 line-through mb-1">Cena kat: 58,00 zł</div>
                  <div className="flex items-baseline gap-2">
                     <span className="text-4xl font-bold text-brand-red tracking-tight">42,50</span>
                     <span className="text-lg text-slate-600 font-medium">zł</span>
                     <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded uppercase">netto</span>
                  </div>
               </div>

               <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button className="flex-1 sm:flex-none h-11 px-6 bg-slate-900 hover:bg-brand-red text-white text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm">
                     <ShoppingCart size={16} />
                     Do koszyka
                  </button>
                  <button className="h-11 w-11 flex items-center justify-center border border-slate-200 text-slate-500 hover:text-brand-red hover:border-brand-red rounded-lg transition-colors" title="Karta techniczna">
                     <FileText size={18} />
                  </button>
               </div>
            </div>

        </div>
      </div>
    </div>
  );
};