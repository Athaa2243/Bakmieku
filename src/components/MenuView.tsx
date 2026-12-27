import { useMemo, useRef, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import {
  formatRp,
  MENU_CATEGORIES,
  MENU_ITEMS,
  NOODLE_OPTIONS,
  type MenuCategory,
  type MenuItem,
} from '../data/menu';
import { useGlowtideAnimations } from '../hooks/useGlowtideScroll';
import { DishImage } from './DishImage';

interface MenuViewProps {
  onAddMenuItem: (item: MenuItem, noodleLabel?: string, extraPrice?: number) => void;
}

export function MenuView({ onAddMenuItem }: MenuViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [noodleChoices, setNoodleChoices] = useState<Record<string, string>>({});
  const sectionRef = useRef<HTMLElement>(null);

  useGlowtideAnimations(sectionRef, [selectedCategory]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const getSelectedNoodle = (itemId: string) => {
    const chosenLabel = noodleChoices[itemId] ?? NOODLE_OPTIONS[0].label;
    return NOODLE_OPTIONS.find((opt) => opt.label === chosenLabel) ?? NOODLE_OPTIONS[0];
  };

  const resetFilters = () => {
    setSelectedCategory('Semua');
    setSearchQuery('');
  };

  return (
    <section
      ref={sectionRef}
      className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 md:py-14 animate-view-in"
    >
      <div className="mb-8">
        <span className="text-xs font-semibold text-secondary">Daftar Menu</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-on-surface mt-1 tracking-tight text-balance">
          Menu Lengkap Dapur Hijau
        </h1>
        <p className="text-base text-on-surface-variant mt-2 max-w-2xl">
          Pilih hidangan favorit Anda, sesuaikan jenis mie, dan pesan langsung.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-outline absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari bakmi, nasi, pangsit, atau minuman..."
            aria-label="Cari menu"
            className="w-full pl-11 pr-10 py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kategori Menu">
          {MENU_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant glow-btn'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Grid with Glowtide Converging Flare + Rounded Blob Photo Reveals */}
      {filteredItems.length === 0 ? (
        <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-3xl py-16 px-6 text-center space-y-3">
          <p className="font-display text-xl font-semibold text-on-surface">
            Menu tidak ditemukan
          </p>
          <p className="text-sm text-on-surface-variant">
            Tidak ada hidangan yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="glow-btn mt-2 inline-flex items-center px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div
          key={selectedCategory}
          data-elastic
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredItems.map((item) => {
            const selectedNoodle = item.isNoodle ? getSelectedNoodle(item.id) : undefined;
            const displayPrice = item.price + (selectedNoodle?.extra ?? 0);

            return (
              <article
                key={item.id}
                className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col border border-outline-variant/30 group"
              >
                <div
                  data-blob-reveal
                  className="aspect-[4/3] w-full overflow-hidden bg-surface-container"
                >
                  <DishImage
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-secondary">{item.category}</span>
                    <h2 className="font-display text-xl font-semibold text-on-surface mt-0.5">
                      {item.name}
                    </h2>
                    <p className="text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="space-y-3 pt-1">
                    {item.isNoodle && selectedNoodle && (
                      <div>
                        <label htmlFor={`noodle-${item.id}`} className="sr-only">
                          Pilih jenis mie untuk {item.name}
                        </label>
                        <select
                          id={`noodle-${item.id}`}
                          value={selectedNoodle.label}
                          onChange={(e) =>
                            setNoodleChoices((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                        >
                          {NOODLE_OPTIONS.map((opt) => (
                            <option key={opt.label} value={opt.label}>
                              {opt.extra > 0
                                ? `${opt.label} (+${formatRp(opt.extra)})`
                                : opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <span className="font-display text-xl font-bold text-primary tabular-nums">
                        {formatRp(displayPrice)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onAddMenuItem(item, selectedNoodle?.label, selectedNoodle?.extra)
                        }
                        className="glow-btn inline-flex items-center gap-1.5 bg-primary text-on-primary text-sm font-semibold px-4 py-2 rounded-full cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Tambah</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
