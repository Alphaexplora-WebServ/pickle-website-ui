export interface Settings {
  businessName: string; tagline: string; address: string; phone: string; email: string; mapUrl: string;
  openHour: number; closeHour: number; eveningFromHour: number;
  gcashName: string; gcashNumber: string; mayaNumber: string;
}

export interface CourtInput {
  name: string; description: string; surface: string; indoor: boolean;
  rateDay: number; rateEvening: number; active: boolean;
}

export interface Court extends CourtInput { id: string; photoUrl: string }

export interface GalleryPhoto { id: string; url: string; caption: string }

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'blocked';
export type PaymentMethod = 'gcash' | 'maya';

export interface SlotRange { courtId: string; date: string; startHour: number; endHour: number }

export interface BookingInput extends SlotRange {
  customerName: string; mobile: string; email: string; paymentMethod: PaymentMethod; consent: boolean;
}

export interface BookingReceipt {
  reference: string; courtName: string; date: string; startHour: number; endHour: number; amount: number; status: BookingStatus;
}

export interface Booking extends BookingReceipt {
  id: string; courtId: string; customerName: string; mobile: string; email: string; paymentMethod: string; note: string; createdAt: string;
}

export interface Page<T> { rows: T[]; total: number; pages: number }

export interface Api {
  getSettings(): Promise<Settings>;
  saveSettings(value: Settings): Promise<Settings>;
  getCourts(): Promise<Court[]>;
  getAllCourts(): Promise<Court[]>;
  saveCourt(input: CourtInput, id?: string): Promise<Court>;
  setCourtPhoto(id: string, photo: Blob): Promise<Court>;
  getTakenHours(courtId: string, date: string): Promise<number[]>;
  createBooking(input: BookingInput, proof: Blob): Promise<BookingReceipt>;
  getBookings(status: BookingStatus | 'all', page: number): Promise<Page<Booking>>;
  setBookingStatus(id: string, status: 'confirmed' | 'cancelled'): Promise<void>;
  getProofUrl(id: string): Promise<string>;
  blockTime(range: SlotRange, note: string): Promise<void>;
  getGallery(): Promise<GalleryPhoto[]>;
  addPhoto(photo: Blob, caption: string): Promise<void>;
  deletePhoto(id: string): Promise<void>;
  login(email: string, password: string): Promise<{ token: string; email: string }>;
}
