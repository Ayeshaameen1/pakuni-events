import { Link, NavLink } from 'react-router-dom';
import HeaderAuth from './HeaderAuth.jsx';

const LINKS = [['/', 'Home'], ['/events', 'Events'], ['/calendar', 'Calendar'], ['/saved', 'Saved'], ['/history', 'My Registrations']];

// Header + footer for the pages added in Sprint 2 (same look as the Stitch screens)
export default function PageShell({ title, subtitle, action, children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-2 md:gap-6">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">school</span>
            </span>
            <span className="font-headline text-title-lg text-light-on-surface">PakUni Events</span>
          </Link>
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {LINKS.map(([to, name]) => (
              <NavLink key={to} to={to} end className={({ isActive }) => `font-label text-label-lg py-5 ${isActive ? 'text-light-primary border-b-2 border-light-primary' : 'text-light-on-surface-variant hover:text-light-primary'}`}>{name}</NavLink>
            ))}
          </nav>
          <HeaderAuth />
        </div>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">{title}</h1>
            {subtitle && <p className="font-body text-body-md text-light-on-surface-variant">{subtitle}</p>}
          </div>
          {action}
        </div>
        {children}
      </main>
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-6 px-6 text-center font-body text-body-sm">
        PakUni Events · Demo event listings for testing
      </footer>
    </div>
  );
}
