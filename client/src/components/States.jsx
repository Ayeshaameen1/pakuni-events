// Loading, error and empty messages in the existing design tokens
export function Loading({ text = 'Loading…' }) {
  return <p role="status" className="py-12 text-center font-body text-body-md text-light-on-surface-variant">{text}</p>;
}

export function ErrorState({ error, onRetry }) {
  return (
    <div role="alert" className="p-6 rounded-md bg-light-error-container text-light-on-error-container flex flex-col items-center gap-3 font-body text-body-md">
      <p>{error.message}</p>
      {onRetry && <button type="button" onClick={onRetry} className="px-4 py-2 rounded border border-light-error font-label text-label-md">Try again</button>}
    </div>
  );
}

export function Empty({ title, children }) {
  return (
    <div className="p-10 rounded-md border border-dashed border-light-outline-variant bg-light-surface-container-lowest text-center flex flex-col items-center gap-2">
      <p className="font-title text-title-lg text-light-on-surface">{title}</p>
      <div className="font-body text-body-md text-light-on-surface-variant">{children}</div>
    </div>
  );
}
