export type ViewKey = 'beranda' | 'menu' | 'galeri' | 'tentang' | 'reservasi';

export type MenuCategory = 'Semua' | 'Bakmi & Mie' | 'Nasi & Lauk' | 'Kuah & Ekstra' | 'Minuman';

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  desc: string;
  price: string;
  img: string;
  menuId: string;
}

export interface NoodleOption {
  label: string;
  extra: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Semua'>;
  price: number;
  isNoodle: boolean;
  isRecommended?: boolean;
  desc: string;
  img: string;
}

export interface PromoOffer {
  id: string;
  label: string;
  title: string;
  desc: string;
  validUntil: string;
  price: number;
  note: string;
  img: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Hidangan' | 'Minuman';
  img: string;
  menuId: string;
}

export interface BranchInfo {
  id: string;
  name: string;
  cityLabel: string;
  address: string;
  hours: string;
  phone: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  img: string;
  note?: string;
}

export interface ReservationRecord {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  branch: string;
  notes?: string;
  createdAt: string;
}

export const IMAGES = {
  bakmiIstimewa: '/src/assets/images/bakmi_istimewa_1798121082868.jpg',
  nasiLiwet: '/src/assets/images/nasi_liwet_1798121083500.jpg',
  ayamBakarMadu: '/src/assets/images/ayam_bakar_madu_1798121085970.jpg',
  sopBuntut: '/src/assets/images/sop_buntut_1798121086187.jpg',
  pangsitKuah: '/src/assets/images/pangsit_kuah_1798121085334.jpg',
  esTehSerai: '/src/assets/images/es_teh_serai_1798121089606.jpg',
} as const;

export const NOODLE_OPTIONS: NoodleOption[] = [
  { label: 'Bakmie Halus', extra: 0 },
  { label: 'Bakmie Karet', extra: 2000 },
  { label: 'Bihun', extra: 0 },
  { label: 'Kwetiau', extra: 0 },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    badge: 'Promo Spesial Hari Ini',
    title: 'Kehangatan Bakmi Istimewa Dapur Hijau',
    desc: 'Nikmati perpaduan bakmi kenyal buatan sendiri, irisan bebek panggang, ayam kampung lembut, dan kuah kaldu rempah Nusantara.',
    price: 'Rp 35rb-an',
    img: IMAGES.bakmiIstimewa,
    menuId: 'bakmi-istimewa',
  },
  {
    id: 'slide-2',
    badge: 'Menu Nusantara',
    title: 'Nasi Liwet Sunda Komplit & Autentik',
    desc: 'Nasi gurih dimasak dengan santan dan rempah, disajikan bersama ayam goreng lengkuas, tahu tempe, ikan asin jambal, dan sambal terasi.',
    price: 'Rp 55rb-an',
    img: IMAGES.nasiLiwet,
    menuId: 'nasi-liwet',
  },
  {
    id: 'slide-3',
    badge: 'Favorit Keluarga',
    title: 'Ayam Bakar Madu Kampung Spesial',
    desc: 'Ayam kampung pilihan dibakar dengan olesan madu hutan dan bumbu kecap manis khas, lengkap dengan lalapan segar.',
    price: 'Rp 48rb-an',
    img: IMAGES.ayamBakarMadu,
    menuId: 'ayam-bakar-madu',
  },
  {
    id: 'slide-4',
    badge: 'Kuah Hangat',
    title: 'Sop Buntut Sapi Rempah Pilihan',
    desc: 'Buntut sapi empuk dalam kuah kaldu bening kaya rempah pala dan cengkeh, disajikan dengan emping dan jeruk nipis.',
    price: 'Rp 75rb-an',
    img: IMAGES.sopBuntut,
    menuId: 'sop-buntut',
  },
  {
    id: 'slide-5',
    badge: 'Pilihan Hemat',
    title: 'Pangsit Kuah Hangat Buatan Sendiri',
    desc: 'Enam buah pangsit lembut isi ayam udang dalam kuah kaldu bening gurih dengan minyak wijen dan bawang goreng renyah.',
    price: 'Rp 28rb-an',
    img: IMAGES.pangsitKuah,
    menuId: 'pangsit-kuah',
  },
];

