/** Sample-data mode: everything stays in this browser. Not a real booking system. */
import type { Api, Booking, Court, GalleryPhoto, Settings, SlotRange } from '../types';
import { sampleBookings, sampleCourts, sampleGallery, sampleProof, sampleSettings } from './sample';

interface Store { settings: Settings; courts: Court[]; gallery: GalleryPhoto[]; bookings: Booking[]; proofs: Record<string, string> }

const KEY = 'rally-sample-data-2';
let cache: Store | null = null;

const load = (): Store => {
  if (cache) return cache;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return (cache = JSON.parse(saved) as Store);
  } catch { /* fall through to fresh data */ }
  return (cache = structuredClone({ settings: sampleSettings, courts: sampleCourts, gallery: sampleGallery, bookings: sampleBookings(), proofs: {} }));
};
const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* full or blocked: kept in memory */ }
};
const toDataUrl = (blob: Blob) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result as string);
  reader.onerror = () => reject(new Error('Could not read that photo.'));
  reader.readAsDataURL(blob);
});
const overlaps = (b: Booking, r: SlotRange) =>
  b.status !== 'cancelled' && b.courtId === r.courtId && b.date === r.date && b.startHour < r.endHour && r.startHour < b.endHour;

const insert = (range: SlotRange, extra: Partial<Booking>): Booking => {
  const store = load();
  if (store.bookings.some((b) => overlaps(b, range))) throw new Error('Someone just took that time. Pick another.');
  const court = store.courts.find((c) => c.id === range.courtId)!;
  let amount = 0;
  for (let h = range.startHour; h < range.endHour; h += 1) amount += h >= store.settings.eveningFromHour ? court.rateEvening : court.rateDay;
  const booking: Booking = {
    ...range, id: crypto.randomUUID(), reference: `PB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`, courtName: court.name,
    status: 'pending', customerName: '', mobile: '', email: '', paymentMethod: '', note: '', amount, createdAt: new Date().toISOString(), ...extra,
  };
  store.bookings.unshift(booking);
  save();
  return booking;
};

export const mockApi: Api = {
  async getSettings() { return load().settings; },
  async saveSettings(value) { load().settings = value; save(); return value; },
  async getCourts() { return load().courts.filter((c) => c.active); },
  async getAllCourts() { return [...load().courts]; },
  async saveCourt(input, id) {
    const store = load();
    const existing = store.courts.find((c) => c.id === id);
    const court: Court = { ...input, id: existing?.id ?? crypto.randomUUID(), photoUrl: existing?.photoUrl ?? '' };
    store.courts = existing ? store.courts.map((c) => (c.id === court.id ? court : c)) : [...store.courts, court];
    save();
    return court;
  },
  async setCourtPhoto(id, photo) {
    const court = load().courts.find((c) => c.id === id)!;
    court.photoUrl = await toDataUrl(photo);
    save();
    return court;
  },
  async getTakenHours(courtId, date) {
    return load().bookings
      .filter((b) => b.courtId === courtId && b.date === date && b.status !== 'cancelled')
      .flatMap((b) => Array.from({ length: b.endHour - b.startHour }, (_, i) => b.startHour + i));
  },
  async createBooking({ consent: _consent, ...input }, proof) {
    const booking = insert(input, input);
    load().proofs[booking.id] = await toDataUrl(proof);
    save();
    return booking;
  },
  async getBookings(status, page) {
    const rows = load().bookings
      .filter((b) => (status === 'all' ? b.status !== 'blocked' : b.status === status))
      .sort((a, b) => b.date.localeCompare(a.date) || b.startHour - a.startHour);
    return { rows: rows.slice((page - 1) * 10, page * 10), total: rows.length, pages: Math.max(1, Math.ceil(rows.length / 10)) };
  },
  async setBookingStatus(id, status) {
    load().bookings = load().bookings.map((b) => (b.id === id ? { ...b, status } : b));
    save();
  },
  async getProofUrl(id) {
    const sample = load().bookings.find((b) => b.id === id && b.id.startsWith('sample-') && b.paymentMethod);
    const url = load().proofs[id] ?? (sample && sampleProof(sample));
    if (!url) throw new Error('No payment screenshot for this booking.');
    return url;
  },
  async blockTime(range, note) { insert(range, { status: 'blocked', note, amount: 0 }); },
  async getGallery() { return [...load().gallery]; },
  async addPhoto(photo, caption) {
    load().gallery.unshift({ id: crypto.randomUUID(), url: await toDataUrl(photo), caption });
    save();
  },
  async deletePhoto(id) { load().gallery = load().gallery.filter((p) => p.id !== id); save(); },
  async login(email, password) {
    if (!email || !password) throw new Error('Enter an email and password.');
    return { token: 'sample', email };
  },
};
