import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Clock, Trash2, Users } from 'lucide-react';
import { BRANCHES, type ReservationRecord } from '../data/menu';

interface ReservationViewProps {
  preferredBranch: string;
  reservations: ReservationRecord[];
  onSubmitReservation: (record: Omit<ReservationRecord, 'id' | 'createdAt'>) => ReservationRecord;
  onDeleteReservation: (id: string) => void;
}

function getTomorrowIso(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export function ReservationView({
  preferredBranch,
  reservations,
  onSubmitReservation,
  onDeleteReservation,
}: ReservationViewProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getTomorrowIso);
  const [time, setTime] = useState('18:30');
  const [guests, setGuests] = useState('4');
  const [branch, setBranch] = useState(preferredBranch || BRANCHES[0].name);
  const [notes, setNotes] = useState('');
  const [latestConfirmation, setLatestConfirmation] = useState<ReservationRecord | null>(null);

  useEffect(() => {
    if (preferredBranch) {
      setBranch(preferredBranch);
    }
  }, [preferredBranch]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date || !time) return;

    const created = onSubmitReservation({
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      branch,
      notes: notes.trim() || undefined,
    });

    setLatestConfirmation(created);
    setName('');
    setPhone('');
    setNotes('');
  };

  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8 animate-view-in">
      <div className="bg-surface-container-lowest rounded-2xl shadow-md border border-outline-variant/30 p-6 sm:p-10">
        <span className="text-xs font-semibold text-secondary">Pesan Tempat</span>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-on-surface mt-1 tracking-tight">
          Reservasi Meja
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant mt-2 mb-7 leading-relaxed">
          Pastikan meja Anda tersedia untuk makan siang keluarga, rapat kantor, atau perayaan spesial.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="res-name" className="block text-sm font-medium text-on-surface mb-1.5">
                Nama Lengkap
              </label>
              <input
                id="res-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Budi Santoso"
                className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label htmlFor="res-phone" className="block text-sm font-medium text-on-surface mb-1.5">
                Nomor WhatsApp
              </label>
              <input
                id="res-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0812-3456-7890"
                className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="res-date" className="block text-sm font-medium text-on-surface mb-1.5">
                Tanggal
              </label>
              <input
                id="res-date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="res-time" className="block text-sm font-medium text-on-surface mb-1.5">
                Jam
              </label>
              <input
                id="res-time"
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="res-guests" className="block text-sm font-medium text-on-surface mb-1.5">
                Jumlah Tamu
              </label>
              <select
                id="res-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
              >
                <option value="2">2 Orang</option>
                <option value="4">4 Orang</option>
                <option value="6">6 Orang</option>
                <option value="10">10+ Orang (Acara)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="res-branch" className="block text-sm font-medium text-on-surface mb-1.5">
              Cabang Pilihan
            </label>
            <select
              id="res-branch"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
            >
              {BRANCHES.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="res-notes" className="block text-sm font-medium text-on-surface mb-1.5">
              Catatan Tambahan <span className="text-on-surface-variant font-normal">(Opsional)</span>
            </label>
            <textarea
              id="res-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Misal: meja dekat jendela, kursi bayi, atau perayaan ulang tahun"
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-on-primary text-sm sm:text-base font-semibold py-3.5 rounded-full hover:bg-primary-container transition-colors cursor-pointer"
          >
            Konfirmasi Reservasi
          </button>
        </form>

        {latestConfirmation && (
          <div
            role="status"
            className="mt-6 p-4 rounded-xl bg-primary-fixed text-on-primary-fixed flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
            <div className="text-sm leading-relaxed">
              <p className="font-semibold">
                Reservasi #{latestConfirmation.id} Dikonfirmasi
              </p>
              <p className="mt-0.5">
                Terima kasih, {latestConfirmation.name}! Meja untuk{' '}
                {latestConfirmation.guests === '10' ? '10+' : latestConfirmation.guests} orang di{' '}
                {latestConfirmation.branch} pada {latestConfirmation.date} pukul{' '}
                {latestConfirmation.time} telah tercatat.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Saved Reservations List */}
      {reservations.length > 0 && (
        <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold text-on-surface">
            Riwayat Reservasi Anda
          </h2>
          <div className="divide-y divide-outline-variant/40">
            {reservations.map((res) => (
              <div
                key={res.id}
                className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                    <span className="font-semibold text-on-surface">{res.name}</span>
                    <span className="text-outline" aria-hidden="true">·</span>
                    <span className="font-medium text-primary tabular-nums">#{res.id}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant">{res.branch}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-on-surface-variant tabular-nums pt-0.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {res.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      {res.time} WIB
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-primary" />
                      {res.guests === '10' ? '10+ Orang' : `${res.guests} Orang`}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteReservation(res.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-error hover:bg-error-container/50 px-3 py-1.5 rounded-full transition-colors self-start sm:self-center cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Batalkan</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
