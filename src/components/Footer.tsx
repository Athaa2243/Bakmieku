import { BadgeCheck, Camera, Globe, Leaf, MessageCircle } from 'lucide-react';
import { useRef } from 'react';
import type { ViewKey } from '../data/menu';
import { useGlowtideAnimations } from '../hooks/useGlowtideScroll';

interface FooterProps {
  onSelectView: (view: ViewKey) => void;
  onOpenLocations: () => void;
}

export function Footer({ onSelectView, onOpenLocations }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  useGlowtideAnimations(footerRef, []);

  return (
    <footer
      ref={footerRef}
      className="w-full bg-surface-container-high border-t border-outline-variant/40 mt-auto overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-12 pb-8 flex flex-col md:flex-row justify-between items-start gap-10">
        {/* Brand & Halal */}
        <div className="space-y-3.5 max-w-xs">
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              onSelectView('beranda');
            }}
            className="inline-flex items-center gap-2 group"
          >
            <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center">
              <Leaf className="w-4 h-4" />
            </span>
            <span className="font-display text-xl font-bold text-primary tracking-tight">
              Dapur Hijau
            </span>
          </a>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Kehangatan masakan Nusantara autentik dengan bahan segar pilihan setiap hari.
          </p>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary pt-1">
            <BadgeCheck className="w-4 h-4 shrink-0" />
            <span>Halal Indonesia · 3 Cabang Aktif</span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-3 text-sm">
          <button
            type="button"
            onClick={onOpenLocations}
            className="text-left text-on-surface-variant hover:text-primary transition-colors cursor-pointer whitespace-nowrap glow-link"
          >
            Jam Operasional
          </button>
          <button
            type="button"
            onClick={onOpenLocations}
            className="text-left text-on-surface-variant hover:text-primary transition-colors cursor-pointer whitespace-nowrap glow-link"
          >
            Lokasi &amp; Kontak
          </button>
          <a
            href="#tentang"
            onClick={(e) => {
              e.preventDefault();
              onSelectView('tentang');
            }}
            className="text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap glow-link"
          >
            Tentang Kami
          </a>
          <a
            href="#reservasi"
            onClick={(e) => {
              e.preventDefault();
              onSelectView('reservasi');
            }}
            className="text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap glow-link"
          >
            Reservasi
          </a>
        </div>

        {/* Social */}
        <div className="space-y-3">
          <span className="block text-sm font-semibold text-on-surface">Ikuti Kami</span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Galeri Instagram Dapur Hijau"
              onClick={() => onSelectView('galeri')}
              className="glow-ibtn w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-xs cursor-pointer"
            >
              <Camera className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Lihat Menu & Tentang Dapur Hijau"
              onClick={() => onSelectView('tentang')}
              className="glow-ibtn w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-xs cursor-pointer"
            >
              <Globe className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Kontak cabang Dapur Hijau"
              onClick={onOpenLocations}
              className="glow-ibtn w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-xs cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Glowtide Rising Footer Brand Mark */}
      <div className="overflow-hidden border-t border-outline-variant/40 bg-primary text-primary-fixed pt-4 pb-2 px-5 text-center">
        <div
          data-ft-mark
          className="font-display font-bold tracking-tight text-4xl sm:text-6xl md:text-7xl leading-none select-none"
        >
          Dapur Hijau
        </div>
        <p className="text-xs text-primary-fixed/80 mt-3 pb-2">
          © 2026 Dapur Hijau. Hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
