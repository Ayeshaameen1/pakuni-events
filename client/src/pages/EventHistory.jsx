// Converted from Stitch screen: event_history_desktop/code.html
import { Link } from 'react-router-dom';
import HistoryList from '../events/HistoryList.jsx';

export default function EventHistory() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md">
                school
              </span>
            </div>
            <span className="font-headline text-title-lg">
              PakUni Events
            </span>
          </Link>
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            <Link to="/" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5">
              Home
            </Link>
            {' '}
            <Link to="/events" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5">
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
          <Link to="/profile" className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md">
            My Profile
          </Link>
        </div>
      </header>
      <HistoryList />
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-6 px-6 text-center font-body text-body-sm">
        PakUni Events · Powered by `vw_student_registration_history`
      </footer>
    </div>
  );
}
