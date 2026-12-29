// Converted from Stitch screen: my_profile_desktop/code.html
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../auth/api.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';
import { useApi } from '../events/api.js';
import { formatDate } from '../events/format.js';

export default function MyProfile({ user }) {
  const navigate = useNavigate();
  const { notice, run, info } = useSubmit();
  const { data: mine } = useApi('my/registrations');
  const upcoming = mine?.events.filter((e) => e.status !== 'completed').reverse().slice(0, 4) || [];
  const signOut = () => run(async () => {
    await api('logout', {});
    navigate('/sign-in');
  });

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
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
          <div className="flex items-center gap-3 shrink-0">
            <Link to="/profile" className="flex items-center gap-2 px-3 py-1.5 rounded bg-light-surface-variant text-light-primary font-label text-label-md">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">account_circle</span>
              {' '}
              <span>{user.fullName}</span>
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-5 shadow-sm">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-display-lg text-light-primary" aria-hidden="true">account_circle</span>
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-title-lg text-light-on-surface">{user.fullName}</h1>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {[user.department, user.university].filter(Boolean).join(' · ') || user.role}
              </p>
              <span className="inline-flex w-fit items-center gap-1 px-2.5 py-0.5 rounded-sm bg-light-surface-variant text-light-primary font-label text-label-sm">
                <span className="material-symbols-outlined text-label-md">
                  verified
                </span>
                {' '}
                <span>
                  {user.role === 'organizer' ? 'Verified Organizer' : 'Verified Student'}
                </span>
              </span>
            </div>
          </div>
          <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Student ID
              </span>
              {' '}
              <span className="font-mono text-mono-md text-light-on-surface">
                {user.studentId || '—'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">
                City
              </span>
              {' '}
              <span className="font-body text-body-sm text-light-on-surface">{user.city || '—'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Registered Events
              </span>
              {' '}
              <span className="font-label text-label-md text-light-primary tabular-nums">
                {mine ? mine.events.length : '…'} Passes
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2 pt-2">
            <Link to="/history" className="w-full py-2.5 px-4 rounded bg-light-surface-container-low border border-light-outline-variant text-center font-label text-label-md text-light-on-surface hover:bg-light-surface-container">
              View Event History
            </Link>
            {' '}
            <button type="button" onClick={signOut} className="w-full py-2.5 px-4 rounded border border-light-error text-center font-label text-label-md text-light-error hover:bg-light-error-container">Sign Out</button>
          </div>
        </aside>
        <section className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Account Details
              </h2>
              <span className="font-label text-label-sm text-success">
                Email Verified
              </span>
            </div>
            <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="prof-name" className="font-label text-label-md text-light-on-surface">
                  Full Name
                </label>
                {' '}
                <input id="prof-name" type="text" defaultValue={user.fullName} readOnly className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="prof-email" className="font-label text-label-md text-light-on-surface">
                  University Email
                </label>
                {' '}
                <input id="prof-email" type="email" defaultValue={user.email} readOnly className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="prof-uni" className="font-label text-label-md text-light-on-surface">
                  University
                </label>
                {' '}
                <select id="prof-uni" className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface">
                  <option>{user.university || 'Not set'}</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="prof-phone" className="font-label text-label-md text-light-on-surface">
                  Phone Number
                </label>
                {' '}
                <input id="prof-phone" type="tel" defaultValue={user.phone || ''} readOnly className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface" />
              </div>
              <div className="sm:col-span-2 flex justify-end pt-2">
                <div className="sm:col-span-2"><Notice notice={notice} /></div>
                <button onClick={() => info('Profile editing comes in a later sprint.')} type="button" className="px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Upcoming Registrations
              </h2>
              <Link to="/history" className="font-label text-label-md text-light-primary hover:underline">
                See all
              </Link>
            </div>
            {mine && upcoming.length === 0 && (
              <p className="font-body text-body-md text-light-on-surface-variant">
                No upcoming registrations. <Link to="/events" className="text-light-primary hover:underline">Browse events</Link>
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcoming.map((e) => (
                <Link key={e.event_id} to={`/events/${e.event_id}`} className="p-4 rounded border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-1">
                  <span className="font-title text-title-md text-light-on-surface">{e.title}</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">{formatDate(e.start_at)} · {e.university}</span>
                  <span className="font-mono text-mono-md text-light-primary">{e.registration_code}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-headline text-title-lg text-light-inverse-on-surface">
              PakUni Events
            </span>
            <p className="font-body text-body-sm text-light-outline-variant">
              Pakistan's unified university event discovery, registration, and e-ticketing platform.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md">
              Discover
            </span>
            {' '}
            <Link to="/events" className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface">
              All Events
            </Link>
            {' '}
            <Link to="/calendar" className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface">
              Event Calendar
            </Link>
            {' '}
            <Link to="/saved" className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface">
              Saved Events
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md">
              Platform
            </span>
            {' '}
            <Link to="/about" className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface">
              About Us
            </Link>
            {' '}
            <Link to="/contact" className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface">
              Contact Us
            </Link>
            {' '}
            <Link to="/privacy" className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface">
              Privacy Policy
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md">
              Support (PKT)
            </span>
            {' '}
            <span className="font-body text-body-sm text-light-outline-variant">
              +92 42 111 300 200
            </span>
            {' '}
            <span className="font-body text-body-sm text-light-outline-variant">
              support@pakuni-events.pk
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
