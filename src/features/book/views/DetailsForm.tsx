import { Link } from 'react-router-dom';
import type { BookViewModel } from '../viewModels/useBookViewModel';
import type { PaymentMethod } from '../../../shared/models/types';
import { ErrorNote, Field } from '../../../shared/components/ui';
import { peso } from '../../../shared/utils/format';

export const DetailsForm = ({ vm }: { vm: BookViewModel }) => {
  const { form, settings, total, proof } = vm;
  const payTo = form.paymentMethod === 'maya' ? settings?.mayaNumber : settings?.gcashNumber;
  return (
    <form onSubmit={(e) => { e.preventDefault(); void vm.submit(); }} className="space-y-5 rounded-2xl bg-white p-5 text-ink md:p-8 [&_:focus-visible]:outline-navy">
      <Field label="Name">
        <input className="input" required minLength={2} maxLength={80} autoComplete="name" value={form.customerName} onChange={(e) => vm.updateForm({ customerName: e.target.value })} />
      </Field>
      <Field label="Mobile number">
        <input className="input" required type="tel" inputMode="tel" autoComplete="tel" placeholder="0917 123 4567" pattern="(09|\+639)[0-9 \-]{9,13}" value={form.mobile} onChange={(e) => vm.updateForm({ mobile: e.target.value })} />
      </Field>
      <Field label="Email (optional)">
        <input className="input" type="email" autoComplete="email" value={form.email} onChange={(e) => vm.updateForm({ email: e.target.value })} />
      </Field>
      {settings?.mayaNumber && (
        <Field label="Pay with">
          <select className="input" value={form.paymentMethod} onChange={(e) => vm.updateForm({ paymentMethod: e.target.value as PaymentMethod })}>
            <option value="gcash">GCash</option>
            <option value="maya">Maya</option>
          </select>
        </Field>
      )}
      <p className="rounded-2xl border-2 border-dashed border-gold p-4">
        Send <strong>{peso(total)}</strong> to <strong>{payTo}</strong> ({settings?.gcashName}) on {form.paymentMethod === 'maya' ? 'Maya' : 'GCash'}.
      </p>
      <Field label="Payment screenshot" hint={proof ? `Attached: ${proof.name}` : undefined}>
        <input className="input" type="file" accept="image/jpeg,image/png,image/webp" required={!proof} onChange={(e) => vm.setProof(e.target.files?.[0] ?? null)} />
      </Field>
      <label className="flex gap-3">
        <input type="checkbox" required className="mt-1 size-5 shrink-0 accent-green" checked={form.consent} onChange={(e) => vm.updateForm({ consent: e.target.checked })} />
        <span>I agree to the use of my details for this booking, as described in the <Link to="/privacy" target="_blank" className="underline">Privacy Notice</Link>.</span>
      </label>
      {vm.submitError && <ErrorNote message={vm.submitError} />}
      <button type="submit" className="btn btn-gold w-full" disabled={vm.isSending}>{vm.isSending ? 'Sending booking…' : 'Send booking'}</button>
    </form>
  );
};
