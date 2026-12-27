import { useRef } from 'react';
import { BadgeCheck, Clock, MapPin, Phone } from 'lucide-react';
import { BRANCHES, IMAGES } from '../data/menu';
import { useGlowtideAnimations } from '../hooks/useGlowtideScroll';
import { DishImage } from './DishImage';

interface AboutViewProps {
  onReserveBranch: (branchName: string) => void;
}

const KITCHEN_STEPS = [
  {
    step: '01',
    title: 'Pilihan Bahan Segar',
    desc: 'Sayuran organik, rempah utuh Nusantara, serta ayam kampung dipilih segar dari pemasok lokal setiap pagi.',
  },
  {
    step: '02',
    title: 'Racikan Mie Harian',
    desc: 'Adonan mie telur dibuat langsung tanpa bahan pengawet agar menghasilkan tekstur kenyal yang pas.',
  },
  {
    step: '03',
    title: 'Kaldu Rempah 8 Jam',
    desc: 'Tulang ayam, pala, cengkeh, dan serai dimasak perlahan selama 8 jam hingga kuah bening aromatik dan kaya rasa.',
  },
  {
    step: '04',
    title: 'Sajian Hangat ke Meja',
    desc: 'Setiap mangkuk diracik sesaat setelah pesanan masuk agar selalu tiba hangat di meja Anda maupun di rumah.',
  },
];

export function AboutView({ onReserveBranch }: AboutViewProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useGlowtideAnimations(sectionRef, []);

  return (
    <section
      ref={sectionRef}
      className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 md:py-16 space-y-16 animate-view-in overflow-x-clip"
    >
      {/* Brand Story Split with Glowtide Blob Reveal & Elastic Metrics */}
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

          <div data-elastic className="grid grid-cols-3 gap-4 pt-3">
            <div className="bg-surface-container-lowest p-4 rounded-2xl text-center shadow-sm border border-outline-variant/30">
              <span className="block font-display text-xl sm:text-2xl font-bold text-primary tabular-nums">
                100%
              </span>
              <span className="text-xs sm:text-sm text-on-surface-variant mt-0.5 block">
                Bahan Segar
              </span>
            </div>
            <div className="bg-surface-container-lowest p-4 rounded-2xl text-center shadow-sm border border-outline-variant/30">
              <span className="block font-display text-xl sm:text-2xl font-bold text-primary">
                Halal
              </span>
              <span className="text-xs sm:text-sm text-on-surface-variant mt-0.5 block">
                Tersertifikasi
              </span>
            </div>
            <div className="bg-surface-container-lowest p-4 rounded-2xl text-center shadow-sm border border-outline-variant/30">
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
          <div
            data-blob-reveal
            className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3] bg-surface-container"
          >
            <DishImage
              src={IMAGES.nasiLiwet}
              alt="Hidangan Nusantara Dapur Hijau"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Glowtide Scroll-Lit Vertical Progress Rail */}
      <div className="border-t border-outline-variant/50 pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-3 lg:sticky lg:top-28 lg:self-start">
          <span className="text-xs font-semibold text-secondary">Proses Dapur</span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-on-surface leading-tight text-balance">
            Dari Dapur ke Meja Anda
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-sm">
            Gulir perlahan untuk menyalakan setiap tahapan pembuatan hidangan di dapur kami.
          </p>
        </div>

        <div data-glow-steps className="lg:col-span-7 relative pl-10 sm:pl-12">
          {/* Base rail */}
          <i
            aria-hidden="true"
            className="absolute left-3.5 top-2 bottom-2 w-1 bg-outline-variant/60 rounded-full"
          />
          {/* Luminous fill rail */}
          <i
            data-glow-steps-fill
            aria-hidden="true"
            className="absolute left-3.5 top-2 bottom-2 w-1 rounded-full"
            style={{
              background: 'linear-gradient(180deg, #164221 0%, #feb965 100%)',
              boxShadow: '0 0 12px 1px rgba(254, 185, 101, 0.7)',
            }}
          />

          <ol className="space-y-9 sm:space-y-11 py-1">
            {KITCHEN_STEPS.map((item) => (
              <li key={item.step} className="glow-step relative space-y-1.5">
                <span
                  aria-hidden="true"
                  className="glow-step-dot absolute -left-[34px] sm:-left-[42px] top-1.5 w-4 h-4 rounded-full"
                />
                <span className="text-xs font-semibold text-secondary tabular-nums">
                  Tahap {item.step}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-on-surface">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-xl">
                  {item.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Branches Overview (Glowtide Horizontal Slide-In Slabs) */}
      <div className="border-t border-outline-variant/50 pt-12">
        <div data-reveal className="mb-8">
          <span className="text-xs font-semibold text-secondary">Kunjungi Kami</span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-on-surface mt-1">
            Cabang Dapur Hijau
          </h2>
        </div>

        <div data-slab-in className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BRANCHES.map((branch) => (
            <article
              key={branch.id}
              className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/30 flex flex-col justify-between gap-5"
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
                className="glow-btn w-full py-2.5 px-4 rounded-full bg-surface-container-low text-primary text-sm font-semibold cursor-pointer"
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
