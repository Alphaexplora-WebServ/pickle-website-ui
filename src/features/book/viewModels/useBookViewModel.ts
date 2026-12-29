import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { errorMessage, useAsync } from '../../../shared/hooks/useAsync';
import { apiService } from '../../../shared/models/apiService';
import type { BookingReceipt, Court, PaymentMethod } from '../../../shared/models/types';
import { addDays, manilaNow } from '../../../shared/utils/format';
import { compressImage } from '../../../shared/utils/image';

/** idle: no time picked yet. open: free for the chosen hours. */
export type CourtState = 'idle' | 'open' | 'taken' | 'yours';

export type Menu = 'date' | 'time';

const MAX_DAYS_AHEAD = 60;
const DAYS_IN_ROW = 7;

export const useBookViewModel = () => {
  const [params] = useSearchParams();
  const today = manilaNow();
  const base = useAsync(() => Promise.all([apiService.getCourts(), apiService.getSettings()]), []);
  const courts = base.data?.[0] ?? [];
  const settings = base.data?.[1] ?? null;

  const [chosenCourt, setChosenCourt] = useState(params.get('court') ?? '');
  const [menu, setMenu] = useState<Menu | null>(null);
  const [wantsToPay, setWantsToPay] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const [date, setDateValue] = useState(today.date);
  const [dateDraft, setDateDraft] = useState(today.date);
  const [rowStart, setRowStart] = useState(today.date);
  const [hours, setHours] = useState<number[]>([]);
  const [form, setForm] = useState({ customerName: '', mobile: '', email: '', paymentMethod: 'gcash' as PaymentMethod, consent: false });
  const [proof, setProof] = useState<File | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const maxDate = addDays(today.date, MAX_DAYS_AHEAD);
  const firstDay = rowStart < today.date ? today.date : rowStart;
  const days = Array.from({ length: DAYS_IN_ROW }, (_, i) => addDays(firstDay, i));

  /** A date outside the row moves the row, so the chosen day is always one of the buttons. */
  const setDate = (value: string) => {
    setDateDraft(value);
    if (value === date) return;
    setDateValue(value);
    setHours([]);
    if (days.includes(value)) return;
    const lastStart = addDays(maxDate, 1 - DAYS_IN_ROW);
    const centered = addDays(value, -3);
    setRowStart(centered < today.date ? today.date : centered > lastStart ? lastStart : centered);
  };

  /** While a date is being typed it passes through half-finished values, so only a bookable one counts. */
  const typeDate = (value: string) => {
    if (value >= today.date && value <= maxDate) setDate(value);
    else setDateDraft(value);
  };

  const courtIds = courts.map((c) => c.id).join();
  const taken = useAsync<Record<string, number[]>>(
    async () => Object.fromEntries(await Promise.all(courts.map(async (c) => [c.id, await apiService.getTakenHours(c.id, date)] as const))),
    [courtIds, date]);

  const isFree = (id: string, hour: number) => !taken.data?.[id]?.includes(hour);
  const rateAt = (c: Court, hour: number) => (hour >= (settings?.eveningFromHour ?? 24) ? c.rateEvening : c.rateDay);

  const slots = settings
    ? Array.from({ length: settings.closeHour - settings.openHour }, (_, i) => {
        const hour = settings.openHour + i;
        const past = date < today.date || (date === today.date && hour <= today.hour);
        const openCourts = past ? 0 : courts.filter((c) => isFree(c.id, hour)).length;
        return {
          hour,
          note: past ? 'Past' : openCourts === 0 ? 'Full' : `${openCourts} ${openCourts === 1 ? 'court' : 'courts'}`,
          unavailable: openCourts === 0,
          selected: hours.includes(hour),
        };
      })
    : [];

  /** Every court with its state for the chosen hours. */
  const plan = courts.map((c) => {
    const free = hours.every((h) => isFree(c.id, h));
    const state: CourtState = !free ? 'taken' : c.id === chosenCourt ? 'yours' : hours.length ? 'open' : 'idle';
    return { court: c, state, price: hours.reduce((sum, h) => sum + rateAt(c, h), 0) };
  });
  const picked = plan.find((p) => p.state === 'yours');
  const court = picked?.court;
  const openCount = plan.filter((p) => p.state !== 'taken').length;
  const isReady = Boolean(court && hours.length);
  const hint = hours.length === 0 ? 'Pick a time to see which courts are open.'
    : openCount === 0 ? 'No single court is free for all those hours. Try fewer hours or another time.'
    : court ? `${court.name} is yours to reserve. Continue to payment.`
    : chosenCourt ? 'That court is taken at this time. Pick one of the lit courts.'
    : `${openCount} ${openCount === 1 ? 'court is' : 'courts are'} open. Tap a lit court.`;

  // Payment closes again once the time or court it was for is gone, such as a court someone else just took.
  const isPaying = wantsToPay && isReady;
  useEffect(() => {
    if (!wantsToPay) return;
    if (isReady) document.getElementById('your-details')?.focus({ preventScroll: true });
    else setWantsToPay(false);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    (isReady ? document.getElementById('your-details') : panelRef.current)?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  }, [wantsToPay, isReady]);

  const showMenu = (next: Menu | null, focus: Menu) => {
    setMenu(next);
    document.getElementById(`${focus}-menu`)?.focus();
  };

  /** Hours stay in one unbroken block. */
  const toggleHour = (hour: number) => {
    setSubmitError(null);
    setHours((current) => {
      if (current.includes(hour)) return hour === current[0] ? current.slice(1) : current.filter((h) => h < hour);
      if (current.length && (hour === current[0] - 1 || hour === current[current.length - 1] + 1)) return [...current, hour].sort((a, b) => a - b);
      return [hour];
    });
  };

  const total = picked?.price ?? 0;

  const submit = async () => {
    if (hours.length === 0) return setSubmitError('Pick at least one hour.');
    if (!court) return setSubmitError('Pick an open court.');
    if (!proof) return setSubmitError('Attach a screenshot of your payment.');
    setIsSending(true);
    setSubmitError(null);
    try {
      const image = await compressImage(proof);
      setReceipt(await apiService.createBooking(
        { courtId: court.id, date, startHour: hours[0], endHour: hours[hours.length - 1] + 1, ...form }, image));
      window.scrollTo(0, 0);
    } catch (error) {
      setSubmitError(errorMessage(error));
      taken.reload();
    } finally {
      setIsSending(false);
    }
  };

  return {
    courts, court, settings, date, hours, slots, plan, hint, isReady, total, form, proof, receipt, isSending, submitError,
    days, menu, isPaying, panelRef,
    toggleMenu: (value: Menu) => setMenu((current) => (current === value ? null : value)),
    /** Picking a day closes the date and opens the times for it. */
    pickDay: (value: string) => { setDate(value); showMenu('time', 'time'); },
    finishTime: () => showMenu(null, 'time'),
    continueToPayment: () => { setMenu(null); setWantsToPay(true); },
    minDate: today.date,
    maxDate,
    showsToday: days.includes(today.date),
    goToToday: () => { setRowStart(today.date); setDate(today.date); },
    isLoading: base.isLoading,
    loadError: base.error ?? taken.error,
    isLoadingSlots: taken.isLoading,
    selectCourt: (id: string) => { setSubmitError(null); setMenu(hours.length ? null : 'time'); setChosenCourt((current) => (current === id ? '' : id)); },
    startOver: () => { setMenu(null); setWantsToPay(false); setHours([]); setChosenCourt(''); setSubmitError(null); },
    setDate,
    dateDraft,
    typeDate,
    finishTyping: () => setDateDraft(date),
    toggleHour,
    updateForm: (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch })),
    setProof,
    submit,
  };
};

export type BookViewModel = ReturnType<typeof useBookViewModel>;
