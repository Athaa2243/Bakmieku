import { useCallback, useEffect, useRef, useState } from 'react';
import { Bike } from 'lucide-react';
import {
  BRANCHES,
  INITIAL_CART,
  MENU_ITEMS,
  PROMO_OFFERS,
  type CartItem,
  type MenuItem,
  type PromoOffer,
  type ReservationRecord,
  type ViewKey,
} from './data/menu';
import { AboutView } from './components/AboutView';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { GalleryView } from './components/GalleryView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LocationModal } from './components/LocationModal';
import { MenuView } from './components/MenuView';
import { ReservationView } from './components/ReservationView';
import { Toast } from './components/Toast';
import { scrollPageToTop, useLenisScroll } from './hooks/useGlowtideScroll';

const CART_STORAGE_KEY = 'dapur_hijau_cart_v1';
const RESERVATIONS_STORAGE_KEY = 'dapur_hijau_reservations_v1';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  useLenisScroll();

  const [activeView, setActiveView] = useState<ViewKey>('beranda');
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(CART_STORAGE_KEY, INITIAL_CART)
  );
  const [reservations, setReservations] = useState<ReservationRecord[]>(() =>
    loadFromStorage<ReservationRecord[]>(RESERVATIONS_STORAGE_KEY, [])
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLocationsOpen, setIsLocationsOpen] = useState(false);
  const [preferredBranch, setPreferredBranch] = useState<string>(BRANCHES[0].name);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RESERVATIONS_STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota errors
    }
  }, [reservations]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  const handleSelectView = useCallback((view: ViewKey) => {
    setActiveView(view);
    scrollPageToTop(true);
  }, []);

  const addCartEntry = useCallback(
    (entry: Omit<CartItem, 'qty'>) => {
      setCart((prev) => {
        const existing = prev.find((c) => c.id === entry.id);
        if (existing) {
          return prev.map((c) => (c.id === entry.id ? { ...c, qty: c.qty + 1 } : c));
        }
        return [...prev, { ...entry, qty: 1 }];
      });
      showToast(`${entry.name} ditambahkan ke keranjang!`);
    },
    [showToast]
  );

  const handleAddMenuItem = useCallback(
    (item: MenuItem, noodleLabel?: string, extraPrice = 0) => {
      const id = noodleLabel ? `${item.id}-${noodleLabel}` : item.id;
      addCartEntry({
        id,
        name: item.name,
        price: item.price + extraPrice,
        img: item.img,
        note: noodleLabel,
      });
    },
    [addCartEntry]
  );

  const handleQuickAddById = useCallback(
    (menuId: string) => {
      const item = MENU_ITEMS.find((m) => m.id === menuId);
      if (!item) return;
      handleAddMenuItem(item, item.isNoodle ? 'Bakmie Halus' : undefined, 0);
    },
    [handleAddMenuItem]
  );

  const handleAddPromoToCart = useCallback(
    (promo: PromoOffer) => {
      addCartEntry({
        id: promo.id,
        name: promo.title,
        price: promo.price,
        img: promo.img,
        note: promo.note,
      });
      setIsCartOpen(true);
    },
    [addCartEntry]
  );

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleCheckout = useCallback(
    (mode: 'Antar' | 'Ambil Sendiri') => {
      const code = `DH-${Math.floor(1000 + Math.random() * 9000)}`;
      setCart([]);
      showToast(`Pesanan #${code} (${mode}) berhasil dikirim!`);
      return code;
    },
    [showToast]
  );

  const handleReserveBranch = useCallback(
    (branchName: string) => {
      setPreferredBranch(branchName);
      setIsLocationsOpen(false);
      handleSelectView('reservasi');
    },
    [handleSelectView]
  );

  const handleSubmitReservation = useCallback(
    (input: Omit<ReservationRecord, 'id' | 'createdAt'>): ReservationRecord => {
      const record: ReservationRecord = {
        ...input,
        id: `RSV-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
      };
      setReservations((prev) => [record, ...prev]);
      showToast('Reservasi meja berhasil dikonfirmasi!');
      return record;
    },
    [showToast]
  );

  const handleDeleteReservation = useCallback(
    (id: string) => {
      setReservations((prev) => prev.filter((res) => res.id !== id));
      showToast('Reservasi telah dibatalkan.');
    },
    [showToast]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeView={activeView}
        onSelectView={handleSelectView}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenLocations={() => setIsLocationsOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'beranda' && (
          <HomeView
            onSelectView={handleSelectView}
            onAddPromoToCart={handleAddPromoToCart}
            onQuickAddMenu={handleQuickAddById}
            onNotify={showToast}
          />
        )}
        {activeView === 'menu' && <MenuView onAddMenuItem={handleAddMenuItem} />}
        {activeView === 'galeri' && <GalleryView onOrderDish={handleQuickAddById} />}
        {activeView === 'tentang' && <AboutView onReserveBranch={handleReserveBranch} />}
        {activeView === 'reservasi' && (
          <ReservationView
            preferredBranch={preferredBranch}
            reservations={reservations}
            onSubmitReservation={handleSubmitReservation}
            onDeleteReservation={handleDeleteReservation}
          />
        )}
      </main>

      <Footer
        onSelectView={handleSelectView}
        onOpenLocations={() => setIsLocationsOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <LocationModal
        isOpen={isLocationsOpen}
        onClose={() => setIsLocationsOpen(false)}
        onReserveBranch={handleReserveBranch}
      />

      {activeView === 'beranda' && !isCartOpen && !isLocationsOpen && (
        <button
          type="button"
          onClick={() => handleAddPromoToCart(PROMO_OFFERS[0])}
          className="glow-btn fixed right-4 sm:right-6 bottom-5 sm:bottom-6 z-40 inline-flex items-center gap-2 bg-primary text-on-primary text-sm font-semibold px-4 sm:px-5 py-3 rounded-full shadow-xl whitespace-nowrap max-w-[calc(100vw-2rem)] cursor-pointer"
        >
          <Bike className="w-4 h-4 shrink-0" />
          <span>Pesan Sekarang</span>
        </button>
      )}

      <Toast message={toastMessage} />
    </div>
  );
}
