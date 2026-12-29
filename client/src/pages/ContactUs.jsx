// Converted from Stitch screen: contact_us_desktop/code.html
import { Link } from 'react-router-dom';
import HeaderAuth from '../components/HeaderAuth.jsx';

export default function ContactUs() {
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
            <Link to="/about" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5" data-design-text-token="label-lg">
              About
            </Link>
            {' '}
            <Link to="/contact" className="font-label text-label-lg text-light-primary border-b-2 border-light-primary py-5" data-design-text-token="label-lg">
              Contact
            </Link>
          </nav>
          <HeaderAuth />
        </div>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="inline-flex w-fit px-3 py-1 rounded-sm bg-light-surface-variant text-light-primary font-label text-label-sm" data-design-text-token="label-sm">
            Campus Support Desk
          </span>
          <h1 className="font-display text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
            Get in Touch With PakUni Events
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl" data-design-text-token="body-md">
            {"Need help onboarding your university society, verifying an organizer account, or resolving a ticket issue? Reach out to our Lahore & Islamabad support teams."}
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 shadow-sm flex flex-col gap-5">
            <h2 className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">
              Send Us a Message
            </h2>
            <form className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="font-label text-label-md text-light-on-surface">
                    Full Name
                  </label>
                  {' '}
                  <input id="contact-name" type="text" placeholder="Hamza Tariq" className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="font-label text-label-md text-light-on-surface">
                    University Email
                  </label>
                  {' '}
                  <input id="contact-email" type="email" placeholder="hamza@umt.edu.pk" className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-phone" className="font-label text-label-md text-light-on-surface">
                    Phone Number
                  </label>
                  {' '}
                  <input id="contact-phone" type="tel" placeholder="+92 300 4123456" className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-uni" className="font-label text-label-md text-light-on-surface">
                    University
                  </label>
                  {' '}
                  <select id="contact-uni" className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface">
                    <option>
                      UMT Lahore
                    </option>
                    <option>
                      FAST-NUCES
                    </option>
                    <option>
                      LUMS
                    </option>
                    <option>
                      NUST Islamabad
                    </option>
                    <option>
                      COMSATS
                    </option>
                    <option>
                      UET Lahore
                    </option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-msg" className="font-label text-label-md text-light-on-surface">
                  Message
                </label>
                <textarea id="contact-msg" rows={4} placeholder="Tell us about your society event or inquiry..." className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface" />
              </div>
              <div className="flex items-center justify-end">
                <button type="button" className="px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer">
                  Send Message
                </button>
              </div>
            </form>
          </section>
          <aside className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4 shadow-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Regional Offices
              </h2>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0">
                  location_on
                </span>
                <div>
                  <p className="font-title text-title-md text-light-on-surface">
                    Lahore Headquarters
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    C-II Johar Town, Near UMT Campus, Lahore 54770
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0">
                  call
                </span>
                <div>
                  <p className="font-title text-title-md text-light-on-surface">
                    Phone (PKT 9:00 AM – 6:00 PM)
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    +92 42 111 300 200
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0">
                  mail
                </span>
                <div>
                  <p className="font-title text-title-md text-light-on-surface">
                    Email Support
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    support@pakuni-events.pk
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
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
