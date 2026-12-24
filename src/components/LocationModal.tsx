import { useEffect } from 'react';
import { Clock, MapPin, Phone, X } from 'lucide-react';
import { BRANCHES } from '../data/menu';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReserveBranch: (branchName: string) => void;
}

export function LocationModal({ isOpen, onClose, onReserveBranch }: LocationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Lokasi Cabang Dapur Hijau"
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center gap-4">
          <h2 className="font-display text-2xl font-bold text-on-surface">
            Lokasi Cabang Dapur Hijau
          </h2>
          <button
            type="button"
            aria-label="Tutup modal lokasi"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {BRANCHES.map((branch) => (
            <div
              key={branch.id}
              className="p-4 rounded-xl bg-surface-container-low space-y-2"
            >
              <h3 className="font-semibold text-primary text-base">{branch.cityLabel}</h3>
              <p className="text-sm text-on-surface-variant flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{branch.address}</span>
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="space-y-0.5">
                  <p className="text-xs text-secondary font-medium flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{branch.hours}</span>
                  </p>
                  <p className="text-xs text-on-surface-variant flex items-center gap-1.5 tabular-nums">
                    <Phone className="w-3.5 h-3.5 shrink-0 text-primary" />
                    <span>{branch.phone}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onReserveBranch(branch.name)}
                  className="text-xs font-semibold text-primary hover:text-on-primary hover:bg-primary bg-surface-container-lowest px-3.5 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  Reservasi
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
