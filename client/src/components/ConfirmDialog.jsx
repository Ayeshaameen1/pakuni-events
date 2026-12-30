import { useEffect, useRef } from 'react';
import { dangerButton, plainButton } from './Form.jsx';

// Asks before anything is deleted. Render it only while it is needed.
export default function ConfirmDialog({ title, text, confirmText = 'Delete', busy, onConfirm, onCancel }) {
  const dialog = useRef(null);
  useEffect(() => { if (!dialog.current.open) dialog.current.showModal(); }, []);
  return (
    <dialog ref={dialog} aria-labelledby="confirm-title" onCancel={(e) => { e.preventDefault(); if (!busy) onCancel(); }}
      className="m-auto w-full max-w-sm rounded-md p-6 bg-light-surface-container-lowest text-light-on-surface shadow-lg backdrop:bg-black/50">
      <h2 id="confirm-title" className="font-headline text-title-lg">{title}</h2>
      <p className="mt-2 font-body text-body-md text-light-on-surface-variant">{text}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" disabled={busy} onClick={onCancel} className={plainButton}>Go back</button>
        <button type="button" disabled={busy} onClick={onConfirm} className={dangerButton}>{busy ? 'Please wait…' : confirmText}</button>
      </div>
    </dialog>
  );
}
