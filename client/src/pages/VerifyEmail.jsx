// Converted from Stitch screen: sprint_1_email_verification/code.html
import { useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../auth/api.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';

export default function VerifyEmail() {
  const navigate = useNavigate();
  const email = useLocation().state?.email;
  const { notice, busy, run, info } = useSubmit();
  const [digits, setDigits] = useState(Array(6).fill(''));
  const boxes = useRef([]);

  if (!email) return <Navigate to="/sign-in" replace />;

  // handles typing and pasting the whole code
  function type(index, value) {
    const typed = value.replace(/\D/g, '');
    const next = [...digits];
    if (!typed) next[index] = '';
    typed.slice(0, 6 - index).split('').forEach((digit, i) => { next[index + i] = digit; });
    setDigits(next);
    if (typed) boxes.current[Math.min(index + typed.length, 5)].focus();
  }

  function backspace(index, event) {
    if (event.key === 'Backspace' && !digits[index] && index > 0) boxes.current[index - 1].focus();
  }

  function verify(event) {
    event.preventDefault();
    run(async () => {
      const { message } = await api('verify-email', { email, code: digits.join('') });
      navigate('/sign-in', { state: { message } });
    });
  }

  const resend = () => run(async () => info((await api('resend-code', { email })).message));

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
      <main className="max-w-md w-full mx-auto my-auto py-8">
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 shadow-sm flex flex-col gap-6 text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-light-surface-variant flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">
              mark_email_read
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
              Verify Your University Email
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              We sent a 6-digit verification code to
              {' '}
              <strong className="text-light-on-surface">
                {email}
              </strong>
              . The code expires in 15 minutes.
            </p>
          </div>
          <form onSubmit={verify} className="flex flex-col gap-5">
            <div className="grid grid-cols-6 gap-2.5" role="group" aria-label="6-digit verification code">
              <input ref={(node) => (boxes.current[0] = node)} value={digits[0]} onChange={(e) => type(0, e.target.value)} onKeyDown={(e) => backspace(0, e)} aria-label="Digit 1" type="text" inputMode="numeric" placeholder="•" className="h-12 text-center font-mono text-mono-lg text-light-primary bg-light-surface-container-lowest border border-light-outline-variant rounded focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
              {' '}
              <input ref={(node) => (boxes.current[1] = node)} value={digits[1]} onChange={(e) => type(1, e.target.value)} onKeyDown={(e) => backspace(1, e)} aria-label="Digit 2" type="text" inputMode="numeric" placeholder="•" className="h-12 text-center font-mono text-mono-lg text-light-primary bg-light-surface-container-lowest border border-light-outline-variant rounded focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
              {' '}
              <input ref={(node) => (boxes.current[2] = node)} value={digits[2]} onChange={(e) => type(2, e.target.value)} onKeyDown={(e) => backspace(2, e)} aria-label="Digit 3" type="text" inputMode="numeric" placeholder="•" className="h-12 text-center font-mono text-mono-lg text-light-primary bg-light-surface-container-lowest border border-light-outline-variant rounded focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
              {' '}
              <input ref={(node) => (boxes.current[3] = node)} value={digits[3]} onChange={(e) => type(3, e.target.value)} onKeyDown={(e) => backspace(3, e)} aria-label="Digit 4" type="text" inputMode="numeric" placeholder="•" className="h-12 text-center font-mono text-mono-lg text-light-primary bg-light-surface-container-lowest border border-light-outline-variant rounded focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
              {' '}
              <input ref={(node) => (boxes.current[4] = node)} value={digits[4]} onChange={(e) => type(4, e.target.value)} onKeyDown={(e) => backspace(4, e)} aria-label="Digit 5" type="text" inputMode="numeric" placeholder="•" className="h-12 text-center font-mono text-mono-lg text-light-primary bg-light-surface-container-lowest border border-light-outline-variant rounded focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
              {' '}
              <input ref={(node) => (boxes.current[5] = node)} value={digits[5]} onChange={(e) => type(5, e.target.value)} onKeyDown={(e) => backspace(5, e)} aria-label="Digit 6" type="text" inputMode="numeric" placeholder="•" className="h-12 text-center font-mono text-mono-lg text-light-primary bg-light-surface-container-lowest border border-light-outline-variant rounded focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
            </div>
            <Notice notice={notice} />
            <button disabled={busy} type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer">
              <span className="font-label text-label-lg" data-design-text-token="label-lg">
                {"Verify & Activate Account"}
              </span>
            </button>
          </form>
          <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between text-body-sm">
            <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
              Didn't receive the code?
            </span>
            {' '}
            <button onClick={resend} disabled={busy} type="button" className="font-label text-label-md text-light-primary hover:underline cursor-pointer" data-design-text-token="label-md">
              Resend OTP
            </button>
          </div>
        </article>
      </main>
      <footer className="max-w-5xl w-full mx-auto text-center font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
        PakUni Events · Unverified accounts cannot register for campus events.
      </footer>
    </div>
  );
}
