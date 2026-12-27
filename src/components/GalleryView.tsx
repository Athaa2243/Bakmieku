import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/menu';
import { useGlowtideAnimations } from '../hooks/useGlowtideScroll';
import { DishImage } from './DishImage';

interface GalleryViewProps {
  onOrderDish: (menuId: string) => void;
}

export function GalleryView({ onOrderDish }: GalleryViewProps) {
  const [filter, setFilter] = useState<'Semua' | 'Hidangan' | 'Minuman'>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useGlowtideAnimations(sectionRef, [filter]);

  const visibleItems: GalleryItem[] =
    filter === 'Semua'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      ref={sectionRef}
      className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 md:py-14 animate-view-in overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-semibold text-secondary">Momen &amp; Hidangan</span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-on-surface mt-1 tracking-tight">
            Galeri Dapur Hijau
          </h1>
          <p className="text-base text-on-surface-variant mt-2 max-w-2xl">
            Kehangatan setiap mangkuk dan suasana nyaman di cabang-cabang kami.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0" role="tablist" aria-label="Filter Galeri">
          {(['Semua', 'Hidangan', 'Minuman'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              onClick={() => {
                setFilter(cat);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                filter === cat
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-low text-on-surface-variant glow-btn'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Glowtide Rounded-Blob Morph Reveal Gallery */}
      <div
        key={filter}
        data-elastic
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {visibleItems.map((item, idx) => (
          <figure
            key={item.id}
            className="rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-surface-container-lowest border border-outline-variant/30 group"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="w-full text-left cursor-pointer block"
              aria-label={`Lihat foto ${item.title}`}
            >
              <div
                data-blob-reveal
                className="w-full aspect-[4/3] overflow-hidden bg-surface-container"
              >
                <DishImage
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <figcaption className="p-4">
                <span className="block text-xs font-medium text-secondary mb-0.5">
                  {item.category}
                </span>
                <p className="font-display text-lg font-semibold text-on-surface">{item.title}</p>
                <p className="text-sm text-on-surface-variant mt-1 line-clamp-2">
                  {item.subtitle}
                </p>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div
            className="bg-surface-container-lowest rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl animate-modal-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] bg-surface-container">
              <DishImage
                src={activeItem.img}
                alt={activeItem.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Tutup pratinjau"
                onClick={() => setLightboxIndex(null)}
                className="glow-ibtn absolute top-3 right-3 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-on-surface hover:bg-surface-container-lowest flex items-center justify-center shadow cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Foto sebelumnya"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    className="glow-ibtn absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-primary hover:bg-surface-container-lowest flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Foto berikutnya"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    className="glow-ibtn absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-primary hover:bg-surface-container-lowest flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-secondary">{activeItem.category}</span>
                <h2 className="font-display text-2xl font-semibold text-on-surface mt-0.5">
                  {activeItem.title}
                </h2>
                <p className="text-sm text-on-surface-variant mt-1">{activeItem.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onOrderDish(activeItem.menuId);
                  setLightboxIndex(null);
                }}
                className="glow-btn inline-flex items-center justify-center gap-2 bg-primary text-on-primary text-sm font-semibold px-5 py-2.5 rounded-full whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Pesan Hidangan</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
