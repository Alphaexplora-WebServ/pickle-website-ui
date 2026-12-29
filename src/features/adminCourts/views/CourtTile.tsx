import type { Court } from '../../../shared/models/types';
import { CourtArt } from '../../../shared/components/CourtArt';
import { photoSrcSet } from '../../../shared/utils/photo';
import { peso } from '../../../shared/utils/format';

export const CourtTile = ({ court, onEdit, onBlock }: { court: Court; onEdit: () => void; onBlock: () => void }) => (
  <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white">
    <div className="relative">
      {court.photoUrl
        ? <img src={court.photoUrl} srcSet={photoSrcSet(court.photoUrl)} sizes="(min-width: 1280px) 30vw, (min-width: 640px) 50vw, 100vw" alt="" loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
        : <CourtArt className="aspect-[3/2] w-full" label={`${court.name}, no photo yet`} />}
      <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-sm font-bold ${court.active ? 'bg-green text-paper' : 'bg-paper text-ink'}`}>{court.active ? 'Open for booking' : 'Hidden'}</span>
    </div>
    <div className="flex flex-1 flex-col p-5">
      <h2 className="text-2xl">{court.name}</h2>
      <p className="mt-2 text-ink/75">{[court.indoor ? 'Indoor' : 'Open air', court.surface].filter(Boolean).join(', ')}</p>
      <dl className="mb-5 mt-4 grid grid-cols-2 gap-3 border-t-2 border-mist pt-4">
        <div><dt className="text-sm text-ink/75">Daytime</dt><dd className="font-display text-2xl">{peso(court.rateDay)}</dd></div>
        <div><dt className="text-sm text-ink/75">Evening</dt><dd className="font-display text-2xl">{peso(court.rateEvening)}</dd></div>
      </dl>
      <div className="mt-auto flex flex-wrap gap-2">
        <button type="button" onClick={onEdit} className="btn btn-ink min-h-11 flex-1 px-4">Edit<span className="sr-only"> {court.name}</span></button>
        {court.active && <button type="button" onClick={onBlock} className="btn btn-line min-h-11 flex-1 whitespace-nowrap px-4">Block time<span className="sr-only"> on {court.name}</span></button>}
      </div>
    </div>
  </article>
);
