import React from 'react';
import { Product } from '../types';
import { ShoppingCart, CheckCircle, Clock } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group bg-white border border-slate-200 rounded-xl p-4 hover:shadow-xl hover:border-brand-red/30 transition-all duration-300 flex flex-col h-full relative">
      
      {/* Availability Badge */}
      <div className="absolute top-3 left-3 z-10">
         {product.availability === 'In Stock' ? (
            <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
              <CheckCircle size={10} /> Dostępny
            </div>
         ) : (
            <div className="flex items-center gap-1 text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-full border border-orange-100">
              <Clock size={10} /> Mała ilość
            </div>
         )}
      </div>

      {/* Image */}
      <div className="h-48 flex items-center justify-center p-4 mb-3 relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
        />
        {/* Quick Add Overlay */}
        <div className="absolute bottom-0 left-0 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-2">
           <button className="w-full bg-slate-900 text-white text-xs font-bold py-2 rounded shadow-lg hover:bg-brand-red transition-colors flex items-center justify-center gap-2">
             <ShoppingCart size={14} /> Szybki zakup
           </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <div className="text-[10px] text-slate-400 mb-1 font-mono">SKU: {product.sku}</div>
        <h3 className="text-sm font-bold text-slate-800 leading-tight mb-2 line-clamp-2 group-hover:text-brand-red transition-colors cursor-pointer min-h-[2.5em]">
          {product.name}
        </h3>
        
        {/* Rating/Reviews placeholder */}
        <div className="flex items-center gap-1 mb-3">
           <div className="flex text-yellow-400 text-[10px]">★★★★★</div>
           <span className="text-[10px] text-slate-400">(12)</span>
        </div>

        <div className="mt-auto pt-3 border-t border-slate-100">
          <div className="flex items-end justify-between">
             <div>
                <div className="text-[10px] text-slate-400 line-through">{(product.price * 1.2).toFixed(2)} zł</div>
                <div className="text-xl font-bold text-slate-900">{product.price.toFixed(2)} <span className="text-xs font-normal text-slate-500">zł</span></div>
                <div className="text-[10px] text-slate-500">{(product.price * 0.81).toFixed(2)} zł netto</div>
             </div>
             <button className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-brand-red hover:text-white hover:border-brand-red transition-colors">
               <ShoppingCart size={16} />
             </button>
          </div>
        </div>
      </div>

    </div>
  );
};