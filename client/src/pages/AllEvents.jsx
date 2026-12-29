// Converted from Stitch screen: all_events_desktop/code.html
import { Link } from 'react-router-dom';
import HeaderAuth from '../components/HeaderAuth.jsx';
import EventBrowser from '../events/EventBrowser.jsx';

export default function AllEvents() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-2 md:gap-6">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                school
              </span>
            </div>
            <span className="font-headline text-title-lg text-light-on-surface">
              PakUni Events
            </span>
          </Link>
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            <Link to="/" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5">
              Home
            </Link>
            {' '}
            <Link to="/events" className="font-label text-label-lg text-light-primary border-b-2 border-light-primary py-5">
              Events
            </Link>
            {' '}
            <Link to="/calendar" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5">
              Calendar
            </Link>
            {' '}
            <Link to="/saved" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5">
              Saved
            </Link>
            {' '}
            <Link to="/about" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5">
              About
            </Link>
            {' '}
            <Link to="/contact" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5">
              Contact
            </Link>
          </nav>
          <HeaderAuth />
        </div>
      </header>
      <EventBrowser />
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-6 px-6 text-center font-body text-body-sm">
        PakUni Events · Lahore · Islamabad · Karachi · Rawalpindi · Faisalabad · Multan · Peshawar
      </footer>
    </div>
  );
}
