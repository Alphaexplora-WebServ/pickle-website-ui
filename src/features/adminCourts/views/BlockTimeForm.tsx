import { useState } from 'react';
import { Field } from '../../../shared/components/ui';
import type { Court, SlotRange } from '../../../shared/models/types';
import { hourLabel, manilaNow } from '../../../shared/utils/format';

const hours = Array.from({ length: 25 }, (_, i) => i);

export const BlockTimeForm = ({ court, onBlock }: { court: Court; onBlock: (range: SlotRange, note: string) => Promise<boolean> }) => {
  const [range, setRange] = useState<SlotRange>({ courtId: court.id, date: manilaNow().date, startHour: 8, endHour: 9 });
  const [note, setNote] = useState('');
  const set = (patch: Partial<SlotRange>) => setRange((r) => ({ ...r, ...patch }));
  return (
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); void onBlock(range, note); }}>
      <p className="sm:col-span-2">Use this for walk-ins or maintenance. Customers will see the time as taken.</p>
      <div className="sm:col-span-2"><Field label="Date"><input type="date" className="input" required value={range.date} onChange={(e) => set({ date: e.target.value })} /></Field></div>
      <Field label="From"><select className="input" value={range.startHour} onChange={(e) => set({ startHour: Number(e.target.value) })}>{hours.slice(0, 24).map((h) => <option key={h} value={h}>{hourLabel(h)}</option>)}</select></Field>
      <Field label="To"><select className="input" value={range.endHour} onChange={(e) => set({ endHour: Number(e.target.value) })}>{hours.slice(1).map((h) => <option key={h} value={h}>{hourLabel(h)}</option>)}</select></Field>
      <div className="sm:col-span-2"><Field label="Note (only admins see this)"><input className="input" maxLength={80} value={note} onChange={(e) => setNote(e.target.value)} /></Field></div>
      <button className="btn btn-ink sm:justify-self-start">Block time</button>
    </form>
  );
};
