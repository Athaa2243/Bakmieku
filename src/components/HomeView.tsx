import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bike,
  ChevronLeft,
  ChevronRight,
  Flame,
  Play,
  Smartphone,
  Tag,
} from 'lucide-react';
import {
  formatRp,
  HERO_SLIDES,
  IMAGES,
  MENU_ITEMS,
  PROMO_OFFERS,
  type PromoOffer,
  type ViewKey,
} from '../data/menu';
import { useGlowtideAnimations } from '../hooks/useGlowtideScroll';
import { DishImage } from './DishImage';

interface HomeViewProps {
  onSelectView: (view: ViewKey) => void;
  onAddPromoToCart: (promo: PromoOffer) => void;
  onQuickAddMenu: (menuId: string) => void;
  onNotify: (msg: string) => void;
}

const INSTAGRAM_TILES = [
  { img: IMAGES.bakmiIstimewa, alt: 'Bakmi Istimewa Kuah Hangat' },
  { img: IMAGES.pangsitKuah, alt: 'Pangsit Kuah Ayam Udang' },
  { img: IMAGES.nasiLiwet, alt: 'Nasi Liwet Sunda Komplit' },
  { img: IMAGES.ayamBakarMadu, alt: 'Ayam Bakar Madu Kampung' },
  { img: IMAGES.esTehSerai, alt: 'Es Teh Serai Pandan Segar' },
];

