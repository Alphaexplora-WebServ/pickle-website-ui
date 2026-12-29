import { useState } from 'react';
import { useAdminGalleryViewModel } from '../viewModels/useAdminGalleryViewModel';
import { ErrorNote, Field, Loading } from '../../../shared/components/ui';

export const PhotoManager = () => {
  const vm = useAdminGalleryViewModel();
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState('');
  return (
    <section className="max-w-3xl">
      <h1 className="text-3xl">Gallery</h1>
      <p className="mt-1">The home page shows the 6 newest photos.</p>
      <form className="mt-4 space-y-4 rounded-2xl bg-white p-5" onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (file && (await vm.add(file, caption))) { setFile(null); setCaption(''); form.reset(); }
      }}>
        <Field label="Photo"><input className="input" type="file" required accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} /></Field>
        <Field label="Caption (optional)"><input className="input" maxLength={120} value={caption} onChange={(e) => setCaption(e.target.value)} /></Field>
        <button className="btn btn-ink" disabled={vm.isSaving}>{vm.isSaving ? 'Saving…' : 'Add photo'}</button>
      </form>
      {(vm.error || vm.actionError) && <div className="mt-4"><ErrorNote message={(vm.error ?? vm.actionError)!} /></div>}
      {vm.isLoading && <Loading />}
      {!vm.isLoading && vm.photos.length === 0 && <p className="mt-4">No photos yet. Add the first one above.</p>}
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {vm.photos.map((photo) => (
          <li key={photo.id} className="bg-white p-2">
            <img src={photo.url} alt={photo.caption || 'Gallery photo'} className="aspect-[4/3] w-full object-cover" />
            <p className="truncate py-1">{photo.caption}</p>
            <button type="button" className="btn btn-line w-full" onClick={() => { if (window.confirm('Delete this photo?')) void vm.remove(photo.id); }}>Delete photo</button>
          </li>
        ))}
      </ul>
    </section>
  );
};
