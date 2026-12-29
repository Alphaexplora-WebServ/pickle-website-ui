import { NavLink } from 'react-router-dom';

const items = [['/admin', 'Bookings'], ['/admin/courts', 'Courts'], ['/admin/gallery', 'Gallery'], ['/admin/settings', 'Settings']] as const;

export const AdminSidebar = () => (
  <nav aria-label="Admin" className="on-dark flex gap-1 overflow-x-auto bg-ink p-2 md:w-52 md:shrink-0 md:flex-col md:p-4">
    {items.map(([to, label]) => (
      <NavLink key={to} to={to} end={to === '/admin'} className={({ isActive }) => `rounded-md px-4 py-2 font-semibold ${isActive ? 'bg-aqua text-ink' : 'text-white hover:bg-white/10'}`}>
        {label}
      </NavLink>
    ))}
  </nav>
);
