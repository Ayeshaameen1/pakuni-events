import { useState } from 'react';

// Shared "loading + message" state for the auth forms
export default function useSubmit() {
  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);

  async function run(action) {
    setNotice(null);
    setBusy(true);
    try {
      await action();
    } catch (error) {
      setNotice({ type: 'error', text: error.message });
    } finally {
      setBusy(false);
    }
  }

  const info = (text) => setNotice({ type: 'info', text });
  return { notice, busy, run, info };
}
