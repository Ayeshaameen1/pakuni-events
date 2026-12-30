// Converted from Stitch screen: about_us_desktop/code.html
import { Link } from 'react-router-dom';
import { useApi } from '../events/api.js';
import HeaderAuth from '../components/HeaderAuth.jsx';

export default function AboutUs() {
  const { data: stats } = useApi('stats');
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
            <Link to="/" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5" data-design-text-token="label-lg">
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
            <Link to="/about" className="font-label text-label-lg text-light-primary border-b-2 border-light-primary py-5" data-design-text-token="label-lg">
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
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="inline-flex w-fit items-center px-3 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-label text-label-sm" data-design-text-token="label-sm">
                About PakUni Events
              </span>
              <h1 className="font-display text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
                Connecting Pakistan's Campuses Through Unforgettable Events
              </h1>
              <p className="font-body text-body-lg text-light-on-primary-container max-w-prose" data-design-text-token="body-lg">
                Built for Pakistani university societies, student chapters, and campus organizers—PakUni Events unifies event discovery, verified student registration, and PKR e-ticketing across Lahore, Islamabad, Karachi, and beyond.
              </p>
            </div>
            <div className="lg:col-span-5">
              <img src="/images/image-1.png" alt="Students gathering at a Pakistani university campus festival" className="w-full h-72 object-cover rounded-lg border border-light-on-primary-container/20 shadow-sm" />
            </div>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-6 -mt-6 relative z-10">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-display text-headline-lg text-light-primary tabular-nums" data-design-text-token="headline-lg">
                {stats?.universities ?? '—'}
              </span>
              {' '}
              <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Universities Listed
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-headline-lg text-light-primary tabular-nums" data-design-text-token="headline-lg">
                {stats?.events ?? '—'}
              </span>
              {' '}
              <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Events Listed
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-headline-lg text-light-primary tabular-nums" data-design-text-token="headline-lg">
                {stats?.users ?? '—'}
              </span>
              {' '}
              <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Verified Accounts
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-headline-lg text-light-primary tabular-nums" data-design-text-token="headline-lg">
                {stats?.registrations ?? '—'}
              </span>
              {' '}
              <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Event Registrations
              </span>
            </div>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
              Why Campus Organizers Trust Us
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              From ACM and IEEE chapters at FAST-NUCES to dramatic and debating societies at GCU Lahore and LUMS, we remove spreadsheet chaos.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-3 shadow-sm">
              <div className="w-10 h-10 rounded bg-light-surface-variant text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  verified_user
                </span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">
                Verified University Access
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Student ID and campus email verification ensure inter-university olympiads and workshops remain safe and well-managed.
              </p>
            </article>
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-3 shadow-sm">
              <div className="w-10 h-10 rounded bg-light-surface-variant text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  payments
                </span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">
                Transparent PKR Ticketing
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Instant digital passes with JazzCash, EasyPaisa, and bank transfer support tailored for Pakistani students.
              </p>
            </article>
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-3 shadow-sm">
              <div className="w-10 h-10 rounded bg-light-surface-variant text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  qr_code_2
                </span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">
                Fast Gate Check-In
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Real-time attendance tracking and QR pass validation for auditoriums, sports complexes, and seminar halls.
              </p>
            </article>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-6 pb-12">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
            <h2 className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">
              Featured Pakistani Partner Campuses
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="px-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface text-center">
                UMT Lahore
              </div>
              <div className="px-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface text-center">
                FAST-NUCES
              </div>
              <div className="px-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface text-center">
                LUMS
              </div>
              <div className="px-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface text-center">
                NUST Islamabad
              </div>
              <div className="px-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface text-center">
                COMSATS
              </div>
              <div className="px-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface text-center">
                UET Lahore
              </div>
              <div className="px-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface text-center">
                Punjab University
              </div>
              <div className="px-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface text-center">
                GCU Lahore
              </div>
              <div className="px-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface text-center">
                Univ. of Karachi
              </div>
              <div className="px-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface text-center">
                Univ. of Lahore
              </div>
            </div>
          </div>
        </section>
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
