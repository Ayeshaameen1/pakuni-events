import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../auth/api.js';

let script;
function loadGoogle() {
  script ||= new Promise((resolve, reject) => {
    const tag = document.createElement('script');
    tag.src = 'https://accounts.google.com/gsi/client';
    tag.async = true;
    tag.onload = resolve;
    tag.onerror = () => { script = null; tag.remove(); reject(new Error('Could not load Google sign-in. Check your internet connection.')); };
    document.head.appendChild(tag);
  });
  return script;
}

// Shows Google's official button when configured. Otherwise the original styled button
// stays and explains what is missing. `run` and `info` come from useSubmit().
export default function GoogleButton({ run, info, busy, text = 'signin_with', fallbackClass, children }) {
  const navigate = useNavigate();
  const { state } = useLocation();
  const holder = useRef(null);
  const [problem, setProblem] = useState('Google sign-in is still loading. Please try again.');
  const [ready, setReady] = useState(false);
  const onCredential = useRef();
  onCredential.current = ({ credential }) => run(async () => {
    await api('google', { credential });
    navigate(state?.from || '/dashboard');
  });

  useEffect(() => {
    let current = true;
    (async () => {
      const { googleClientId } = await api('config');
      if (!googleClientId) throw new Error('Google sign-in is not configured yet: add GOOGLE_CLIENT_ID to server/.env and restart the server.');
      await loadGoogle();
      if (!current || !holder.current) return;
      window.google.accounts.id.initialize({ client_id: googleClientId, callback: (response) => onCredential.current(response) });
      holder.current.replaceChildren();
      window.google.accounts.id.renderButton(holder.current, {
        theme: 'outline', size: 'large', text, width: Math.min(400, holder.current.parentElement.clientWidth), logo_alignment: 'center',
      });
      setReady(true);
    })().catch((error) => current && setProblem(error.message));
    return () => { current = false; };
  }, [text]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div ref={holder} className={ready ? '' : 'hidden'} />
      {!ready && <button type="button" onClick={() => info(problem)} className={fallbackClass}>{children}</button>}
      {busy && <p role="status" className="font-body text-body-sm text-light-on-surface-variant">Signing you in…</p>}
    </div>
  );
}