export const PROMO_OFFERS: PromoOffer[] = [
  {
    id: 'paket-keluarga',
    label: 'Promo Restoran',
    title: 'Paket Hemat Keluarga',
    desc: '4 Porsi Bakmi Pilihan + Pangsit Kuah + 4 Es Teh Melati',
    validUntil: 'Berlaku hingga 31 Desember 2026',
    price: 145000,
    note: '4 Porsi Bakmi + Pangsit + Es Teh',
    img: IMAGES.bakmiIstimewa,
  },
  {
    id: 'paket-berdua',
    label: 'Menu Pasangan',
    title: 'Paket Berdua Nusantara',
    desc: 'Nasi Liwet Sunda + Ayam Bakar Madu + 2 Es Teh Serai Pandan',
    validUntil: 'Berlaku setiap hari makan siang & malam',
    price: 118000,
    note: 'Nasi Liwet + Ayam Bakar + 2 Es Teh Serai',
    img: IMAGES.nasiLiwet,
  },
  {
    id: 'paket-hangat',
    label: 'Bundel Sore',
    title: 'Bundel Kuah Hangat',
    desc: 'Sop Buntut Sapi Rempah + Pangsit Kuah + Es Jeruk Peras Murni',
    validUntil: 'Tersedia makan di tempat & pesan antar',
    price: 109000,
    note: 'Sop Buntut + Pangsit Kuah + Es Jeruk',
    img: IMAGES.sopBuntut,
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'Semua',
  'Bakmi & Mie',
  'Nasi & Lauk',
  'Kuah & Ekstra',
  'Minuman',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'bakmi-istimewa',
    name: 'Bakmi Istimewa',
    category: 'Bakmi & Mie',
    price: 48000,
    isNoodle: true,
    isRecommended: true,
    desc: 'Bakmi dengan topping bebek panggang, ayam kampung, dan ayam cincang.',
    img: IMAGES.bakmiIstimewa,
  },
  {
    id: 'bakmi-spesial',
    name: 'Bakmi Spesial',
    category: 'Bakmi & Mie',
    price: 45000,
    isNoodle: true,
    isRecommended: true,
    desc: 'Perpaduan bebek panggang madu dan ayam kampung rebus yang lembut.',
    img: IMAGES.bakmiIstimewa,
  },
  {
    id: 'bakmi-ayam-campur',
    name: 'Bakmi Ayam Campur',
    category: 'Bakmi & Mie',
    price: 35000,
    isNoodle: true,
    isRecommended: true,
    desc: 'Bakmi klasik dengan ayam kampung suwir dan ayam cincang gurih.',
    img: IMAGES.pangsitKuah,
  },
  {
    id: 'nasi-liwet',
    name: 'Nasi Liwet Sunda Komplit',
    category: 'Nasi & Lauk',
    price: 55000,
    isNoodle: false,
    desc: 'Nasi liwet daun pisang dengan ayam goreng, tahu, tempe, dan sambal.',
    img: IMAGES.nasiLiwet,
  },
  {
    id: 'ayam-bakar-madu',
    name: 'Ayam Bakar Madu Kampung',
    category: 'Nasi & Lauk',
    price: 48000,
    isNoodle: false,
    desc: 'Ayam kampung bakar oles madu dengan lalapan segar dan sambal kecap.',
    img: IMAGES.ayamBakarMadu,
  },
  {
    id: 'sop-buntut',
    name: 'Sop Buntut Sapi Rempah',
    category: 'Nasi & Lauk',
    price: 75000,
    isNoodle: false,
    desc: 'Sop buntut empuk kuah rempah Nusantara lengkap dengan emping.',
    img: IMAGES.sopBuntut,
  },
  {
    id: 'pangsit-kuah',
    name: 'Pangsit Kuah',
    category: 'Kuah & Ekstra',
    price: 28000,
    isNoodle: false,
    isRecommended: true,
    desc: '6 buah pangsit rebus isi ayam udang dalam kuah kaldu bening.',
    img: IMAGES.pangsitKuah,
  },
  {
    id: 'es-teh-serai',
    name: 'Es Teh Serai Pandan',
    category: 'Minuman',
    price: 15000,
    isNoodle: false,
    desc: 'Teh melati segar dengan aroma serai dan daun pandan alami.',
    img: IMAGES.esTehSerai,
  },
  {
    id: 'es-jeruk-murni',
    name: 'Es Jeruk Peras Murni',
    category: 'Minuman',
    price: 18000,
    isNoodle: false,
    desc: 'Jeruk peras segar tanpa pemanis buatan.',
    img: IMAGES.esTehSerai,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Bakmi Istimewa Bebek Panggang',
    subtitle: 'Mie telur segar buatan sendiri dengan bebek panggang madu dan kaldu rempah.',
    category: 'Hidangan',
    img: IMAGES.bakmiIstimewa,
    menuId: 'bakmi-istimewa',
  },
  {
    id: 'gal-2',
    title: 'Nasi Liwet Sunda Komplit',
    subtitle: 'Aroma santan dan daun pisang lengkap dengan sambal terasi dadak.',
    category: 'Hidangan',
    img: IMAGES.nasiLiwet,
    menuId: 'nasi-liwet',
  },
  {
    id: 'gal-3',
    title: 'Ayam Bakar Madu Kampung',
    subtitle: 'Dipanggang perlahan di atas arang dengan olesan madu hutan asli.',
    category: 'Hidangan',
    img: IMAGES.ayamBakarMadu,
    menuId: 'ayam-bakar-madu',
  },
  {
    id: 'gal-4',
    title: 'Sop Buntut Sapi Rempah',
    subtitle: 'Kaldu jernih kaya pala dan cengkeh, disajikan hangat bersama emping.',
    category: 'Hidangan',
    img: IMAGES.sopBuntut,
    menuId: 'sop-buntut',
  },
  {
    id: 'gal-5',
    title: 'Pangsit Kuah Hangat',
    subtitle: 'Kulit pangsit lembut berisi ayam udang dengan sentuhan minyak wijen.',
    category: 'Hidangan',
    img: IMAGES.pangsitKuah,
    menuId: 'pangsit-kuah',
  },
  {
    id: 'gal-6',
    title: 'Es Teh Serai Pandan & Jeruk Peras',
    subtitle: 'Minuman segar racikan daun pandan, batang serai, dan jeruk pilihan.',
    category: 'Minuman',
    img: IMAGES.esTehSerai,
    menuId: 'es-teh-serai',
  },
];

