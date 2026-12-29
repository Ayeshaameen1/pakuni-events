// Only addition to the Stitch design: a message box built from its own colour tokens.
export default function Notice({ notice }) {
  if (!notice) return null;
  const colors = notice.type === 'error'
    ? 'bg-light-error-container text-light-on-error-container'
    : 'bg-light-surface-variant text-light-primary';
  return (
    <p role={notice.type === 'error' ? 'alert' : 'status'} className={`px-3.5 py-2.5 rounded font-body text-body-sm ${colors}`}>
      {notice.text}
    </p>
  );
}
