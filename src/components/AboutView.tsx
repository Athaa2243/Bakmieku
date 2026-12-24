import { BadgeCheck, Clock, MapPin, Phone } from 'lucide-react';
import { BRANCHES, IMAGES } from '../data/menu';
import { DishImage } from './DishImage';

interface AboutViewProps {
  onReserveBranch: (branchName: string) => void;
}

export function AboutView({ onReserveBranch }: AboutViewProps) {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 md:py-16 space-y-16 animate-view-in">
      {/* Brand Story Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold">
            <BadgeCheck className="w-4 h-4 shrink-0" />
            <span>100% Halal Indonesia</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-on-surface leading-tight text-balance">
            Cerita di Balik Dapur Hijau
          </h1>

          <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
            Sejak berdiri, Dapur Hijau berkomitmen menghadirkan kehangatan masakan Nusantara dan bakmi autentik dengan bahan-bahan lokal segar pilihan setiap hari.
          </p>

          <p className="text-base text-on-surface-variant leading-relaxed">
            Setiap helai bakmi kami dibuat segar setiap pagi tanpa bahan pengawet, dipadukan dengan kaldu rempah yang dimasak perlahan selama 8 jam untuk cita rasa yang kaya dan menenangkan.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-3">
            <div className="bg-surface-container-lowest p-4 rounded-xl text-center shadow-xs border border-outline-variant/30">
              <span className="block font-display text-xl sm:text-2xl font-bold text-primary tabular-nums">
                100%
              </span>
              <span className="text-xs sm:text-sm text-on-surface-variant mt-0.5 block">
                Bahan Segar
              </span>
            </div>
            <div className="bg-surface-container-lowest p-4 rounded-xl text-center shadow-xs border border-outline-variant/30">
              <span className="block font-display text-xl sm:text-2xl font-bold text-primary">
                Halal
              </span>
              <span className="text-xs sm:text-sm text-on-surface-variant mt-0.5 block">
                Tersertifikasi
              </span>
            </div>
            <div className="bg-surface-container-lowest p-4 rounded-xl text-center shadow-xs border border-outline-variant/30">
              <span className="block font-display text-xl sm:text-2xl font-bold text-primary tabular-nums">
                3 Kota
              </span>
              <span className="text-xs sm:text-sm text-on-surface-variant mt-0.5 block">
                Cabang Aktif
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] bg-surface-container">
            <DishImage
              src={IMAGES.nasiLiwet}
              alt="Hidangan Nusantara Dapur Hijau"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Branches Overview */}
      <div className="border-t border-outline-variant/50 pt-12">
        <div className="mb-8">
          <span className="text-xs font-semibold text-secondary">Kunjungi Kami</span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-on-surface mt-1">
            Cabang Dapur Hijau
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BRANCHES.map((branch) => (
            <article
              key={branch.id}
              className="bg-surface-container-lowest rounded-xl p-6 shadow-xs border border-outline-variant/30 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <h3 className="font-display text-xl font-semibold text-primary">
                  {branch.cityLabel}
                </h3>
                <p className="text-sm text-on-surface-variant flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{branch.address}</span>
                </p>
                <p className="text-sm text-secondary font-medium flex items-center gap-2">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>{branch.hours}</span>
                </p>
                <p className="text-sm text-on-surface-variant flex items-center gap-2 tabular-nums">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <span>{branch.phone}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onReserveBranch(branch.name)}
                className="w-full py-2.5 px-4 rounded-full bg-surface-container-low hover:bg-primary hover:text-on-primary text-primary text-sm font-semibold transition-colors cursor-pointer"
              >
                Reservasi di Cabang Ini
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