export const BRANCHES: BranchInfo[] = [
  {
    id: 'kemang',
    name: 'Dapur Hijau Jakarta Selatan (Kemang)',
    cityLabel: '1. Jakarta Selatan (Kemang)',
    address: 'Jl. Kemang Raya No. 45, Jakarta Selatan',
    hours: 'Buka Setiap Hari: 10.00 - 22.00 WIB',
    phone: '021-7192-4410',
  },
  {
    id: 'pondok-kelapa',
    name: 'Dapur Hijau Pondok Kelapa',
    cityLabel: '2. Pondok Kelapa',
    address: 'Jl. Pondok Kelapa Raya Blok C4, Jakarta Timur',
    hours: 'Buka Setiap Hari: 10.00 - 22.00 WIB',
    phone: '021-8690-2188',
  },
  {
    id: 'bandung-dago',
    name: 'Dapur Hijau Bandung (Dago)',
    cityLabel: '3. Bandung (Dago)',
    address: 'Jl. Ir. H. Juanda No. 112, Bandung',
    hours: 'Buka Setiap Hari: 09.30 - 22.00 WIB',
    phone: '022-2504-3912',
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    id: 'bakmi-istimewa-Bakmie Halus',
    name: 'Bakmi Istimewa',
    price: 48000,
    qty: 1,
    img: IMAGES.bakmiIstimewa,
    note: 'Bakmie Halus',
  },
  {
    id: 'pangsit-kuah',
    name: 'Pangsit Kuah',
    price: 28000,
    qty: 1,
    img: IMAGES.pangsitKuah,
  },
];

export function formatRp(num: number): string {
  return `Rp ${num.toLocaleString('id-ID')}`;
}
