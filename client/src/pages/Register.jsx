// Converted from Stitch screen: register_desktop/code.html
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../auth/api.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';
import GoogleButton from '../components/GoogleButton.jsx';

export default function Register() {
  const navigate = useNavigate();
  const { notice, busy, run, info } = useSubmit();

  function signUp(event) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    run(async () => {
      if (!form.terms) throw new Error('Please accept the terms and conditions.');
      const { email } = await api('register', form);
      navigate('/verify-email', { state: { email } });
    });
  }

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
            <Link to="/about" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5">
              About
            </Link>
            {' '}
            <Link to="/contact" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-5">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-2 md:gap-3 min-w-0">
            <Link to="/login" className="px-3 md:px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low">
              Login
            </Link>
            {' '}
            <Link to="/register" className="px-3 md:px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md">
              Register
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <section className="max-w-5xl w-full rounded-lg bg-light-primary text-light-on-primary p-8 lg:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="inline-flex w-fit px-3 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-label text-label-sm">
              Campus Events Across Pakistan
            </span>
            <h1 className="font-display text-display-lg text-light-on-primary text-balance">
              Register Individual Account!
            </h1>
            <p className="font-body text-body-md text-light-on-primary-container max-w-md">
              Create your PakUni Events account to register for tech olympiads, MUNs, and cultural nights across UMT, FAST-NUCES, LUMS, NUST, and more.
            </p>
            <p className="font-body text-body-sm text-light-on-primary-container pt-4">
              Already have an account?
              {' '}
              <Link to="/login" className="font-label text-light-on-primary underline">
                Click Here To Login
              </Link>
            </p>
          </div>
          <div className="lg:col-span-6 bg-light-surface-container-lowest text-light-on-surface rounded-md p-6 lg:p-8 shadow-sm border border-light-outline-variant">
            <form onSubmit={signUp} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-name" className="font-label text-label-md text-light-on-surface">
                  Your Full Name*
                </label>
                {' '}
                <input id="reg-name" name="fullName" type="text" placeholder="Enter your full name" className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-email" className="font-label text-label-md text-light-on-surface">
                  Email address*
                </label>
                {' '}
                <input id="reg-email" name="email" type="email" placeholder="student@umt.edu.pk" className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-password" className="font-label text-label-md text-light-on-surface">
                  Create password*
                </label>
                {' '}
                <input id="reg-password" name="password" type="password" placeholder="At least 8 characters" className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input name="terms" type="checkbox" defaultChecked className="rounded border-light-outline-variant text-light-primary" />
                {' '}
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {"I agree to terms & conditions"}
                </span>
              </label>
              {' '}
              <Notice notice={notice} />
              <button type="submit" disabled={busy} className="w-full py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer">
                Register Account
              </button>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-light-outline-variant" />
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  or
                </span>
                <div className="flex-1 h-px bg-light-outline-variant" />
              </div>
              <GoogleButton run={run} info={info} busy={busy} text="signup_with" fallbackClass="w-full py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low flex items-center justify-center gap-2 cursor-pointer">
                <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                  account_circle
                </span>
                {' '}
                <span>
                  Register with Google
                </span>
              </GoogleButton>
            </form>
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
