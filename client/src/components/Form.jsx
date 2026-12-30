// Shared form pieces: one look and one way to show a field error.
export const inputClass = 'w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 aria-[invalid=true]:border-light-error';
export const primaryButton = 'px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container disabled:opacity-60 disabled:cursor-not-allowed';
export const plainButton = 'px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low disabled:opacity-60';
export const dangerButton = 'px-4 py-2 rounded border border-light-error text-light-error font-label text-label-md hover:bg-light-error-container disabled:opacity-60';

// as: 'input' (default), 'select' or 'textarea'
export function Field({ name, title, error, as: Tag = 'input', className = '', children, ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={`f-${name}`} className="font-label text-label-md text-light-on-surface">
        {title}{props.required && <span className="text-light-error"> *</span>}
      </label>
      <Tag id={`f-${name}`} name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `e-${name}` : undefined} className={inputClass} {...props}>{children}</Tag>
      {error && <p id={`e-${name}`} role="alert" className="font-body text-body-sm text-light-error">{error}</p>}
    </div>
  );
}

export const formValues = (form) => Object.fromEntries(new FormData(form));
