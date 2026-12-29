// Converted from Stitch screen: 404_not_found_page/code.html
import { Link } from 'react-router-dom';

export default function NotFound() {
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
          <div className="flex items-center gap-3 shrink-0">
            <Link to="/events" className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md">
              Browse Events
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <section className="max-w-lg w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-8 shadow-sm text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              explore_off
            </span>
          </div>
          <span className="font-display text-display-lg text-light-primary tabular-nums">
            404
          </span>
          <h1 className="font-headline text-headline-md text-light-on-surface">
            Campus Page Not Found
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            The university event or page you are looking for may have ended, moved, or the link might be incorrect.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/" className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container">
              Return Home
            </Link>
            {' '}
            <Link to="/events" className="px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low">
              All Events
            </Link>
          </div>
        </section>
      </main>
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-headline text-title-md text-light-inverse-on-surface">
            PakUni Events · Pakistan
          </span>
          {' '}
          <span className="font-body text-body-sm text-light-outline-variant">
            Support: +92 42 111 300 200 · support@pakuni-events.pk
          </span>
        </div>
      </footer>
    </div>
  );
}
