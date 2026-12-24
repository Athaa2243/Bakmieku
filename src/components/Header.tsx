import { Leaf, MapPin, Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import type { ViewKey } from '../data/menu';

interface HeaderProps {
  activeView: ViewKey;
  onSelectView: (view: ViewKey) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenLocations: () => void;
}

const NAV_ITEMS: { key: ViewKey; label: string }[] = [
  { key: 'beranda', label: 'Beranda' },
  { key: 'menu', label: 'Menu Lengkap' },
  { key: 'galeri', label: 'Galeri' },
  { key: 'tentang', label: 'Tentang Kami' },
  { key: 'reservasi', label: 'Reservasi' },
];

export function Header({
  activeView,
  onSelectView,
  cartCount,
  onOpenCart,
  onOpenLocations,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: ViewKey) => {
    onSelectView(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/95 backdrop-blur-sm border-b border-outline-variant/50">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleNav('beranda');
          }}
          className="inline-flex items-center gap-2.5 group shrink-0 whitespace-nowrap"
        >
          <span className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-sm group-hover:bg-primary-container transition-colors">
            <Leaf className="w-5 h-5" strokeWidth={2} />
          </span>
          <span className="font-display text-xl md:text-[1.4rem] font-bold text-primary tracking-tight">
            Bakmie ku
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.key;
            return (
              <a
                key={item.key}
                href={`#${item.key}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.key);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant font-medium hover:text-primary'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-primary rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenLocations}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-container px-3.5 py-2 rounded-full bg-surface-container-low hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MapPin className="w-4 h-4" />
            <span>Lokasi Kami</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Keranjang pesanan (${cartCount} item)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-secondary text-on-secondary text-[11px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-primary hover:bg-surface-container transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi Mobile"
          className="md:hidden bg-surface-container-lowest border-t border-outline-variant/60 px-5 py-4 space-y-1 shadow-md"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.key;
            return (
              <a
                key={item.key}
                href={`#${item.key}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.key);
                }}
                className={`block py-2.5 px-3 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-surface-container-low text-primary font-semibold'
                    : 'text-on-surface-variant font-medium hover:bg-surface-container-low hover:text-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenLocations();
            }}
            className="w-full flex items-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium text-primary hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <MapPin className="w-4 h-4" />
            <span>Lokasi Kami</span>
          </button>
        </nav>
      )}
    </header>
  );
}
