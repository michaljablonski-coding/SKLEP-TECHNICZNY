import React from 'react';
import { Facebook, Linkedin, Youtube, Instagram, Phone, Mail, MapPin, ArrowRight, CreditCard, Truck, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-10 font-sans text-slate-600">
      
      {/* Newsletter Section - Styled like a modern CTA bar */}
      <div className="container mx-auto px-4 mb-12">
        <div className="bg-slate-900 rounded-xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
           {/* Decorative bg */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-slate-800 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50"></div>
           
           <div className="relative z-10 md:w-1/2">
              <h3 className="text-2xl font-bold text-white mb-2">Bądź na bieżąco z nowościami</h3>
              <p className="text-slate-400 text-sm">Zapisz się do newslettera i odbierz <span className="text-brand-red font-bold">-5% rabatu</span> na pierwsze zamówienie hurtowe.</p>
           </div>
           
           <div className="relative z-10 w-full md:w-1/2 max-w-md">
              <form className="flex gap-2">
                 <input 
                   type="email" 
                   placeholder="Twój adres e-mail firmowy" 
                   className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-red focus:bg-white/20 transition-all text-sm"
                 />
                 <button className="bg-brand-red hover:bg-brand-redHover text-white px-6 py-3 rounded-lg font-bold text-sm uppercase transition-colors shadow-lg shadow-brand-red/20">
                    Zapisz
                 </button>
              </form>
              <div className="mt-3 flex items-start gap-2">
                 <input type="checkbox" id="rodo" className="mt-1 accent-brand-red" />
                 <label htmlFor="rodo" className="text-[10px] text-slate-500 leading-tight">
                    Akceptuję regulamin newslettera i politykę prywatności. Administratorem danych jest Hurtownia Techniczna Sp. z o.o.
                 </label>
              </div>
           </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
         
         {/* Column 1: Company Info */}
         <div>
            <div className="flex items-center gap-2 mb-6">
                <img src="https://www.hurtownia-techniczna.pl/szablony/ht_mitte.rwd/obrazki/szablon/logo.png" alt="Logo" className="h-8 object-contain opacity-80 grayscale hover:grayscale-0 transition-all" />
            </div>
            <p className="text-sm leading-relaxed text-slate-500 mb-6">
               Specjalistyczne zaopatrzenie przemysłu i warsztatów. Ponad 20 lat doświadczenia w dystrybucji elementów techniki napędowej.
            </p>
            <div className="flex gap-4">
               <a href="#" className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-[#1877F2] hover:text-white transition-colors"><Facebook size={16} /></a>
               <a href="#" className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-[#0A66C2] hover:text-white transition-colors"><Linkedin size={16} /></a>
               <a href="#" className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-[#FF0000] hover:text-white transition-colors"><Youtube size={16} /></a>
               <a href="#" className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-[#E4405F] hover:text-white transition-colors"><Instagram size={16} /></a>
            </div>
         </div>

         {/* Column 2: Shopping / Info */}
         <div>
            <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest mb-6">Informacje</h4>
            <ul className="space-y-3 text-sm">
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> O nas</a></li>
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> Regulamin sklepu</a></li>
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> Polityka prywatności</a></li>
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> Koszty i formy dostawy</a></li>
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> Metody płatności</a></li>
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> Kariera</a></li>
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> Blog / Poradniki</a></li>
            </ul>
         </div>

         {/* Column 3: Client Zone */}
         <div>
            <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest mb-6">Strefa Klienta</h4>
            <ul className="space-y-3 text-sm">
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> Zaloguj się / Rejestracja</a></li>
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> Status zamówienia</a></li>
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> Zwroty i reklamacje</a></li>
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> Program B2B</a></li>
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> Katalogi PDF</a></li>
               <li><a href="#" className="hover:text-brand-red transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-300 rounded-full group-hover:bg-brand-red"></span> Zamówienie grupowe (CSV)</a></li>
            </ul>
         </div>

         {/* Column 4: Contact - Highlighted */}
         <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
            <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest mb-6">Kontakt</h4>
            
            <div className="mb-6">
               <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">Infolinia handlowa</div>
               <a href="tel:792565515" className="text-2xl font-black text-brand-red hover:text-slate-900 transition-colors block">792 565 515</a>
               <div className="text-[11px] text-slate-400 mt-1">Pon - Pt: 8:00 - 16:00</div>
            </div>

            <div className="space-y-4">
               <a href="mailto:kontakt@hurtownia.pl" className="flex items-center gap-3 text-sm text-slate-600 hover:text-brand-red transition-colors">
                  <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand-red">
                     <Mail size={14} />
                  </div>
                  kontakt@hurtownia.pl
               </a>
               <div className="flex items-start gap-3 text-sm text-slate-600">
                   <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand-red flex-shrink-0">
                     <MapPin size={14} />
                  </div>
                  <div>
                     ul. Przemysłowa 15<br/>
                     00-999 Warszawa
                  </div>
               </div>
            </div>
         </div>

      </div>

      {/* Partners Slider Section */}
      <div className="border-t border-slate-100 py-8 bg-slate-50/50">
         <div className="container mx-auto px-4">
             <h4 className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Autoryzowany Dystrybutor</h4>
             <div className="flex justify-between items-center overflow-x-auto gap-8 md:gap-12 pb-2 scrollbar-hide">
                {[
                  "https://www.hurtownia-techniczna.pl/images/producenci/watermark/100wpx_8221f42ef196aab996ed22effd79e94f.webp",
                  "https://www.hurtownia-techniczna.pl/images/producenci/watermark/100wpx_1aefb7c3f59b59a4d55e010b56eb695c.webp",
                  "https://www.hurtownia-techniczna.pl/images/producenci/watermark/100wpx_7f32a49847026c7e972053e4db1de360.webp",
                  "https://www.hurtownia-techniczna.pl/images/producenci/watermark/100wpx_23f29624162eacfc5dbbcc2c9b5e4336.webp",
                  "https://www.hurtownia-techniczna.pl/images/producenci/watermark/100wpx_96d94115694a8b0796148c33ecbe0684.webp",
                  "https://www.hurtownia-techniczna.pl/images/producenci/watermark/100wpx_6257d9d4f4456efa610d2011f92ce1eb.webp",
                  "https://www.hurtownia-techniczna.pl/images/producenci/watermark/100wpx_7a9e8cec5105cfffb13527b679e2bfe5.webp",
                  "https://www.hurtownia-techniczna.pl/images/producenci/watermark/100wpx_a338134c9767d7a2dbc039f6d11c1243.webp",
                  "https://www.hurtownia-techniczna.pl/images/producenci/watermark/100wpx_8605e27865fbe5f337076d80cefa4365.webp",
                  "https://www.hurtownia-techniczna.pl/images/producenci/watermark/100wpx_6e7dc379b5ba25ac2fac695de392e08b.webp",
                  "https://www.hurtownia-techniczna.pl/images/producenci/watermark/100wpx_f8ca3c3ed493ae1ec6b7ddc04f008882.webp"
                ].map((logo, index) => (
                  <img 
                    key={index} 
                    src={logo} 
                    alt="Partner logo" 
                    className="h-8 md:h-9 w-auto object-contain mix-blend-multiply flex-shrink-0 hover:scale-105 transition-transform duration-300" 
                  />
                ))}
             </div>
         </div>
      </div>

      {/* Bottom Bar: Copyright & Payment Icons */}
      <div className="bg-white border-t border-slate-200 py-6">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
           
           <div className="text-[11px] text-slate-400 text-center md:text-left">
              <p>&copy; 2025 Hurtownia-Techniczna.pl | Wszelkie prawa zastrzeżone.</p>
              <p className="mt-1">Ceny w sklepie internetowym są cenami netto/brutto w zależności od ustawień konta.</p>
           </div>

           <div className="flex items-center gap-4 opacity-60 grayscale hover:grayscale-0 transition-all">
              {/* Payment/Shipping Placeholders (using Lucide icons as stand-ins for now or styled text) */}
              <div className="flex items-center gap-1 text-[10px] font-bold border border-slate-200 px-2 py-1 rounded text-slate-600">
                 <CreditCard size={12} /> VISA / MC
              </div>
              <div className="flex items-center gap-1 text-[10px] font-bold border border-slate-200 px-2 py-1 rounded text-slate-600">
                 <Truck size={12} /> DPD / DHL
              </div>
              <div className="flex items-center gap-1 text-[10px] font-bold border border-slate-200 px-2 py-1 rounded text-slate-600">
                 <ShieldCheck size={12} /> SSL
              </div>
           </div>

        </div>
      </div>
    </footer>
  );
};