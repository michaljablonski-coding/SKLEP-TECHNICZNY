import React, { useState, useRef, useEffect } from 'react';
import { Search, ShoppingCart, ChevronDown, CheckCircle, ShieldCheck, User, Phone, Mail, Menu, Package, FileText, Zap, Truck, Tag, ArrowRight, Timer, AlertCircle, Box, Star, Wrench, Download, Calculator, BookOpen, PenTool, Grid } from 'lucide-react';
import { CATEGORIES } from '../constants';

export const Header: React.FC = () => {
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const categoryMenuRef = useRef<HTMLDivElement>(null);

  // Close category menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(event.target as Node)) {
        setIsCategoryMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Helper component for icon
  const CalendarIcon = ({size, className}: {size: number, className?: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
  );

  const navItems = [
    { 
      label: 'Promocje', 
      hasMenu: true,
      content: (
        <div className="flex w-full bg-white rounded-b-xl overflow-hidden shadow-2xl border-t border-slate-100 min-h-[380px]">
           
           {/* Column 1: Campaign Navigation */}
           <div className="w-1/4 bg-slate-50 p-6 border-r border-slate-100">
              <h4 className="flex items-center gap-2 text-xs font-bold text-brand-red uppercase tracking-widest mb-4">
                <Tag size={14} /> Kategorie Promocji
              </h4>
              <ul className="space-y-1">
                {[
                  { label: 'Wyprzedaż Rocznika 2024', icon: CalendarIcon, count: '124' },
                  { label: 'Outlet Magazynowy', icon: Box, count: '45' },
                  { label: 'Krótka Data Ważności', icon: Timer, count: '12' },
                  { label: 'Uszkodzone Opakowania', icon: AlertCircle, count: '8' },
                  { label: 'Zestawy Serwisowe', icon: Package, count: '32' },
                  { label: 'Ostatnie Sztuki', icon: Zap, count: '15' }
                ].map((item, idx) => (
                  <li key={idx}>
                    <a href="#" className="flex items-center gap-3 p-3 rounded-lg text-sm text-slate-600 hover:bg-white hover:text-brand-red hover:shadow-sm transition-all group border border-transparent hover:border-slate-100">
                      <item.icon size={16} className="text-slate-400 group-hover:text-brand-red transition-colors" />
                      <span className="font-medium flex-1">{item.label}</span>
                      <span className="text-[10px] bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded group-hover:bg-brand-red group-hover:text-white transition-colors">{item.count}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-slate-200">
                 <a href="#" className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-brand-red transition-colors">
                    <Grid size={14} /> Zobacz wszystkie promocje
                 </a>
              </div>
           </div>

           {/* Column 2: Hot Deals (Products) */}
           <div className="w-2/4 p-6">
              <div className="flex items-center justify-between mb-4">
                 <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                   <Zap size={16} className="text-yellow-500 fill-yellow-500" /> Hity Cenowe Tygodnia
                 </h4>
                 <div className="text-xs text-slate-400 font-mono">Oferta wygasa za: <span className="text-brand-red font-bold">12:44:10</span></div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {/* Product 1 */}
                <div className="group border border-slate-100 rounded-xl p-3 hover:border-brand-red/30 hover:shadow-lg hover:shadow-brand-red/5 transition-all cursor-pointer flex gap-3 items-center">
                   <div className="w-24 h-24 bg-slate-50 rounded-lg flex items-center justify-center flex-shrink-0 p-1 relative overflow-hidden">
                        <span className="absolute top-0 left-0 bg-brand-red text-white text-[9px] font-bold px-1.5 py-0.5 rounded-br">-15%</span>
                        <img src="https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_474eddf8df11e86190b5308b92b8027d.webp" alt="Loctite" className="object-contain mix-blend-multiply max-h-full" />
                   </div>
                   <div>
                     <div className="text-[10px] text-slate-400 mb-1">Chemia Techniczna</div>
                     <div className="text-xs font-bold text-slate-800 mb-1 line-clamp-2 group-hover:text-brand-red transition-colors">Klej Loctite 620 50ml</div>
                     <div className="text-[10px] text-slate-400 line-through">174,60 zł</div>
                     <div className="text-sm font-black text-brand-red">148,40 zł</div>
                   </div>
                </div>

                {/* Product 2 */}
                <div className="group border border-slate-100 rounded-xl p-3 hover:border-brand-red/30 hover:shadow-lg hover:shadow-brand-red/5 transition-all cursor-pointer flex gap-3 items-center">
                   <div className="w-24 h-24 bg-slate-50 rounded-lg flex items-center justify-center flex-shrink-0 p-1 relative overflow-hidden">
                        <span className="absolute top-0 left-0 bg-brand-red text-white text-[9px] font-bold px-1.5 py-0.5 rounded-br">-22%</span>
                         <img src="https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_4b000316c94c61aee40de9a5bc1d1c68.webp" alt="Loctite" className="object-contain mix-blend-multiply max-h-full" />
                   </div>
                   <div>
                      <div className="text-[10px] text-slate-400 mb-1">Odtłuszczacze</div>
                     <div className="text-xs font-bold text-slate-800 mb-1 line-clamp-2 group-hover:text-brand-red transition-colors">Zmywacz Loctite SF 7063</div>
                     <div className="text-[10px] text-slate-400 line-through">49,50 zł</div>
                     <div className="text-sm font-black text-brand-red">38,60 zł</div>
                   </div>
                </div>
                 {/* Product 3 */}
                <div className="group border border-slate-100 rounded-xl p-3 hover:border-brand-red/30 hover:shadow-lg hover:shadow-brand-red/5 transition-all cursor-pointer flex gap-3 items-center">
                   <div className="w-24 h-24 bg-slate-50 rounded-lg flex items-center justify-center flex-shrink-0 p-1 relative overflow-hidden">
                        <span className="absolute top-0 left-0 bg-brand-red text-white text-[9px] font-bold px-1.5 py-0.5 rounded-br">-12%</span>
                         <img src="https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_281d4beebc39af84b616e6060a5f968a.webp" alt="CKD Filter" className="object-contain mix-blend-multiply max-h-full" />
                   </div>
                   <div>
                      <div className="text-[10px] text-slate-400 mb-1">Pneumatyka</div>
                     <div className="text-xs font-bold text-slate-800 mb-1 line-clamp-2 group-hover:text-brand-red transition-colors">Filtr mgły olejowej CKD M4000</div>
                     <div className="text-[10px] text-slate-400 line-through">281,49 zł</div>
                     <div className="text-sm font-black text-brand-red">247,71 zł</div>
                   </div>
                </div>
                 {/* Product 4 */}
                <div className="group border border-slate-100 rounded-xl p-3 hover:border-brand-red/30 hover:shadow-lg hover:shadow-brand-red/5 transition-all cursor-pointer flex gap-3 items-center">
                   <div className="w-24 h-24 bg-slate-50 rounded-lg flex items-center justify-center flex-shrink-0 p-1 relative overflow-hidden">
                        <span className="absolute top-0 left-0 bg-brand-red text-white text-[9px] font-bold px-1.5 py-0.5 rounded-br">-15%</span>
                         <img src="https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_38db2e843ac2f2b7e48c9c77383ca6a5.webp" alt="CX80 Smar" className="object-contain mix-blend-multiply max-h-full" />
                   </div>
                   <div>
                      <div className="text-[10px] text-slate-400 mb-1">Chemia Tech.</div>
                     <div className="text-xs font-bold text-slate-800 mb-1 line-clamp-2 group-hover:text-brand-red transition-colors">CX80 Smar Litowy 500g</div>
                     <div className="text-[10px] text-slate-400 line-through">39,33 zł</div>
                     <div className="text-sm font-black text-brand-red">33,43 zł</div>
                   </div>
                </div>
              </div>
           </div>

           {/* Column 3: Banner / Visual */}
           <div className="w-1/4 relative bg-slate-900 overflow-hidden group cursor-pointer">
              {/* Background Image Effect */}
              <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white z-10">
                 <div className="absolute top-6 right-6">
                    <div className="bg-brand-red h-16 w-16 rounded-full flex flex-col items-center justify-center shadow-lg shadow-brand-red/40 animate-pulse border-2 border-white/20">
                      <span className="font-bold text-lg leading-none">-40%</span>
                      <span className="text-[8px] uppercase">Rabat</span>
                    </div>
                 </div>
                 
                 <div className="mb-2 text-brand-red font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                    <span className="w-8 h-[2px] bg-brand-red"></span> Marka Tygodnia
                 </div>
                 <h3 className="text-3xl font-black leading-tight mb-3">OPTIBELT<br/>POWER</h3>
                 <p className="text-xs text-slate-300 mb-6 leading-relaxed border-l-2 border-slate-600 pl-3">
                   Najwyższej klasy pasy napędowe RED POWER 3 teraz w specjalnych cenach dla firm.
                 </p>
                 <button className="bg-white text-slate-900 text-xs font-bold uppercase py-3 px-6 rounded flex items-center justify-center gap-2 group-hover:bg-brand-red group-hover:text-white transition-all w-full">
                    Zobacz ofertę <ArrowRight size={14} />
                 </button>
              </div>
           </div>
        </div>
      )
    },
    { 
      label: 'Nowości', 
      hasMenu: true,
      content: (
        <div className="flex w-full bg-white rounded-b-xl overflow-hidden shadow-2xl border-t border-slate-100 min-h-[420px]">
           {/* Column 1: Categories */}
           <div className="w-1/4 p-6 border-r border-slate-100 bg-white">
             <h4 className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest mb-6">
                <Star size={14} /> Premiery Miesiąca
              </h4>
             <ul className="space-y-4">
               {['Nowa seria klejów hybrydowych', 'Łożyska ceramiczne FAG', 'Pasy zębate heavy-duty', 'Systemy smarowania automatycznego'].map((item, idx) => (
                 <li key={idx} className="group">
                   <a href="#" className="block pl-3 border-l-2 border-transparent hover:border-emerald-500 transition-all">
                     <span className="text-sm font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">{item}</span>
                     <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-medium border border-emerald-100">Dostępne</span>
                        <span className="text-[10px] text-slate-400">od 01.06.2025</span>
                     </div>
                   </a>
                 </li>
               ))}
             </ul>
             
             <div className="mt-8 bg-slate-50 p-4 rounded-lg border border-slate-100">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Rozszerzenie Oferty</h4>
                <p className="text-xs text-slate-500 mb-3">Wprowadziliśmy nowe kategorie produktów BHP.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-white border border-slate-200 text-slate-600 text-[10px] font-bold rounded uppercase">Tools</span>
                  <span className="px-2 py-1 bg-white border border-slate-200 text-slate-600 text-[10px] font-bold rounded uppercase">Safety</span>
                  <span className="px-2 py-1 bg-white border border-slate-200 text-slate-600 text-[10px] font-bold rounded uppercase">Eco</span>
               </div>
             </div>
           </div>

           {/* Column 2: New Products Grid */}
           <div className="w-2/4 p-6 bg-slate-50/50">
             <div className="flex justify-between items-center mb-6">
                <h4 className="text-sm font-bold text-slate-800">Nowości produktowe</h4>
                <a href="#" className="text-xs text-brand-red font-medium hover:underline">Zobacz wszystkie (124)</a>
             </div>
             <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'Smarownica Automatyczna', brand: 'SKF', price: '210.00', img: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_e352386825bf9b62ab43f3aee06a4c4d.webp' },
                  { name: 'Odtłuszczacz Przemysłowy', brand: 'Loctite', price: '62.50', img: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_4b000316c94c61aee40de9a5bc1d1c68.webp' },
                  { name: 'Zestaw Uszczelek O-Ring', brand: 'Dichtomatik', price: '85.00', img: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_102d8d018801a1370c6eb4b7defff7f8.webp' },
                  { name: 'Klej błyskawiczny 401', brand: 'Loctite', price: '81.92', img: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_af3fd20265030c0da7865f55b4a3e768.webp' }
                ].map((prod, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200 hover:border-brand-red/30 transition-all cursor-pointer group flex gap-3">
                     <div className="w-16 h-16 bg-slate-50 rounded border border-slate-100 flex items-center justify-center flex-shrink-0">
                        <img src={prod.img} alt={prod.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                     </div>
                     <div className="flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[8px] font-bold text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded border border-emerald-100">NEW</span>
                            <span className="text-[9px] font-bold text-slate-400 uppercase">{prod.brand}</span>
                        </div>
                        <h5 className="text-xs font-bold text-slate-800 mb-1 group-hover:text-brand-red transition-colors line-clamp-1">{prod.name}</h5>
                        <div className="font-bold text-sm text-slate-900">{prod.price} zł</div>
                     </div>
                  </div>
                ))}
             </div>
           </div>

           {/* Column 3: Featured Brand */}
           <div className="w-1/4 relative group cursor-pointer overflow-hidden">
               {/* Real Background Image for Brand */}
               <div className="absolute inset-0 bg-slate-900">
                  <div className="absolute inset-0 opacity-50 mix-blend-overlay" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1565457499709-6617c0934676?auto=format&fit=crop&q=80&w=600)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
               </div>

              <div className="relative z-10 p-8 flex flex-col h-full justify-end text-white">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-sky-400"></div>
                 
                 <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 mb-auto mt-4 self-start">
                    {/* Placeholder for Logo - styled text instead */}
                    <div className="text-white font-black text-2xl italic tracking-tighter">SKF</div>
                 </div>

                 <div className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-2">Nowy Producent</div>
                 <h3 className="text-2xl font-bold mb-3">Systemy Liniowe</h3>
                 <p className="text-xs text-slate-300 mb-6 leading-relaxed">
                   Kompletna oferta prowadnic i wózków liniowych marki SKF już dostępna w naszym magazynie centralnym.
                 </p>
                 <button className="bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold uppercase py-3 px-6 rounded transition-all w-full border border-sky-500 shadow-lg shadow-sky-900/20">
                   Sprawdź katalog
                 </button>
              </div>
           </div>
        </div>
      )
    },
    { 
      label: 'Katalogi', 
      hasMenu: true,
      content: (
        <div className="flex w-full bg-white rounded-b-xl overflow-hidden shadow-2xl border-t border-slate-100 min-h-[400px]">
           {/* Column 1: General Catalogs with Covers */}
           <div className="w-1/4 p-6 border-r border-slate-100">
              <h4 className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-widest mb-6">
                <BookOpen size={14} /> Katalogi Główne
              </h4>
              <div className="space-y-4">
                 {[
                   { title: 'Technika Napędowa 2025', size: '24 MB', color: 'bg-red-600' },
                   { title: 'Chemia Przemysłowa', size: '12 MB', color: 'bg-blue-600' },
                   { title: 'Narzędzia Warsztatowe', size: '45 MB', color: 'bg-slate-700' }
                 ].map((cat, idx) => (
                   <div key={idx} className="flex gap-3 group cursor-pointer p-2 rounded-lg hover:bg-slate-50 transition-colors">
                      {/* Fake PDF Cover */}
                      <div className={`w-12 h-16 ${cat.color} rounded shadow-md flex items-center justify-center text-white/50 relative overflow-hidden flex-shrink-0 group-hover:scale-105 transition-transform`}>
                         <div className="absolute top-0 right-0 p-1"><div className="w-2 h-2 bg-white/30 rounded-full"></div></div>
                         <FileText size={20} />
                         <div className="absolute bottom-0 w-full h-1/3 bg-black/20"></div>
                      </div>
                      <div className="flex flex-col justify-center">
                         <div className="text-sm font-bold text-slate-700 group-hover:text-brand-red leading-tight mb-1">{cat.title}</div>
                         <div className="flex items-center gap-2 text-[10px] text-slate-400">
                            <span>PDF</span>
                            <span>•</span>
                            <span>{cat.size}</span>
                         </div>
                         <span className="text-[10px] font-bold text-brand-red mt-1 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">Pobierz <Download size={8}/></span>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           {/* Column 2: Brand Catalogs Cards */}
           <div className="w-2/4 p-6 bg-slate-50">
              <h4 className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-widest mb-6">
                <FileText size={14} /> Katalogi Producentów
              </h4>
              <div className="grid grid-cols-3 gap-4">
                 {[
                   { name: 'Optibelt', type: 'Pasy napędowe', img: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_474eddf8df11e86190b5308b92b8027d.webp' },
                   { name: 'FAG', type: 'Łożyska', img: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_3ae6cb5492edecbd2acd5ad0f821be81.webp' },
                   { name: 'Loctite', type: 'Chemia', img: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_474eddf8df11e86190b5308b92b8027d.webp' },
                   { name: 'CX80', type: 'Smary', img: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_38db2e843ac2f2b7e48c9c77383ca6a5.webp' },
                   { name: 'KTR', type: 'Sprzęgła', img: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_742ee82461229ec517c466a307abdb9d.webp' }, 
                   { name: 'Wera', type: 'Narzędzia', img: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_af3fd20265030c0da7865f55b4a3e768.webp' }
                 ].map((brand, idx) => (
                   <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-lg hover:border-brand-red/30 transition-all cursor-pointer text-center group relative overflow-hidden">
                      <div className="h-16 flex items-center justify-center mb-2">
                        <img src={brand.img} alt={brand.name} className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="font-bold text-slate-800 text-sm group-hover:text-brand-red">{brand.name}</div>
                      <div className="text-[10px] text-slate-400">{brand.type}</div>
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <Download size={12} className="text-brand-red" />
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           {/* Column 3: Engineering Tools */}
           <div className="w-1/4 p-6 bg-white border-l border-slate-100">
              <h4 className="flex items-center gap-2 text-xs font-bold text-brand-red uppercase tracking-widest mb-6">
                <Wrench size={14} /> Narzędzia Inżynierskie
              </h4>
              <div className="space-y-3">
                 <a href="#" className="flex items-center gap-3 group p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all">
                    <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-brand-red group-hover:text-white transition-colors shadow-sm">
                      <Calculator size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-800 group-hover:text-brand-red">Kalkulator Przełożeń</div>
                      <div className="text-[10px] text-slate-500">Oblicz długość pasa.</div>
                    </div>
                 </a>
                 <a href="#" className="flex items-center gap-3 group p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all">
                    <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-brand-red group-hover:text-white transition-colors shadow-sm">
                      <PenTool size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-800 group-hover:text-brand-red">Konfigurator Łożysk</div>
                      <div className="text-[10px] text-slate-500">Dobór zamienników FAG.</div>
                    </div>
                 </a>
                 <div className="mt-6 bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-100 relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 text-blue-800 font-bold text-xs mb-2">
                        <ShieldCheck size={14} /> Pomoc Techniczna
                        </div>
                        <p className="text-[10px] text-blue-600/80 mb-3 leading-relaxed">Potrzebujesz pomocy w doborze części? Nasi inżynierowie są dostępni online.</p>
                        <button className="w-full bg-white text-blue-600 border border-blue-200 hover:border-blue-400 hover:bg-blue-50 text-[10px] font-bold py-2 rounded shadow-sm transition-colors">
                        Rozpocznij czat
                        </button>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )
    },
    { label: 'Dostawa', hasMenu: false },
    { label: 'Kontakt', hasMenu: false },
  ];

  return (
    <header className="w-full font-sans bg-white relative z-50">
      {/* Top Bar */}
      <div className="bg-slate-50 text-slate-500 text-[11px] py-2 border-b border-slate-100">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
               <User size={12} className="text-brand-red" />
               <span>Strefa B2B: <a href="#" className="text-slate-900 font-bold hover:text-brand-red transition-colors underline decoration-slate-300 hover:decoration-brand-red underline-offset-2">Zaloguj się</a></span>
            </div>
            <div className="hidden sm:block text-slate-300">|</div>
            <a href="#" className="hidden sm:block hover:text-brand-red transition-colors">Załóż konto firmowe</a>
          </div>
          <div className="flex gap-6">
            <span className="flex items-center gap-1.5 hover:text-slate-900 transition-colors cursor-pointer group">
              <Phone size={12} className="text-brand-red group-hover:scale-110 transition-transform" /> 
              <span>Infolinia: <span className="text-slate-900 font-bold tracking-wide">792 565 515</span></span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 hover:text-slate-900 transition-colors cursor-pointer group">
              <Mail size={12} className="text-brand-red group-hover:scale-110 transition-transform" />
              <span>kontakt@hurtownia-techniczna.pl</span>
            </span>
          </div>
        </div>
      </div>

      {/* Middle Section - INCREASED Z-INDEX for Category Dropdown overlap */}
      <div className="bg-white py-5 relative z-50"> 
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12">
          
          {/* Logo Area */}
          <div className="flex-shrink-0">
             <img 
               src="https://www.hurtownia-techniczna.pl/szablony/ht_mitte.rwd/obrazki/szablon/logo.png" 
               alt="Hurtownia Techniczna" 
               className="h-10 md:h-11 w-auto object-contain"
             />
          </div>

          {/* Search Bar & Category Menu Trigger */}
          <div className="flex-grow w-full max-w-3xl relative" ref={categoryMenuRef}>
            <div className="flex h-11 rounded-full shadow-sm border border-slate-200 bg-white focus-within:ring-2 focus-within:ring-brand-red/10 focus-within:border-brand-red/50 transition-all hover:border-slate-300 hover:shadow-md relative z-20">
              
              {/* CATEGORY TRIGGER BUTTON */}
              <button 
                onClick={() => setIsCategoryMenuOpen(!isCategoryMenuOpen)}
                className={`hidden md:flex items-center px-6 border-r border-slate-100 cursor-pointer transition-colors text-slate-700 text-xs font-bold uppercase tracking-wide whitespace-nowrap gap-2 rounded-l-full hover:bg-slate-50 ${isCategoryMenuOpen ? 'text-brand-red bg-slate-50' : ''}`}
              >
                 <Menu size={16} />
                 <span>Kategorie</span>
                 <ChevronDown size={14} className={`ml-1 text-slate-400 transition-transform duration-300 ${isCategoryMenuOpen ? 'rotate-180 text-brand-red' : ''}`} />
              </button>

              <input 
                type="text" 
                placeholder="Czego szukasz? Np. Loctite 243, łożysko 6204..." 
                className="flex-grow px-4 bg-transparent outline-none text-sm text-slate-800 placeholder-slate-400"
              />
              <button className="bg-brand-red hover:bg-brand-redHover text-white px-8 font-bold text-sm uppercase tracking-wider transition-colors flex items-center gap-2 rounded-r-full group">
                <Search size={18} strokeWidth={2.5} className="group-hover:scale-110 transition-transform" />
                <span className="hidden sm:inline">Szukaj</span>
              </button>
            </div>
            
            {/* BIG MENU (CATEGORY) DROPDOWN - High Z-Index to go over nav */}
            {isCategoryMenuOpen && (
              <div className="absolute top-full left-0 mt-3 w-full bg-white border border-slate-200 shadow-2xl rounded-2xl z-[60] p-6 animate-in slide-in-from-top-2 fade-in duration-200">
                <div className="flex">
                  <div className="w-1/3 border-r border-slate-100 pr-6">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Główne Działy</h4>
                    <ul className="space-y-1">
                      {CATEGORIES.slice(0,6).map((cat) => (
                        <li key={cat.id}>
                          <a href="#" className="flex items-center justify-between p-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-red transition-all group">
                             <span>{cat.name}</span>
                             <ChevronDown size={12} className="-rotate-90 opacity-0 group-hover:opacity-100 text-slate-300 transition-all" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="w-2/3 pl-8">
                     <div className="grid grid-cols-2 gap-6">
                       <div>
                         <h4 className="text-sm font-bold text-slate-900 mb-2">Polecane podkategorie</h4>
                         <ul className="space-y-1.5 text-xs text-slate-500">
                           <li className="hover:text-brand-red cursor-pointer flex items-center gap-2"><div className="w-1 h-1 bg-slate-300 rounded-full"></div> Pasy klinowe wąskoprofilowe</li>
                           <li className="hover:text-brand-red cursor-pointer flex items-center gap-2"><div className="w-1 h-1 bg-slate-300 rounded-full"></div> Kleje anaerobowe</li>
                           <li className="hover:text-brand-red cursor-pointer flex items-center gap-2"><div className="w-1 h-1 bg-slate-300 rounded-full"></div> Łożyska kulkowe zwykłe</li>
                           <li className="hover:text-brand-red cursor-pointer flex items-center gap-2"><div className="w-1 h-1 bg-slate-300 rounded-full"></div> Uszczelnienia techniczne</li>
                         </ul>
                       </div>
                       <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 relative overflow-hidden group">
                         <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Package size={64} />
                         </div>
                         <div className="flex items-center gap-3 mb-2 relative z-10">
                           <div className="bg-white p-1.5 rounded shadow-sm"><Package className="text-brand-red" size={16} /></div>
                           <span className="font-bold text-sm text-slate-800">Szybkie zamówienie?</span>
                         </div>
                         <p className="text-xs text-slate-500 mb-3 leading-relaxed relative z-10">Masz listę kodów produktów? Skorzystaj z formularza hurtowego i wgraj plik CSV.</p>
                         <button className="text-xs font-bold text-white bg-slate-900 hover:bg-brand-red px-3 py-2 rounded w-full transition-colors relative z-10 shadow-lg shadow-slate-900/10">Przejdź do formularza</button>
                       </div>
                     </div>
                  </div>
                </div>
              </div>
            )}

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 mt-3 px-2">
               <span className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-default"><CheckCircle size={12} className="text-emerald-500"/> Dostępność 24h</span>
               <span className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-default"><ShieldCheck size={12} className="text-emerald-500"/> Gwarancja Oryginalności</span>
               <span className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-default"><Truck size={12} className="text-emerald-500"/> Darmowa dostawa od 1000 zł</span>
            </div>
          </div>

          {/* Cart Widget */}
          <div className="flex-shrink-0 relative group cursor-pointer pl-6 border-l border-slate-100">
               <div className="flex items-center gap-3">
                 <div className="relative">
                   <div className="w-11 h-11 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 group-hover:border-brand-red group-hover:text-brand-red transition-all duration-300 shadow-sm">
                      <ShoppingCart size={20} />
                   </div>
                   <span className="absolute -top-1 -right-1 h-5 w-5 bg-brand-red text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white shadow-sm">0</span>
                 </div>
                 <div className="hidden xl:block">
                    <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Twój koszyk</div>
                    <div className="text-sm font-bold text-slate-900 leading-none">0,00 zł</div>
                 </div>
               </div>
          </div>

        </div>
      </div>

      {/* Navigation Bar - Sticky with Correct Z-Index */}
      <nav className="border-t border-b border-slate-100 bg-white sticky top-0 z-40 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)]">
        {/* IMPORTANT: Added relative positioning here to allow full-width dropdowns */}
        <div className="container mx-auto px-4 relative">
          <ul className="flex flex-wrap items-center">
            {navItems.map((item) => (
              /* Added 'static' class to LI to prevent it from trapping absolute children */
              <li key={item.label} className="group static">
                <a href="#" className="flex items-center gap-1.5 py-4 px-4 lg:px-6 text-[11px] md:text-xs font-bold uppercase tracking-widest text-slate-700 hover:text-brand-red transition-colors relative">
                  {item.label}
                  {item.hasMenu && (
                    <ChevronDown size={12} className="text-slate-300 group-hover:text-brand-red group-hover:rotate-180 transition-all duration-300" />
                  )}
                  {/* Underline Effect */}
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-red transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                </a>
                
                {/* MEGA MENU - NAV ITEM - FIXED POSITIONING & STYLE */}
                {item.hasMenu && item.content && (
                  /* Changed absolute positioning to be full width relative to the nav container */
                  <div className="absolute top-full left-0 w-full opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 transform translate-y-2 group-hover:translate-y-0">
                    <div className="pt-0"> 
                      {/* Note: The content itself has the background and shadow */}
                      {item.content}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};
