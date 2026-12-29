import { brandPhoto } from '../../utils/photo';
import { addDays, dateLabel, manilaNow, peso, timeRange } from '../../utils/format';
import type { Booking, BookingStatus, Court, GalleryPhoto, Settings } from '../types';

export const sampleSettings: Settings = {
  businessName: 'Rally Place', tagline: 'Serve. Rally. Repeat.',
  address: 'Street, Barangay, City', phone: '0900 000 0000', email: 'hello@example.com', mapUrl: '',
  openHour: 6, closeHour: 22, eveningFromHour: 17,
  gcashName: 'Account name', gcashNumber: '0900 000 0000', mayaNumber: '',
};

export const sampleCourts: Court[] = [
  { id: '11111111-1111-4111-8111-111111111111', name: 'Court 1', description: 'The first court as you walk in.', surface: 'Acrylic hard court', indoor: true, photoUrl: brandPhoto('court1'), rateDay: 250, rateEvening: 350, active: true },
  { id: '22222222-2222-4222-8222-222222222222', name: 'Court 2', description: 'Centre court, right under the Rally Place sign.', surface: 'Acrylic hard court', indoor: true, photoUrl: brandPhoto('court2'), rateDay: 200, rateEvening: 300, active: true },
  { id: '33333333-3333-4333-8333-333333333333', name: 'Court 3', description: 'The quiet side, next to the lounge.', surface: 'Acrylic hard court', indoor: true, photoUrl: brandPhoto('court3'), rateDay: 200, rateEvening: 300, active: true },
];

export const sampleGallery: GalleryPhoto[] = [];

/** Made-up people and numbers. Days count from today, so the list always looks current. */
const rows: [day: number, court: number, start: number, end: number, status: BookingStatus, name: string][] = [
  [-3, 0, 17, 19, 'confirmed', 'Mika Santos'], [-2, 1, 7, 8, 'confirmed', 'Paolo Reyes'], [-2, 2, 18, 20, 'cancelled', 'Trisha Lim'],
  [-1, 0, 6, 8, 'confirmed', 'Ramon Villanueva'], [-1, 1, 19, 21, 'confirmed', 'Bea Navarro'],
  [0, 0, 17, 19, 'confirmed', 'Carlo Mendoza'], [0, 1, 18, 20, 'pending', 'Anna Dizon'], [0, 2, 20, 22, 'pending', 'Jio Fernandez'],
  [1, 0, 7, 9, 'pending', 'Liza Aquino'], [1, 1, 12, 14, 'blocked', 'Net repair'], [1, 2, 17, 18, 'confirmed', 'Miguel Torres'],
  [2, 0, 18, 20, 'pending', 'Kyla Ramos'], [2, 1, 16, 18, 'confirmed', 'Dennis Go'], [3, 2, 8, 10, 'cancelled', 'Patricia Uy'],
  [4, 0, 7, 10, 'blocked', 'Saturday open play'], [4, 1, 19, 22, 'confirmed', 'Hana Castillo'], [5, 2, 15, 17, 'pending', 'Marco Salazar'], [6, 0, 20, 21, 'pending', 'Ella Bautista'],
];

export const sampleBookings = (): Booking[] => {
  const today = manilaNow().date;
  return rows.map(([day, index, startHour, endHour, status, name], i) => {
    const court = sampleCourts[index];
    const isBlock = status === 'blocked';
    const amount = Array.from({ length: endHour - startHour }, (_, h) => (startHour + h >= sampleSettings.eveningFromHour ? court.rateEvening : court.rateDay)).reduce((a, b) => a + b, 0);
    return {
      id: `sample-${i + 1}`, reference: `SAMPLE-${String(i + 1).padStart(3, '0')}`, courtId: court.id, courtName: court.name, date: addDays(today, day), startHour, endHour, status,
      amount: isBlock ? 0 : amount, customerName: isBlock ? '' : name, note: isBlock ? name : '', mobile: isBlock ? '' : `0900 000 00${String(i + 1).padStart(2, '0')}`,
      email: '', paymentMethod: isBlock ? '' : i % 3 === 0 ? 'maya' : 'gcash', createdAt: new Date().toISOString(),
    };
  });
};

/** A plain card in place of a real payment screenshot. */
export const sampleProof = (b: Booking) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 480" font-family="sans-serif" fill="#244151" text-anchor="middle"><rect width="360" height="480" fill="#d9ffff"/><rect x="24" y="24" width="312" height="432" rx="20" fill="#fff"/><text x="180" y="110" font-size="20" font-weight="700">SAMPLE ONLY</text><text x="180" y="140" font-size="15">The payment screenshot shows here</text><text x="180" y="245" font-size="52" font-weight="900">${peso(b.amount)}</text><text x="180" y="310" font-size="17">${b.reference}</text><text x="180" y="338" font-size="17">${dateLabel(b.date)}</text><text x="180" y="366" font-size="17">${timeRange(b.startHour, b.endHour)}</text></svg>`)}`;
