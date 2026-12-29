import { useState } from 'react';
import { emptyCourt } from '../viewModels/useAdminCourtsViewModel';
import { Field } from '../../../shared/components/ui';
import type { Court, CourtInput } from '../../../shared/models/types';

interface Props { court?: Court; onSave: (input: CourtInput, court?: Court) => Promise<boolean>; onPhoto?: (court: Court, file: File) => void }

export const CourtEditor = ({ court, onSave, onPhoto }: Props) => {
  const initial: CourtInput = court
    ? { name: court.name, description: court.description, surface: court.surface, indoor: court.indoor, rateDay: court.rateDay, rateEvening: court.rateEvening, active: court.active }
    : emptyCourt;
  const [draft, setDraft] = useState(initial);
  const set = (patch: Partial<CourtInput>) => setDraft((d) => ({ ...d, ...patch }));

  return (
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); void onSave(draft, court); }}>
      <Field label="Name"><input className="input" required maxLength={40} value={draft.name} onChange={(e) => set({ name: e.target.value })} /></Field>
      <Field label="Surface"><input className="input" maxLength={60} value={draft.surface} onChange={(e) => set({ surface: e.target.value })} /></Field>
      <div className="sm:col-span-2"><Field label="Description"><textarea className="input" maxLength={200} value={draft.description} onChange={(e) => set({ description: e.target.value })} /></Field></div>
      <Field label="Daytime rate per hour (₱)"><input className="input" type="number" required min={0} max={100000} step={1} value={draft.rateDay} onChange={(e) => set({ rateDay: Number(e.target.value) })} /></Field>
      <Field label="Evening rate per hour (₱)"><input className="input" type="number" required min={0} max={100000} step={1} value={draft.rateEvening} onChange={(e) => set({ rateEvening: Number(e.target.value) })} /></Field>
      <label className="flex items-center gap-2"><input type="checkbox" className="size-5 accent-green" checked={draft.indoor} onChange={(e) => set({ indoor: e.target.checked })} />Indoor court</label>
      <label className="flex items-center gap-2"><input type="checkbox" className="size-5 accent-green" checked={draft.active} onChange={(e) => set({ active: e.target.checked })} />Open for booking</label>
      {court && onPhoto && (
        <div className="sm:col-span-2">
          <Field label={court.photoUrl ? 'Replace photo' : 'Add photo'}>
            <input className="input" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => { const file = e.target.files?.[0]; if (file) onPhoto(court, file); e.target.value = ''; }} />
          </Field>
        </div>
      )}
      <button className="btn btn-ink sm:col-span-2 sm:justify-self-start">{court ? 'Save court' : 'Add court'}</button>
    </form>
  );
};
