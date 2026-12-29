export const peso = (value: number) => `₱${value.toLocaleString('en-PH')}`;

export const hourLabel = (hour: number) => {
  const h = hour % 24;
  return `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? 'AM' : 'PM'}`;
};
/** One bookable hour, short enough for a button: 6AM - 7AM. */
export const slotLabel = (hour: number) => [hour, hour + 1].map((h) => hourLabel(h).replace(' ', '')).join(' - ');
export const timeRange = (start: number, end: number) => `${hourLabel(start)} to ${hourLabel(end)}`;

export const dateLabel = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-PH', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** Today and the current hour in Philippine time. */
export const manilaNow = () => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Manila', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour) };
};
export const addDays = (date: string, days: number) => {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

/** Short parts of a date for a row of day buttons. */
export const dayParts = (date: string) => {
  const d = new Date(`${date}T00:00:00Z`);
  const part = (options: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-PH', { ...options, timeZone: 'UTC' });
  return { weekday: part({ weekday: 'short' }), month: part({ month: 'short' }), day: d.getUTCDate() };
};
