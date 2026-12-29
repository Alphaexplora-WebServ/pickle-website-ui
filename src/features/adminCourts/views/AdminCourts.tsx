import { useAdminCourtsViewModel } from '../viewModels/useAdminCourtsViewModel';
import { CourtEditor } from './CourtEditor';
import { CourtTile } from './CourtTile';
import { BlockTimeForm } from './BlockTimeForm';
import { Dialog } from '../../../shared/components/Dialog';
import { ErrorNote, Loading } from '../../../shared/components/ui';

export default function AdminCourts() {
  const vm = useAdminCourtsViewModel();
  const { dialog } = vm;
  const notice = (
    <>
      {vm.message && <p role="status" className="mb-4 rounded-xl bg-aqua p-3 font-semibold">{vm.message}</p>}
      {vm.actionError && <div className="mb-4"><ErrorNote message={vm.actionError} /></div>}
    </>
  );
  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl">Courts</h1>
        <button type="button" onClick={() => vm.open({ kind: 'add' })} className="btn btn-gold whitespace-nowrap px-5">Add a court</button>
      </div>
      {vm.isLoading && <Loading />}
      {vm.error && <ErrorNote message={vm.error} />}
      {!dialog && notice}
      {!vm.isLoading && !vm.error && vm.courts.length === 0 && <p>No courts yet. Add your first one.</p>}
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {vm.courts.map((court) => (
          <li key={court.id}><CourtTile court={court} onEdit={() => vm.open({ kind: 'edit', courtId: court.id })} onBlock={() => vm.open({ kind: 'block', courtId: court.id })} /></li>
        ))}
      </ul>
      {dialog && (
        <Dialog title={dialog.kind === 'add' ? 'Add a court' : dialog.kind === 'edit' ? `Edit ${vm.dialogCourt?.name}` : `Block time on ${vm.dialogCourt?.name}`} onClose={vm.close}>
          {notice}
          {dialog.kind === 'add' && <CourtEditor onSave={vm.save} />}
          {dialog.kind === 'edit' && vm.dialogCourt && <CourtEditor court={vm.dialogCourt} onSave={vm.save} onPhoto={vm.setPhoto} />}
          {dialog.kind === 'block' && vm.dialogCourt && <BlockTimeForm court={vm.dialogCourt} onBlock={vm.block} />}
        </Dialog>
      )}
    </div>
  );
}
