import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatRp, type CartItem } from '../data/menu';
import { DishImage } from './DishImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: (mode: 'Antar' | 'Ambil Sendiri', note: string) => string;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'Antar' | 'Ambil Sendiri'>('Antar');
  const [orderNote, setOrderNote] = useState('');
  const [receipt, setReceipt] = useState<{
    code: string;
    total: number;
    count: number;
    mode: 'Antar' | 'Ambil Sendiri';
  } | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setReceipt(null);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  const handleCheckout = () => {
    if (items.length === 0) return;
    const code = onCheckout(fulfillment, orderNote.trim());
    setReceipt({ code, total: subtotal, count: totalCount, mode: fulfillment });
    setOrderNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-xs flex justify-end"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Pesanan"
    >
      <aside
        className="bg-surface-container-lowest w-full max-w-md h-full flex flex-col shadow-2xl animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-outline-variant/60 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="font-display text-xl font-bold text-on-surface">Keranjang Pesanan</h2>
          </div>
          <button
            type="button"
            aria-label="Tutup keranjang"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {receipt ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-primary-fixed text-primary flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-on-surface">
              Pesanan Diterima
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed max-w-xs">
              Pesanan <span className="font-semibold text-primary tabular-nums">#{receipt.code}</span>{' '}
              ({receipt.count} item · {receipt.mode}) sebesar{' '}
              <span className="font-semibold text-on-surface tabular-nums">
                {formatRp(receipt.total)}
              </span>{' '}
              sedang disiapkan oleh dapur kami.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-6 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
            >
              Selesai
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-2">
                  <ShoppingBag className="w-10 h-10 text-outline-variant" />
                  <p className="font-medium text-on-surface">Keranjang Anda masih kosong</p>
                  <p className="text-sm text-on-surface-variant">
                    Tambahkan hidangan favorit dari halaman Menu Lengkap.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 items-center bg-surface-container-low p-3 rounded-xl"
                  >
                    <DishImage
                      src={item.img}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover shrink-0 bg-surface-container"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm text-on-surface truncate">
                        {item.name}
                      </h3>
                      {item.note && (
                        <p className="text-xs text-on-surface-variant truncate">{item.note}</p>
                      )}
                      <p className="text-sm font-bold text-primary mt-0.5 tabular-nums">
                        {formatRp(item.price)}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <button
                        type="button"
                        aria-label={`Hapus ${item.name}`}
                        onClick={() => onRemoveItem(item.id)}
                        className="text-outline hover:text-error transition-colors p-0.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          aria-label={`Kurangi jumlah ${item.name}`}
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="w-7 h-7 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center shadow-xs hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-bold w-5 text-center tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Tambah jumlah ${item.name}`}
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="w-7 h-7 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center shadow-xs hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {items.length > 0 && (
                <div className="pt-3 space-y-3 border-t border-outline-variant/40">
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-surface-container rounded-lg">
                    {(['Antar', 'Ambil Sendiri'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setFulfillment(mode)}
                        className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          fulfillment === mode
                            ? 'bg-surface-container-lowest text-primary shadow-xs'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                  <div>
                    <label htmlFor="cart-note" className="sr-only">
                      Catatan pesanan
                    </label>
                    <input
                      id="cart-note"
                      type="text"
                      value={orderNote}
                      onChange={(e) => setOrderNote(e.target.value)}
                      placeholder="Catatan dapur (misal: sambal dipisah)"
                      className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-5 border-t border-outline-variant/60 bg-surface-container-low space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-on-surface-variant">
                  Subtotal ({totalCount} item)
                </span>
                <span className="font-display text-2xl font-bold text-primary tabular-nums">
                  {formatRp(subtotal)}
                </span>
              </div>
              <button
                type="button"
                disabled={items.length === 0}
                onClick={handleCheckout}
                className="w-full bg-primary text-on-primary text-sm sm:text-base font-semibold py-3.5 rounded-full hover:bg-primary-container disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                Pesan Sekarang
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
