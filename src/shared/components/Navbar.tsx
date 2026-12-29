import { Link, NavLink } from 'react-router-dom';
import { Mark } from './art/Mark';

const link = ({ isActive }: { isActive: boolean }) =>
  `border-b-[3px] py-2 font-semibold transition-colors ${isActive ? 'border-coral' : 'border-transparent hover:border-gold'}`;

export const Navbar = ({ name }: { name: string }) => (
  <header className="sticky top-0 z-30 bg-paper">
    <nav className="wrap flex h-16 items-center gap-x-3 max-sm:px-4 sm:gap-x-8" aria-label="Main">
      <Link to="/" className="mr-auto flex min-w-0 items-center gap-2 font-display sm:gap-2.5 text-[1.05rem] uppercase leading-[0.9] sm:text-2xl">
        <Mark className="size-10 shrink-0 sm:size-12" /><span className="line-clamp-2 max-sm:w-min">{name}</span>
      </Link>
      <NavLink to="/" end className={(s) => `${link(s)} hidden sm:block`}>Home</NavLink>
      <NavLink to="/courts" className={link}>Courts</NavLink>
      <Link to="/book" className="btn btn-gold min-h-11 px-4 sm:px-6">Reserve<span className="hidden sm:inline">&nbsp;a court</span></Link>
    </nav>
  </header>
);
