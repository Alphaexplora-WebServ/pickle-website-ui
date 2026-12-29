import type { ReactNode } from 'react';

export const Loading = () => <p role="status" className="wrap py-16 text-ink/70">Loading…</p>;

export const ErrorNote = ({ message, onRetry }: { message: string; onRetry?: () => void }) => (
  <div role="alert" className="rounded-md border border-red-700/40 bg-red-50 p-4 text-red-900">
    {message}
    {onRetry && <button type="button" onClick={onRetry} className="ml-3 font-semibold underline">Try again</button>}
  </div>
);

export const Field = ({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) => (
  <label className="block">
    <span className="mb-1 block font-semibold">{label}</span>
    {children}
    {hint && <span className="mt-1 block text-sm text-ink/65">{hint}</span>}
  </label>
);

export const Pager = ({ page, pages, onPage }: { page: number; pages: number; onPage: (page: number) => void }) => (
  <div className="mt-4 flex items-center justify-between gap-3">
    <button type="button" className="btn btn-line" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</button>
    <span>Page {page} of {pages}</span>
    <button type="button" className="btn btn-line" disabled={page >= pages} onClick={() => onPage(page + 1)}>Next</button>
  </div>
);
