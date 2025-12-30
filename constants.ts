
import { Category, Product } from './types';

export const CATEGORIES: Category[] = [
  { 
    id: 'lozyska', 
    name: 'Łożyska i technika liniowa',
    subcategories: [
      { id: '1', name: 'Łożyska kulkowe' }, 
      { id: '1b', name: 'Łożyska stożkowe' }, 
      { id: '1c', name: 'Oprawy łożyskowe' },
      { id: '1d', name: 'Prowadnice liniowe' },
      { id: '1e', name: 'Wózki liniowe' }
    ] 
  },
  { 
    id: 'pasy', 
    name: 'Pasy i koła napędowe', 
    subcategories: [
      { id: '2', name: 'Pasy klinowe wąskoprofilowe' }, 
      { id: '2b', name: 'Pasy zębate' },
      { id: '2c', name: 'Koła pasowe' },
      { id: '2d', name: 'Tuleje TaperLock' }
    ] 
  },
  { id: 'lancuchy', name: 'Łańcuchy napędowe' },
  { id: 'chemia', name: 'Chemia techniczna i Kleje', subcategories: [
    { id: 'ch1', name: 'Kleje anaerobowe' },
    { id: 'ch2', name: 'Kleje cyjanoakrylowe' },
    { id: 'ch3', name: 'Smary i oleje' },
    { id: 'ch4', name: 'Zmywacze techniczne' }
  ]},
  { id: 'uszczelnienia', name: 'Uszczelnienia techniczne', subcategories: [
      { id: 'u1', name: 'O-ringi' },
      { id: 'u2', name: 'Simmeringi' }
  ]},
  { id: 'pneumatyka', name: 'Pneumatyka i Hydraulika' },
  { id: 'tworzywa', name: 'Tworzywa konstrukcyjne' },
  { id: 'narzedzia', name: 'Narzędzia warsztatowe' },
  { id: 'bhp', name: 'Artykuły BHP' },
  { id: 'silniki', name: 'Silniki elektryczne' },
];

export const NEWS_ITEMS = [
  {
    date: '23-12-2025',
    title: 'Przerwa Świąteczna',
    content: 'Uprzejmie informujemy, iż w dniach 24.12.2025 – 04.01.2026r., Biuro Obsługi Klienta będzie nieczynne. Zamówienia złożone w tym okresie będą realizowane od 05.01.2026r.'
  },
  {
    date: '27-05-2025',
    title: 'Pasy okrągłe poliuretanowe RR, RL',
    content: 'Powiększyliśmy naszą ofertę pasów okrągłych poliuretanowych, termozgrzewalnych. Teraz większy wybór kolorów.'
  }
];