export function HomeView({
  onSelectView,
  onAddPromoToCart,
  onQuickAddMenu,
  onNotify,
}: HomeViewProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useGlowtideAnimations(containerRef, []);

  const recommendedItems = MENU_ITEMS.filter((item) => item.isRecommended);
  const activeSlide = HERO_SLIDES[slideIndex];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <div ref={containerRef} className="animate-view-in -mt-[76px] md:-mt-[84px]">
      {/* 1. Hero Luminous Glass Stage with Floating Ambient Orbs */}
      <section
        data-glow-hero
        className="glow-glass-green relative w-full overflow-hidden pt-24 md:pt-28"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-roledescription="carousel"
        aria-label="Sorotan Menu Utama"
      >
        {/* Glowtide floating ambient light orbs */}
        <i
          aria-hidden="true"
          className="glow-orb -top-16 -left-16 w-64 h-64 sm:w-80 sm:h-80"
          style={{
            background: 'radial-gradient(circle, rgba(189,239,191,0.5) 0%, transparent 70%)',
          }}
        />
        <i
          aria-hidden="true"
          className="glow-orb top-10 -right-20 w-72 h-72 sm:w-96 sm:h-96"
          style={{
            background: 'radial-gradient(circle, rgba(254,185,101,0.45) 0%, transparent 70%)',
          }}
        />
        <i
          aria-hidden="true"
          className="glow-orb bottom-6 left-1/3 w-48 h-48"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 70%)',
          }}
        />

        <div
          data-glow-plate
          className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pb-12 md:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10"
        >
          {/* Left Copy */}
          <div className="lg:col-span-6 text-on-primary flex flex-col justify-center space-y-5">
            <div className="inline-flex items-center gap-2 text-primary-fixed text-sm font-medium">
              <Flame className="w-4 h-4 shrink-0" />
              <span>{activeSlide.badge}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.05rem] font-semibold leading-[1.13] tracking-[-0.02em] text-on-primary text-balance">
              {activeSlide.title}
            </h1>

            <p className="text-base sm:text-lg text-primary-fixed/95 leading-relaxed max-w-xl">
              {activeSlide.desc}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="glow-glass-amber text-on-secondary-fixed px-5 py-2.5 rounded-2xl">
                <span className="block text-xs font-medium opacity-80">Mulai Dari</span>
                <span className="font-display text-xl sm:text-2xl font-bold tabular-nums">
                  {activeSlide.price}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelectView('menu')}
                className="glow-btn group inline-flex items-center gap-2 bg-surface-container-lowest text-primary text-sm sm:text-base font-semibold px-6 py-3.5 rounded-full shadow-md cursor-pointer whitespace-nowrap"
              >
                <span>Lihat Menu</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Dish Photo */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-primary border border-white/25">
              <DishImage
                key={activeSlide.id}
                src={activeSlide.img}
                alt={activeSlide.title}
                className="w-full h-full object-cover transition-opacity duration-300"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Slide Sebelumnya"
                className="glow-ibtn absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface-container-lowest/90 hover:bg-surface-container-lowest text-primary flex items-center justify-center shadow cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Slide Berikutnya"
                className="glow-ibtn absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface-container-lowest/90 hover:bg-surface-container-lowest text-primary flex items-center justify-center shadow cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Indicator Dots Strip */}
        <div
          aria-label="Indikator Carousel"
          className="relative z-10 bg-surface py-4 flex justify-center items-center gap-2 rounded-t-[28px]"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === slideIndex;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={`Slide ${idx + 1}: ${slide.title}`}
                aria-pressed={active}
                onClick={() => setSlideIndex(idx)}
                className={`rounded-full transition-all cursor-pointer ${
                  active
                    ? 'w-7 h-2.5 bg-primary shadow-[0_0_10px_rgba(254,185,101,0.75)]'
                    : 'w-2.5 h-2.5 bg-outline-variant hover:bg-primary/60'
                }`}
              />
            );
          })}
        </div>
      </section>

      {/* 2. Penawaran Terbaik (Glowtide Converging Cards + Luminous Flare Pulse) */}
      <section className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 md:py-16">
        <div data-reveal className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-on-surface tracking-tight">
            Penawaran Terbaik
          </h2>
          <button
            type="button"
            onClick={() => onSelectView('menu')}
            className="glow-link text-sm font-semibold text-primary whitespace-nowrap cursor-pointer"
          >
            <span>Lihat Semua Promo</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div
          data-converge
          className="glow-converge-grid grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {PROMO_OFFERS.map((promo) => (
            <article
              key={promo.id}
              onClick={() => onAddPromoToCart(promo)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onAddPromoToCart(promo);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Tambah ${promo.title} ke keranjang seharga ${formatRp(promo.price)}`}
              className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer group border border-outline-variant/30 text-left"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-surface-container">
                <DishImage
                  src={promo.img}
                  alt={promo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="block text-xs font-semibold text-secondary mb-1">
                    {promo.label}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-on-surface">
                    {promo.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                    {promo.desc}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline-variant/40">
                  <div className="flex items-center gap-1.5 text-xs text-on-surface-variant min-w-0">
                    <Tag className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="truncate">{promo.validUntil}</span>
                  </div>
                  <span className="text-sm sm:text-base font-bold text-primary whitespace-nowrap tabular-nums">
                    {formatRp(promo.price)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Rekomendasi (Glowtide Elastic Bubble Pop-In Cards) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pb-14 md:pb-18">
        <div data-reveal className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-on-surface tracking-tight">
            Rekomendasi
          </h2>
          <button
            type="button"
            onClick={() => onSelectView('menu')}
            className="glow-link text-sm font-semibold text-primary whitespace-nowrap cursor-pointer"
          >
            <span>Lihat Semua Menu</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div data-elastic className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {recommendedItems.map((item) => (
            <article
              key={item.id}
              className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col border border-outline-variant/30 group"
            >
              <button
                type="button"
                onClick={() => onSelectView('menu')}
                className="aspect-[4/3] w-full overflow-hidden bg-surface-container block cursor-pointer"
              >
                <DishImage
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </button>
              <div className="p-4 flex-1 flex flex-col justify-between text-center gap-2">
                <div>
                  <span className="block text-xs font-semibold text-secondary mb-0.5">
                    Favorit · {formatRp(item.price)}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-on-surface">
                    {item.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onQuickAddMenu(item.id)}
                  className="glow-btn mt-1 w-full py-2 px-3 rounded-full bg-surface-container-low text-primary text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  Tambah ke Keranjang
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Banner Sorotan Acara Spesial (Glowtide Concentric SVG Ripple Rings + Top-Right Iris Wipe) */}
      <section
        data-ripple-slab
        className="glow-glass-amber relative w-full py-14 md:py-20 overflow-hidden"
      >
        {/* Concentric SVG Ripple Rings */}
        <svg
          data-ripple-svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full text-primary/35 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Photo Collage */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-surface-container-lowest p-2.5 rounded-2xl shadow-lg -rotate-2">
              <div data-ripple-media className="rounded-xl overflow-hidden">
                <DishImage
                  src={IMAGES.nasiLiwet}
                  alt="Hidangan keluarga Nasi Liwet Dapur Hijau"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
            <div className="bg-surface-container-lowest p-2.5 rounded-2xl shadow-lg rotate-2 mt-4">
              <div data-blob-reveal className="rounded-xl overflow-hidden">
                <DishImage
                  src={IMAGES.ayamBakarMadu}
                  alt="Ayam Bakar Madu untuk perayaan spesial"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div data-reveal className="lg:col-span-5 space-y-5 text-on-secondary-fixed">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-on-secondary-fixed leading-tight text-balance">
              Rayakan Momen Spesial Bersama Dapur Hijau
            </h2>
            <p className="text-base text-on-secondary-fixed-variant leading-relaxed">
              Dari ulang tahun keluarga hingga acara kantor, kami siap menyajikan kehangatan hidangan Nusantara terbaik untuk setiap perayaan Anda.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onSelectView('reservasi')}
                className="glow-btn glow-btn-mint group inline-flex items-center gap-2 bg-primary text-on-primary text-sm font-semibold px-6 py-3 rounded-full shadow-sm cursor-pointer"
              >
                <span>Informasi Lebih Lanjut</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bagian Aplikasi Mobile (Blob Portrait Morph Reveal + Glow Buttons) */}
      <section className="w-full bg-surface-container-low py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div data-reveal className="md:col-span-6 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-on-surface leading-tight text-balance">
              Lebih dekat dengan Dapur Hijau dengan aplikasi terkini
            </h2>
            <p className="text-base text-on-surface-variant leading-relaxed">
              Pesan lebih cepat, kumpulkan poin loyalitas, dan nikmati berbagai promo eksklusif langsung dari genggaman Anda.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNotify('Aplikasi Dapur Hijau segera hadir di Google Play!')}
                className="glow-btn inline-flex items-center gap-2.5 bg-on-surface text-surface-container-lowest px-5 py-2.5 rounded-2xl cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" />
                <div className="text-left leading-tight">
                  <span className="block text-[10px] opacity-80">Dapatkan di</span>
                  <span className="block text-sm font-semibold">Google Play</span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => onNotify('Aplikasi Dapur Hijau segera hadir di App Store!')}
                className="glow-btn inline-flex items-center gap-2.5 bg-on-surface text-surface-container-lowest px-5 py-2.5 rounded-2xl cursor-pointer"
              >
                <Smartphone className="w-5 h-5" />
                <div className="text-left leading-tight">
                  <span className="block text-[10px] opacity-80">Unduh di</span>
                  <span className="block text-sm font-semibold">App Store</span>
                </div>
              </button>
            </div>
          </div>

          <div className="md:col-span-6 flex justify-center">
            <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-lg bg-surface-container-lowest p-3 border border-white/70">
              <div data-blob-reveal className="rounded-2xl overflow-hidden">
                <DishImage
                  src={IMAGES.esTehSerai}
                  alt="Minuman segar Dapur Hijau siap dipesan lewat aplikasi"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Ikuti Instagram (Glowtide Ambient Horizontal Marquee Loop with Pause-on-Hover) */}
      <section className="py-12 md:py-16 overflow-hidden">
        <div
          data-reveal
          className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6"
        >
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-on-surface">
            Ikuti Instagram{' '}
            <button
              type="button"
              onClick={() => onSelectView('galeri')}
              className="glow-link text-primary cursor-pointer"
            >
              @dapurhijau.id
            </button>
          </h2>
        </div>

        <div data-glow-marquee className="glow-marquee py-2">
          <div className="glow-marquee-track gap-4">
            {[...INSTAGRAM_TILES, ...INSTAGRAM_TILES].map((tile, idx) => (
              <button
                key={`${tile.alt}-${idx}`}
                type="button"
                aria-hidden={idx >= INSTAGRAM_TILES.length ? true : undefined}
                tabIndex={idx >= INSTAGRAM_TILES.length ? -1 : 0}
                onClick={() => onSelectView('galeri')}
                className="w-52 sm:w-64 aspect-square shrink-0 rounded-2xl overflow-hidden bg-surface-container shadow-sm hover:shadow-lg transition-shadow group cursor-pointer"
              >
                <DishImage
                  src={tile.img}
                  alt={tile.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Quick Order CTA */}
      <button
        type="button"
        onClick={() => onAddPromoToCart(PROMO_OFFERS[0])}
        className="glow-btn hidden sm:inline-flex fixed right-6 bottom-6 z-40 items-center gap-2 bg-primary text-on-primary text-sm font-semibold px-5 py-3 rounded-full shadow-xl cursor-pointer"
      >
        <Bike className="w-4 h-4" />
        <span>Pesan Sekarang</span>
      </button>
    </div>
  );
}
