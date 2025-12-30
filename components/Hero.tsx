import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="bg-white border border-brand-border p-8 mb-8 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50 -skew-x-12 translate-x-12 z-0" />
      
      <div className="relative z-10 max-w-lg">
        <div className="inline-block bg-brand-red text-white text-[10px] font-bold px-2 py-1 uppercase mb-3 tracking-wide">
          Oferta Specjalna
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
          Niezawodne kleje <br/>
          <span className="text-brand-red">LOCTITE</span> dla przemysłu
        </h1>
        <p className="text-gray-600 mb-6 text-sm leading-relaxed max-w-sm">
          Zabezpieczanie gwintów, uszczelnianie powierzchni i mocowanie współosiowe. 
          Oryginalne produkty z certyfikatem w najlepszych cenach.
        </p>
        <button className="group flex items-center gap-2 text-sm font-bold text-gray-900 border-b-2 border-brand-red pb-0.5 hover:text-brand-red transition-colors">
          Zobacz produkty
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="relative z-10 mt-8 md:mt-0">
        <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
            {/* Using a placeholder that looks like a technical bottle/product */}
            <div className="absolute inset-0 border-2 border-gray-100 rounded-full animate-pulse-slow"></div>
            <img 
              src="https://picsum.photos/id/20/500/500" 
              alt="Loctite Product" 
              className="object-contain w-full h-full mix-blend-multiply drop-shadow-none" // Explicitly no drop shadow, flat look
            />
            {/* Floating feature tag */}
            <div className="absolute -bottom-4 -left-4 bg-white border border-gray-200 p-3 max-w-[150px]">
               <div className="text-brand-red font-bold text-lg leading-none">-15%</div>
               <div className="text-[10px] text-gray-500 uppercase font-medium">Na chemię techniczną</div>
            </div>
        </div>
      </div>
    </div>
  );
};