export const FEATURED_PRODUCTS: Product[] = [
  // --- ROW 1 ---
  {
    id: 'ckd-m4000',
    name: 'CKD Filtr mgły olejowej M4000 - 15G 1/2"',
    sku: 'FRL/M400015',
    category: 'Pneumatyka',
    price: 281.49,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_281d4beebc39af84b616e6060a5f968a.webp',
    description: 'Przyłącze 1/2, Max przepływ 850 l/min, Filtracja 0,01 µm.'
  },
  {
    id: 'ckd-f4000',
    name: 'CKD Filtr powietrza F4000 - 15G 1/2"',
    sku: 'FRL/F400015',
    category: 'Pneumatyka',
    price: 135.14,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_3ae6cb5492edecbd2acd5ad0f821be81.webp',
    description: 'Przyłącze 1/2, Max przepływ 5000 l/min, Filtracja 5 µm.'
  },
  {
    id: 'ckd-wklad',
    name: 'CKD Wkład filtra M4000',
    sku: 'FRL/M400001',
    category: 'Pneumatyka',
    price: 190.55,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_742ee82461229ec517c466a307abdb9d.webp',
    description: 'Seria: M4000, Filtracja 0,01 µm.'
  },
  {
    id: 'cx80-rust',
    name: 'CX80 Odrdzewiacz ON RUST 500ml',
    sku: 'CX80217',
    category: 'Chemia techniczna',
    price: 28.89,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_9c330162016bd7f7771d9ba594067527.webp',
    description: 'Odrdzewiacz w sprayu do luzowania zardzewiałych śrub.'
  },
  {
    id: 'cx80-wielo',
    name: 'CX80 Preparat wielofunkcyjny 500ml',
    sku: 'CX80076',
    category: 'Chemia techniczna',
    price: 30.15,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_068624f3ca3f1500126d83620b596be3.webp',
    description: 'Preparat konserwująco-naprawczy, likwiduje piski, smaruje.'
  },

  // --- ROW 2 ---
  {
    id: 'cx80-lit',
    name: 'CX80 Smar litowy 500g',
    sku: 'CX80017',
    category: 'Chemia techniczna',
    price: 39.33,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_38db2e843ac2f2b7e48c9c77383ca6a5.webp',
    description: 'Smar wielozadaniowy do smarowania elementów pojazdów.'
  },
  {
    id: 'cx80-miedz-500g',
    name: 'CX80 Smar miedziany 500g',
    sku: 'CX80014',
    category: 'Chemia techniczna',
    price: 86.49,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_754aea42dd69f889d19acc2c1b46a047.webp',
    description: 'Smar miedziany do wysokich temperatur.'
  },
  {
    id: 'cx80-miedz-spray',
    name: 'CX80 Smar miedziany 500ml',
    sku: 'CX80065',
    category: 'Chemia techniczna',
    price: 44.10,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_e352386825bf9b62ab43f3aee06a4c4d.webp',
    description: 'Smar spray do trudnych warunków i wysokich temperatur.'
  },
  {
    id: 'cx80-sil-500g',
    name: 'CX80 Smar silikonowy 500g',
    sku: 'CX80020',
    category: 'Chemia techniczna',
    price: 96.21,
    availability: 'Low Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_102d8d018801a1370c6eb4b7defff7f8.webp',
    description: 'Smar bezbarwny o wysokiej lepkości, atest NSF.'
  },
  {
    id: 'cx80-sil-spray',
    name: 'CX80 Smar silikonowy 500ml',
    sku: 'CX80068',
    category: 'Chemia techniczna',
    price: 41.40,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_04fe8de2f471a4b1538417bb68074d79.webp',
    description: 'Smar silikonowy do tworzyw i gumy.'
  },

  // --- ROW 3 ---
  {
    id: 'p1',
    name: 'Loctite 620 50ml Klej do mocowania',
    sku: 'LOC-620-50',
    category: 'Chemia techniczna',
    price: 174.60,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_474eddf8df11e86190b5308b92b8027d.webp',
    description: 'Klej anaerobowy do mocowania współosiowego.'
  },
  {
    id: 'p2',
    name: 'Loctite SF 7063 400ml Odtłuszczacz',
    sku: 'LOC-7063-400',
    category: 'Chemia techniczna',
    price: 49.50,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_4b000316c94c61aee40de9a5bc1d1c68.webp',
    description: 'Preparat rozpuszczalnikowy do odtłuszczania.'
  },
  {
    id: 'p1-copy',
    name: 'Loctite 620 50ml Klej do mocowania',
    sku: 'LOC-620-50',
    category: 'Chemia techniczna',
    price: 174.60,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_474eddf8df11e86190b5308b92b8027d.webp',
    description: 'Klej anaerobowy do mocowania współosiowego.'
  },
  {
    id: 'p2-copy',
    name: 'Loctite SF 7063 400ml Odtłuszczacz',
    sku: 'LOC-7063-400',
    category: 'Chemia techniczna',
    price: 49.50,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/100wpx_4b000316c94c61aee40de9a5bc1d1c68.webp',
    description: 'Preparat rozpuszczalnikowy do odtłuszczania.'
  },
  {
    id: 'ckd-m4000-copy',
    name: 'CKD Filtr mgły olejowej M4000 - 15G 1/2"',
    sku: 'FRL/M400015',
    category: 'Pneumatyka',
    price: 281.49,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_281d4beebc39af84b616e6060a5f968a.webp',
    description: 'Przyłącze 1/2, Max przepływ 850 l/min, Filtracja 0,01 µm.'
  },

  // --- ROW 4 ---
  {
    id: 'ckd-f4000-copy',
    name: 'CKD Filtr powietrza F4000 - 15G 1/2"',
    sku: 'FRL/F400015',
    category: 'Pneumatyka',
    price: 135.14,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_3ae6cb5492edecbd2acd5ad0f821be81.webp',
    description: 'Przyłącze 1/2, Max przepływ 5000 l/min, Filtracja 5 µm.'
  },
  {
    id: 'ckd-wklad-copy',
    name: 'CKD Wkład filtra M4000',
    sku: 'FRL/M400001',
    category: 'Pneumatyka',
    price: 190.55,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_742ee82461229ec517c466a307abdb9d.webp',
    description: 'Seria: M4000, Filtracja 0,01 µm.'
  },
  {
    id: 'cx80-rust-copy',
    name: 'CX80 Odrdzewiacz ON RUST 500ml',
    sku: 'CX80217',
    category: 'Chemia techniczna',
    price: 28.89,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_9c330162016bd7f7771d9ba594067527.webp',
    description: 'Odrdzewiacz w sprayu do luzowania zardzewiałych śrub.'
  },
  {
    id: 'cx80-wielo-copy',
    name: 'CX80 Preparat wielofunkcyjny 500ml',
    sku: 'CX80076',
    category: 'Chemia techniczna',
    price: 30.15,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_068624f3ca3f1500126d83620b596be3.webp',
    description: 'Preparat konserwująco-naprawczy, likwiduje piski, smaruje.'
  },
  {
    id: 'cx80-lit-copy',
    name: 'CX80 Smar litowy 500g',
    sku: 'CX80017',
    category: 'Chemia techniczna',
    price: 39.33,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_38db2e843ac2f2b7e48c9c77383ca6a5.webp',
    description: 'Smar wielozadaniowy do smarowania elementów pojazdów.'
  },

  // --- ROW 5 ---
  {
    id: 'cx80-miedz-500g-copy',
    name: 'CX80 Smar miedziany 500g',
    sku: 'CX80014',
    category: 'Chemia techniczna',
    price: 86.49,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_754aea42dd69f889d19acc2c1b46a047.webp',
    description: 'Smar miedziany do wysokich temperatur.'
  },
  {
    id: 'cx80-miedz-spray-copy',
    name: 'CX80 Smar miedziany 500ml',
    sku: 'CX80065',
    category: 'Chemia techniczna',
    price: 44.10,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_e352386825bf9b62ab43f3aee06a4c4d.webp',
    description: 'Smar spray do trudnych warunków i wysokich temperatur.'
  },
  {
    id: 'cx80-sil-500g-copy',
    name: 'CX80 Smar silikonowy 500g',
    sku: 'CX80020',
    category: 'Chemia techniczna',
    price: 96.21,
    availability: 'Low Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_102d8d018801a1370c6eb4b7defff7f8.webp',
    description: 'Smar bezbarwny o wysokiej lepkości, atest NSF.'
  },
  {
    id: 'cx80-sil-spray-copy',
    name: 'CX80 Smar silikonowy 500ml',
    sku: 'CX80068',
    category: 'Chemia techniczna',
    price: 41.40,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_04fe8de2f471a4b1538417bb68074d79.webp',
    description: 'Smar silikonowy do tworzyw i gumy.'
  },
  {
    id: 'ckd-m4000-copy-2',
    name: 'CKD Filtr mgły olejowej M4000 - 15G 1/2"',
    sku: 'FRL/M400015',
    category: 'Pneumatyka',
    price: 281.49,
    availability: 'In Stock',
    image: 'https://www.hurtownia-techniczna.pl/images/produkty/watermark/50wpx_281d4beebc39af84b616e6060a5f968a.webp',
    description: 'Przyłącze 1/2, Max przepływ 850 l/min, Filtracja 0,01 µm.'
  }
];
