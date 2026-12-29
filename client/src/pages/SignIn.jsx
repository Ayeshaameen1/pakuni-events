// Converted from Stitch screen: sprint_1_sign_in/code.html
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../auth/api.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';
import GoogleButton from '../components/GoogleButton.jsx';

export default function SignIn() {
  const navigate = useNavigate();
  const { notice, busy, run, info } = useSubmit();
  const [show, setShow] = useState(false);
  const { state } = useLocation();
  const flash = state?.message;

  function signIn(event) {
    event.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(event.currentTarget));
    run(async () => {
      try {
        await api('login', { email, password });
        navigate(state?.from || '/profile');
      } catch (error) {
        if (error.code !== 'EMAIL_NOT_VERIFIED') throw error;
        navigate('/verify-email', { state: { email: error.email } });
      }
    });
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
      <aside className="lg:col-span-5 bg-light-primary text-light-on-primary p-8 lg:p-12 flex flex-col justify-between gap-8">
        <div className="flex flex-col gap-8">
          <header className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-light-primary-container flex items-center justify-center border border-light-on-primary-container/30">
              <span className="material-symbols-outlined text-title-lg text-light-on-primary" aria-hidden="true">
                school
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-light-on-primary" data-design-text-token="title-lg">
                PakUni Events
              </span>
              {' '}
              <span className="font-label text-label-sm text-light-on-primary-container" data-design-text-token="label-sm">
                {"Campus Discovery & Ticketing"}
              </span>
            </div>
          </header>
          <div className="flex flex-col gap-4 pt-4">
            <span className="inline-flex w-fit items-center px-2.5 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-label text-label-sm" data-design-text-token="label-sm">
              Welcome Back
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
              Grab Your Event Pass in Seconds
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty max-w-prose" data-design-text-token="body-lg">
              Access your QR tickets, manage society registrations, and stay updated on upcoming fests across Lahore, Islamabad, and Karachi.
            </p>
          </div>
          <div className="p-5 rounded-md bg-light-primary-container/70 border border-light-on-primary-container/20 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-light-on-primary-container" data-design-text-token="label-sm">
                FEATURED THIS WEEK
              </span>
              {' '}
              <span className="px-2 py-0.5 rounded-sm bg-light-surface-container-lowest text-light-primary font-label text-label-sm" data-design-text-token="label-sm">
                LUMS Lahore
              </span>
            </div>
            <p className="font-title text-title-lg text-light-on-primary" data-design-text-token="title-lg">
              LUMS Olympiad '26 — Early Bird Passes
            </p>
            <p className="font-body text-body-sm text-light-on-primary-container" data-design-text-token="body-sm">
              20–23 Mar 2026 · 4 Days · PKR 1,500 per delegate
            </p>
          </div>
        </div>
        <footer className="flex items-center justify-between pt-6 border-t border-light-on-primary-container/20 text-light-on-primary-container">
          <span className="font-body text-body-sm" data-design-text-token="body-sm">
            {"Protected by JWT & Email Verification"}
          </span>
          {' '}
          <span className="font-mono text-mono-md tabular-nums" data-design-text-token="mono-md">
            v1.0 Sprint 1
          </span>
        </footer>
      </aside>
      <main className="lg:col-span-7 flex items-center justify-center p-6 sm:p-10 lg:p-12">
        <div className="w-full max-w-md flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
              Sign In to PakUni
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              Enter your verified university credentials to continue.
            </p>
          </div>
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8 shadow-sm flex flex-col gap-6">
            <GoogleButton run={run} info={info} busy={busy} text="signin_with" fallbackClass="w-full inline-flex items-center justify-center gap-3 px-5 py-3 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer">
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                account_circle
              </span>
              {' '}
              <span className="font-label text-label-lg" data-design-text-token="label-lg">
                Sign In with Google
              </span>
            </GoogleButton>
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-light-outline-variant" />
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                OR CONTINUE WITH EMAIL
              </span>
              <div className="h-px flex-1 bg-light-outline-variant" />
            </div>
            <form onSubmit={signIn} className="flex flex-col gap-5">
              <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                  Email Address
                </span>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-3.5 text-title-md text-light-on-surface-variant pointer-events-none" aria-hidden="true">
                    mail
                  </span>
                  {' '}
                  <input name="email" type="email" placeholder="ayesha.siddiqui@nu.edu.pk" required className="w-full pl-10 pr-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                </div>
              </label>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Password
                  </span>
                  {' '}
                  <Link to="/forgot-password" className="font-label text-label-sm text-light-primary hover:underline" data-design-text-token="label-sm">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined absolute left-3.5 text-title-md text-light-on-surface-variant pointer-events-none" aria-hidden="true">
                    lock
                  </span>
                  {' '}
                  <input id="signin-pass" name="password" type={show ? 'text' : 'password'} placeholder="Enter your password" required className="w-full pl-10 pr-10 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                  {' '}
                  <button type="button" onClick={() => setShow((value) => !value)} aria-label="Toggle password visibility" className="absolute right-2.5 text-light-on-surface-variant hover:text-light-on-surface">
                    <span className="material-symbols-outlined text-title-md">
                      visibility
                    </span>
                  </button>
                </div>
              </div>
              <Notice notice={notice || (flash && { type: 'info', text: flash })} />
              <button disabled={busy} type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer">
                <span className="font-label text-label-lg" data-design-text-token="label-lg">
                  Sign In to Dashboard
                </span>
              </button>
            </form>
          </article>
          <p className="text-center font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
            New to PakUni Events?
            {' '}
            <Link to="/sign-up" className="font-label text-label-lg text-light-primary hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
