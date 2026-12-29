import { useAdminSettingsViewModel } from '../viewModels/useAdminSettingsViewModel';
import { ErrorNote, Field, Loading } from '../../../shared/components/ui';
import type { Settings } from '../../../shared/models/types';
import { hourLabel } from '../../../shared/utils/format';

type TextKey = 'businessName' | 'tagline' | 'address' | 'phone' | 'email' | 'mapUrl' | 'gcashName' | 'gcashNumber' | 'mayaNumber';
const textFields: [TextKey, string, number][] = [
  ['businessName', 'Business name', 60], ['tagline', 'Tagline', 120], ['address', 'Address', 160], ['phone', 'Phone', 30],
  ['email', 'Email', 100], ['mapUrl', 'Google Maps link', 500], ['gcashName', 'GCash and Maya account name', 60],
  ['gcashNumber', 'GCash number', 20], ['mayaNumber', 'Maya number (leave empty to hide Maya)', 20],
];
const hourFields: [keyof Pick<Settings, 'openHour' | 'closeHour' | 'eveningFromHour'>, string, number, number][] = [
  ['openHour', 'Opens', 0, 23], ['closeHour', 'Closes', 1, 24], ['eveningFromHour', 'Evening rate starts', 0, 24],
];

export const SettingsForm = () => {
  const { draft, update, save, message, actionError, error } = useAdminSettingsViewModel();
  if (error) return <ErrorNote message={error} />;
  if (!draft) return <Loading />;
  return (
    <form className="max-w-2xl space-y-4" onSubmit={(e) => { e.preventDefault(); void save(); }}>
      <h1 className="text-3xl">Settings</h1>
      {textFields.map(([key, label, max]) => (
        <Field key={key} label={label}>
          <input className="input" maxLength={max} type={key === 'email' ? 'email' : key === 'mapUrl' ? 'url' : 'text'} required={key === 'businessName' || key === 'email'} value={draft[key]} onChange={(e) => update({ [key]: e.target.value })} />
        </Field>
      ))}
      <div className="grid gap-4 sm:grid-cols-3">
        {hourFields.map(([key, label, min, max]) => (
          <Field key={key} label={label}>
            <select className="input" value={draft[key]} onChange={(e) => update({ [key]: Number(e.target.value) })}>
              {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((h) => <option key={h} value={h}>{h === 24 ? 'Midnight' : hourLabel(h)}</option>)}
            </select>
          </Field>
        ))}
      </div>
      {message && <p role="status" className="bg-gold p-3 font-semibold">{message}</p>}
      {actionError && <ErrorNote message={actionError} />}
      <button className="btn btn-ink">Save settings</button>
    </form>
  );
};
