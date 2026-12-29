// Converted from Stitch screen: error_page/code.html
import { Link } from 'react-router-dom';

export default function ErrorPage() {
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
            <Link to="/" className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md">
              Back to Home
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <section className="max-w-lg w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-8 shadow-sm text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              error
            </span>
          </div>
          <span className="font-mono text-mono-md text-light-error">
            ERROR 500 · SERVER INTERRUPTED
          </span>
          <h1 className="font-display text-headline-lg text-light-on-surface">
            Something Went Wrong
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            We encountered an unexpected issue while processing your campus event request. Please try refreshing or contact PakUni Events support.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button type="button" className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer">
              Try Again
            </button>
            {' '}
            <Link to="/contact" className="px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low">
              Contact Support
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
