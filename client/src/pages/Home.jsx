// Converted from Stitch screen: home_desktop/code.html
import { Link } from 'react-router-dom';
import HeaderAuth from '../components/HeaderAuth.jsx';
import HomeEvents from '../events/HomeEvents.jsx';

export default function Home() {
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
            <span className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">
              PakUni Events
            </span>
          </Link>
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            <Link to="/" className="font-label text-label-lg text-light-primary border-b-2 border-light-primary py-5" data-design-text-token="label-lg">
              Home
            </Link>
            {' '}
            <Link to="/events" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5" data-design-text-token="label-lg">
              Events
            </Link>
            {' '}
            <Link to="/calendar" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5" data-design-text-token="label-lg">
              Calendar
            </Link>
            {' '}
            <Link to="/saved" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5" data-design-text-token="label-lg">
              Saved
            </Link>
            {' '}
            <Link to="/about" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5" data-design-text-token="label-lg">
              About
            </Link>
            {' '}
            <Link to="/contact" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5" data-design-text-token="label-lg">
              Contact
            </Link>
          </nav>
          <HeaderAuth />
        </div>
      </header>
      <main className="flex-1">
        <section className="bg-light-primary text-light-on-primary">
          <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="inline-flex w-fit items-center px-3 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-label text-label-sm" data-design-text-token="label-sm">
                Pakistan's Campus Event Hub
              </span>
              <h1 className="font-display text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
                {"Discover & Book University Events Across Pakistan"}
              </h1>
              <p className="font-body text-body-lg text-light-on-primary-container text-pretty max-w-prose" data-design-text-token="body-lg">
                Explore tech olympiads, cultural nights, parliamentary debates, and career fairs across UMT, FAST-NUCES, LUMS, NUST, and 100+ Pakistani universities and campuses.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to="/events" className="inline-flex items-center gap-2 px-5 py-3 rounded bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-surface-container-low" data-design-text-token="label-lg">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    explore
                  </span>
                  {' '}
                  <span>
                    Explore All Events
                  </span>
                </Link>
                {' '}
                <Link to="/calendar" className="inline-flex items-center gap-2 px-5 py-3 rounded border border-light-on-primary-container/40 text-light-on-primary font-label text-label-lg hover:bg-light-primary-container" data-design-text-token="label-lg">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    calendar_month
                  </span>
                  {' '}
                  <span>
                    View Calendar
                  </span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-light-on-primary-container/20 shadow-sm">
                <img src="/images/image-1.png" alt="Pakistani university students at an outdoor campus festival" className="w-full h-80 object-cover" />
              </div>
            </div>
          </div>
        </section>
        <HomeEvents />
      </main>
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-headline text-title-lg text-light-inverse-on-surface" data-design-text-token="title-lg">
              PakUni Events
            </span>
            <p className="font-body text-body-sm text-light-outline-variant" data-design-text-token="body-sm">
              Pakistan's unified university event discovery, registration, and e-ticketing platform.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md" data-design-text-token="label-md">
              Discover
            </span>
            {' '}
            <Link to="/events" className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface">
              All Events
            </Link>
            <Link to="/universities" className="font-body text-body-sm text-light-outline-variant hover:text-light-inverse-on-surface">
              Universities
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
            <span className="font-label text-label-md" data-design-text-token="label-md">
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
            <span className="font-label text-label-md" data-design-text-token="label-md">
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
