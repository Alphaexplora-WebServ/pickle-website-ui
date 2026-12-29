import { useAdminBookingsViewModel } from '../viewModels/useAdminBookingsViewModel';
import { ProofDialog } from './ProofDialog';
import { RowActions, type RowAction } from './RowActions';
import { ErrorNote, Loading, Pager } from '../../../shared/components/ui';
import type { Booking, BookingStatus } from '../../../shared/models/types';
import { dateLabel, peso, timeRange } from '../../../shared/utils/format';

const filters: (BookingStatus | 'all')[] = ['all', 'pending', 'confirmed', 'cancelled', 'blocked'];
const labels = { all: 'All', pending: 'Pending', confirmed: 'Confirmed', cancelled: 'Cancelled', blocked: 'Blocked' };
const badge = { pending: 'bg-gold', confirmed: 'bg-green text-paper', cancelled: 'bg-line', blocked: 'bg-ink text-white' };

const actionsFor = (vm: ReturnType<typeof useAdminBookingsViewModel>, b: Booking): RowAction[] => {
  const isBlock = b.status === 'blocked';
  const actions: RowAction[] = [];
  if (b.status === 'pending') actions.push({ label: 'Confirm booking', onSelect: () => void vm.change(b, 'confirmed') });
  if (b.paymentMethod) actions.push({ label: 'View payment', onSelect: () => void vm.showProof(b) });
  if (b.status !== 'cancelled') actions.push({
    label: isBlock ? 'Unblock time' : 'Cancel booking', danger: !isBlock,
    onSelect: () => { if (window.confirm(isBlock ? 'Reopen this time?' : `Cancel booking ${b.reference}? This cannot be undone.`)) void vm.change(b, 'cancelled'); },
  });
  return actions;
};

export const BookingsTable = () => {
  const vm = useAdminBookingsViewModel();
  return (
    <section>
      <h1 className="text-3xl">Bookings</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={vm.status === f} onClick={() => vm.filter(f)} className={`btn ${vm.status === f ? 'btn-ink' : 'btn-line'}`}>{labels[f]}</button>
        ))}
      </div>
      {vm.error && <div className="mt-4"><ErrorNote message={vm.error} onRetry={vm.reload} /></div>}
      {vm.actionError && <div className="mt-4"><ErrorNote message={vm.actionError} /></div>}
      {vm.isLoading ? <Loading /> : vm.rows.length === 0 ? <p className="mt-6">No bookings here yet.</p> : (
        <div className="mt-4 overflow-x-auto rounded-2xl bg-white">
          <table className="w-full min-w-[40rem] text-left">
            <thead><tr className="border-b-2 border-ink">{['When', 'Court', 'Customer', 'Amount', 'Status'].map((h) => <th key={h} className="p-3">{h}</th>)}<th className="sticky right-0 w-14 bg-white p-3"><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {vm.rows.map((b) => (
                <tr key={b.id} className="border-b border-line align-top">
                  <td className="whitespace-nowrap p-3">{dateLabel(b.date)}<br />{timeRange(b.startHour, b.endHour)}</td>
                  <td className="whitespace-nowrap p-3">{b.courtName}</td>
                  <td className="p-3">{b.status === 'blocked' || (!b.customerName && b.note) ? b.note || 'Blocked' : <>{b.customerName}<br /><span className="whitespace-nowrap">{b.mobile}</span><br /><span className="text-sm text-ink/65">{b.reference}</span></>}</td>
                  <td className="p-3">{peso(b.amount)}</td>
                  <td className="p-3"><span className={`rounded-full px-3 py-1 text-sm font-bold ${badge[b.status]}`}>{labels[b.status]}</span></td>
                  <td className="sticky right-0 bg-white p-1.5 text-right"><RowActions label={`Actions for ${b.status === 'blocked' ? b.note || 'blocked time' : b.reference}`} actions={actionsFor(vm, b)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pager page={vm.page} pages={vm.pages} onPage={vm.setPage} />
      {vm.proof && <ProofDialog {...vm.proof} onClose={vm.closeProof} />}
    </section>
  );
};
