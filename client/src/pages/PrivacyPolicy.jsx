// Converted from Stitch screen: privacy_policy_desktop/code.html
import { Link } from 'react-router-dom';
import HeaderAuth from '../components/HeaderAuth.jsx';

export default function PrivacyPolicy() {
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
          <HeaderAuth />
        </div>
      </header>
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10 flex flex-col gap-6">
        <div className="flex flex-col gap-2 border-b border-light-outline-variant pb-6">
          <span className="inline-flex w-fit px-3 py-1 rounded-sm bg-light-surface-variant text-light-primary font-label text-label-sm">
            {"Legal & Data Protection"}
          </span>
          <h1 className="font-display text-headline-lg text-light-on-surface">
            Privacy Policy
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Effective Date: 01 January 2026 · Pakistan Standard Time (PKT)
          </p>
        </div>
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 flex flex-col gap-6 shadow-sm">
          <section className="flex flex-col gap-2">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              1. Information We Collect
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
              PakUni Events collects only the details needed to verify your Pakistani university affiliation and issue digital event passes: your full name, university email address, department, optional student ID, and optional +92 phone number.
            </p>
          </section>
          <section className="flex flex-col gap-2">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              {"2. How We Use Student & Organizer Data"}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
              Registration records are shared strictly with the hosting university society (e.g., FAST Softec, LUMS Olympiad, NUST NIMUN) for campus gate verification, attendance tracking, and event updates.
            </p>
          </section>
          <section className="flex flex-col gap-2">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              {"3. Demo Payment & Security"}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
              Passwords are encrypted using bcrypt hashing and sessions are protected via signed JWT tokens. Our ticket checkout uses a safe demo payment flow and never collects or stores real credit/debit card numbers.
            </p>
          </section>
          <section className="flex flex-col gap-2">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              4. Contact Data Protection Officer
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
              For account deletion or data access requests, email
              {' '}
              <span className="font-mono text-light-primary">
                privacy@pakuni-events.pk
              </span>
              {' '}
              or call
              {' '}
              <span className="tabular-nums">
                +92 42 111 300 200
              </span>
              .
            </p>
          </section>
        </article>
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
