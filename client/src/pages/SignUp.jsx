// Converted from Stitch screen: sprint_1_sign_up/code.html
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../auth/api.js';
import { useApi } from '../events/api.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';
import GoogleButton from '../components/GoogleButton.jsx';

export default function SignUp() {
  const navigate = useNavigate();
  const { notice, busy, run, info } = useSubmit();
  const [show, setShow] = useState(false);
  const { data: meta } = useApi('meta');

  function signUp(event) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    run(async () => {
      if (form.password !== form.confirmPassword) throw new Error('Passwords do not match.');
      const { email } = await api('register', form);
      navigate('/verify-email', { state: { email } });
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
              Spring 2026 Season Live
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
              Join 40+ Campus Societies Across Pakistan
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty max-w-prose" data-design-text-token="body-lg">
              Discover hackathons, cultural nights, and career expos at UMT, FAST-NUCES, LUMS, NUST, and 100+ Pakistani universities and campuses.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="p-4 rounded-md bg-light-primary-container/70 border border-light-on-primary-container/20 flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-primary" data-design-text-token="title-md">
                  FAST Softec '26
                </span>
                {' '}
                <span className="font-body text-body-sm text-light-on-primary-container" data-design-text-token="body-sm">
                  FAST-NUCES Lahore · 14 Mar 2026
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-sm bg-light-surface-container-lowest text-light-primary font-label text-label-sm tabular-nums" data-design-text-token="label-sm">
                PKR 1,200
              </span>
            </div>
            <div className="p-4 rounded-md bg-light-primary-container/70 border border-light-on-primary-container/20 flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-primary" data-design-text-token="title-md">
                  NUST EME TechFest
                </span>
                {' '}
                <span className="font-body text-body-sm text-light-on-primary-container" data-design-text-token="body-sm">
                  Rawalpindi · 22 Mar 2026
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-sm bg-success text-on-success font-label text-label-sm" data-design-text-token="label-sm">
                Free Entry
              </span>
            </div>
          </div>
        </div>
        <footer className="flex items-center justify-between pt-6 border-t border-light-on-primary-container/20 text-light-on-primary-container">
          <span className="font-body text-body-sm" data-design-text-token="body-sm">
            100+ Universities · Lahore, Islamabad, Karachi
          </span>
          {' '}
          <span className="font-mono text-mono-md tabular-nums" data-design-text-token="mono-md">
            PKT (UTC+5)
          </span>
        </footer>
      </aside>
      <main className="lg:col-span-7 flex items-center justify-center p-6 sm:p-10 lg:p-12">
        <div className="w-full max-w-2xl flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
                Create Your Account
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                Register with your university email to grab event passes or host campus fests.
              </p>
            </div>
            <Link to="/sign-in" className="font-label text-label-lg text-light-primary hover:underline shrink-0" data-design-text-token="label-lg">
              Sign In
            </Link>
          </div>
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8 shadow-sm flex flex-col gap-6">
            <GoogleButton run={run} info={info} busy={busy} text="continue_with" fallbackClass="w-full inline-flex items-center justify-center gap-3 px-5 py-3 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer">
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                account_circle
              </span>
              {' '}
              <span className="font-label text-label-lg" data-design-text-token="label-lg">
                Continue with Google
              </span>
            </GoogleButton>
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-light-outline-variant" />
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                OR REGISTER WITH EMAIL
              </span>
              <div className="h-px flex-1 bg-light-outline-variant" />
            </div>
            <form onSubmit={signUp} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                  Account Role
                </span>
                <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account role">
                  <label className="flex items-center gap-3 p-3 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low has-[:checked]:border-light-primary has-[:checked]:bg-light-surface-variant/40 cursor-pointer">
                    <input type="radio" name="role" value="student" defaultChecked className="text-light-primary focus:ring-light-primary" />
                    <div className="flex flex-col">
                      <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Student
                      </span>
                      {' '}
                      <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        {"Browse & grab passes"}
                      </span>
                    </div>
                  </label>
                  {' '}
                  <label className="flex items-center gap-3 p-3 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low has-[:checked]:border-light-primary has-[:checked]:bg-light-surface-variant/40 cursor-pointer">
                    <input type="radio" name="role" value="organizer" className="text-light-primary focus:ring-light-primary" />
                    <div className="flex flex-col">
                      <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Society Organizer
                      </span>
                      {' '}
                      <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        {"Host & manage events"}
                      </span>
                    </div>
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Full Name
                  </span>
                  {' '}
                  <input name="fullName" type="text" placeholder="Hamza Tariq" required className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                </label>
                {' '}
                <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    University Email
                  </span>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-3.5 text-title-md text-light-on-surface-variant pointer-events-none" aria-hidden="true">
                      mail
                    </span>
                    {' '}
                    <input name="email" type="email" placeholder="f2023-0412@umt.edu.pk" required className="w-full pl-10 pr-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                  </div>
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    University
                  </span>
                  {' '}
                  <select name="university" className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20">
                    <option value="">Select your university</option>
                    {meta?.universities.map((u) => <option key={u.university_id} value={u.name}>{u.name} — {u.city}</option>)}
                  </select>
                </label>
                {' '}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Department
                  </span>
                  {' '}
                  <select name="department" className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20">
                    {meta?.departments.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Student ID
                    {' '}
                    <span className="text-light-on-surface-variant font-body">
                      (Optional)
                    </span>
                  </span>
                  {' '}
                  <input name="studentId" type="text" placeholder="F2023266041" className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                </label>
                {' '}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Phone Number
                    {' '}
                    <span className="text-light-on-surface-variant font-body">
                      (Optional)
                    </span>
                  </span>
                  {' '}
                  <input name="phone" type="tel" inputMode="numeric" placeholder="+92 300 1234567" className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Password
                  </span>
                  <div className="relative flex items-center">
                    <input id="signup-pass" name="password" type={show ? 'text' : 'password'} placeholder="Min. 8 characters" required className="w-full pl-3.5 pr-10 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                    {' '}
                    <button type="button" onClick={() => setShow((value) => !value)} aria-label="Toggle password visibility" className="absolute right-2.5 text-light-on-surface-variant hover:text-light-on-surface">
                      <span className="material-symbols-outlined text-title-md">
                        visibility
                      </span>
                    </button>
                  </div>
                </label>
                {' '}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Confirm Password
                  </span>
                  {' '}
                  <input name="confirmPassword" type="password" placeholder="Re-enter password" required className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                </label>
              </div>
              <Notice notice={notice} />
              <button disabled={busy} type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer">
                <span className="font-label text-label-lg" data-design-text-token="label-lg">
                  Create PakUni Account
                </span>
              </button>
            </form>
          </article>
        </div>
      </main>
    </div>
  );
}
