import React from 'react';
import { Header } from './components/Header';
import { LeftSidebar } from './components/LeftSidebar';
import { MarketplaceHero } from './components/MarketplaceHero';
import { SuperPromo } from './components/SuperPromo';
import { ProductCard } from './components/ProductCard';
import { Footer } from './components/Footer';
import { FEATURED_PRODUCTS } from './constants';
import { ArrowUp, ArrowRight, Tag } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-brand-red selection:text-white flex flex-col">
      <Header />

      <div className="container mx-auto px-4 py-6 flex-grow">
        
        {/* TOP SECTION: Categories Sidebar + Hero Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 relative">
          
          {/* Left: Mega Menu Sidebar (Fixed width feel) */}
          <div className="hidden lg:block lg:col-span-3 xl:col-span-3 relative z-30">
            <LeftSidebar />
          </div>

          {/* Right: Hero Banners */}
          <div className="lg:col-span-9 xl:col-span-9 z-10">
            <MarketplaceHero />
          </div>

        </div>

        {/* SECTION: Super Promo (Deal of the Day) */}
        <div className="mb-10">
           <SuperPromo />
        </div>

        {/* SECTION: Featured Products Grid */}
        <div className="mb-12">
            <div className="flex items-center justify-between mb-6 border-b border-slate-200 pb-4">
              <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight flex items-center gap-2">
                <Tag className="text-brand-red" size={20} />
                Polecane Produkty
              </h2>
              <a href="#" className="group flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-brand-red transition-colors">
                Zobacz wszystkie produkty <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {FEATURED_PRODUCTS.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
        </div>

        {/* SECTION: SEO / Info Text (Common in Marketplaces) */}
        <div className="bg-white border border-slate-200 rounded-xl p-8 mb-12">
           <h1 className="text-xl font-bold text-slate-800 mb-4">Hurtownia Techniczna - Twoje centrum zaopatrzenia B2B</h1>
           <div className="columns-1 md:columns-2 gap-8 text-sm text-slate-500 leading-relaxed">
             <p className="mb-4">
               Jesteśmy liderem w dystrybucji elementów techniki napędowej i uszczelnień. Nasza oferta obejmuje ponad 100 000 produktów dostępnych od ręki, w tym łożyska toczne, pasy klinowe, chemię przemysłową oraz narzędzia warsztatowe renomowanych producentów takich jak FAG, INA, SKF, Optibelt, Loctite i wielu innych.
             </p>
             <p>
               Jako platforma B2B oferujemy specjalne warunki handlowe dla firm, odroczone terminy płatności oraz dedykowane wsparcie techniczne. Nasz zespół inżynierów służy pomocą w doborze zamienników oraz rozwiązywaniu problemów technicznych. Zapewniamy szybką wysyłkę w 24h dla 95% asortymentu.
             </p>
           </div>
        </div>

      </div>
      
      <Footer />

      <div className="fixed bottom-6 right-6 z-40">
         <button className="bg-white hover:bg-slate-100 text-slate-600 p-3 rounded-full shadow-lg border border-slate-200 transition-all hover:-translate-y-1">
            <ArrowUp size={20} />
         </button>
      </div>

    </div>
  );
};

export default App;