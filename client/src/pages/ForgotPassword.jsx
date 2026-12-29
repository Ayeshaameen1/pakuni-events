// Converted from Stitch screen: sprint_1_forgot_reset_password/code.html
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../auth/api.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const request = useSubmit();
  const reset = useSubmit();
  const [email, setEmail] = useState('');

  function sendCode(event) {
    event.preventDefault();
    request.run(async () => request.info((await api('forgot-password', { email })).message));
  }

  function updatePassword(event) {
    event.preventDefault();
    const { code, password, confirmPassword } = Object.fromEntries(new FormData(event.currentTarget));
    reset.run(async () => {
      if (!email) throw new Error('Enter your email in Step 1 first.');
      if (password !== confirmPassword) throw new Error('Passwords do not match.');
      const { message } = await api('reset-password', { email, code, password });
      navigate('/sign-in', { state: { message } });
    });
  }

  return (
    <div className="min-h-screen flex flex-col justify-between p-6 sm:p-10">
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-light-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-title-md text-light-on-primary" aria-hidden="true">
              school
            </span>
          </div>
          <span className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">
            PakUni Events
          </span>
        </div>
        <Link to="/sign-in" className="font-label text-label-lg text-light-primary hover:underline" data-design-text-token="label-lg">
          Back to Sign In
        </Link>
      </header>
      <main className="max-w-4xl w-full mx-auto my-auto py-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-sm bg-light-surface-variant text-light-primary font-label text-label-sm" data-design-text-token="label-sm">
              Step 1 · Request Code
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
              Forgot Password?
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Enter your registered email to receive a password reset OTP.
            </p>
          </div>
          <form onSubmit={sendCode} className="flex flex-col gap-4">
            <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                Registered Email
              </span>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-title-md text-light-on-surface-variant pointer-events-none" aria-hidden="true">
                  mail
                </span>
                {' '}
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="zainab.khan@lums.edu.pk" required className="w-full pl-10 pr-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
              </div>
            </label>
            {' '}
            <Notice notice={request.notice} />
            <button disabled={request.busy} type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer">
              <span className="font-label text-label-lg" data-design-text-token="label-lg">
                Send Reset Code
              </span>
            </button>
          </form>
        </article>
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-sm bg-light-surface-variant text-light-primary font-label text-label-sm" data-design-text-token="label-sm">
              Step 2 · Set New Password
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
              Reset Password
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              Enter the 6-digit reset code and choose a strong new password.
            </p>
          </div>
          <form onSubmit={updatePassword} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                Reset Code
              </span>
              {' '}
              <input name="code" type="text" maxLength={6} inputMode="numeric" placeholder="6-digit code" className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
            </label>
            {' '}
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                New Password
              </span>
              {' '}
              <input name="password" type="password" placeholder="Min. 8 characters" className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
            </label>
            {' '}
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                Confirm New Password
              </span>
              {' '}
              <input name="confirmPassword" type="password" placeholder="Re-enter new password" className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
            </label>
            {' '}
            <Notice notice={reset.notice} />
            <button disabled={reset.busy} type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer">
              <span className="font-label text-label-lg" data-design-text-token="label-lg">
                Update Password
              </span>
            </button>
          </form>
        </article>
      </main>
      <footer className="max-w-5xl w-full mx-auto text-center font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
        PakUni Events · Reset tokens expire automatically after 15 minutes.
      </footer>
    </div>
  );
}
