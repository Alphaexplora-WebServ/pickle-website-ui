import { Link } from 'react-router-dom';
import { Mark } from './art/Mark';

export const AdminHeader = ({ onSignOut }: { onSignOut: () => void }) => (
  <header className="flex items-center gap-3 border-b border-line bg-white px-5 py-3">
    <Mark className="size-10" />
    <p className="mr-auto font-display text-lg uppercase">Admin</p>
    <Link to="/" className="font-semibold underline">View website</Link>
    <button type="button" className="btn btn-line" onClick={onSignOut}>Sign out</button>
  </header>
);
