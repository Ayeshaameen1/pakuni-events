import { useState } from 'react';
import { Link } from 'react-router-dom';
import { request, useApi } from './api.js';
import { formatDate, formatPrice, label } from './format.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import { Badge, STATUS_TONE } from '../components/EventCard.jsx';
import { dangerButton, Field, formValues, inputClass, plainButton, primaryButton } from '../components/Form.jsx';
import { Empty, ErrorState, Loading } from '../components/States.jsx';

function EditRegistration({ item, onSaved, onClose }) {
  const { notice, errors, busy, run } = useSubmit();
  const save = (event) => {
    event.preventDefault();
    const values = formValues(event.currentTarget);
    run(async () => onSaved((await request(`registrations/${item.registration_id}`, 'PUT', values)).message));
  };
  return (
    <form onSubmit={save} noValidate className="w-full pt-4 border-t border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Field name="phone" type="tel" title="Contact number for this event" defaultValue={item.phone || ''} error={errors.phone} placeholder="+92 300 1234567" />
      <Field name="note" title="Note for the organizer" defaultValue={item.note || ''} error={errors.note} placeholder="For example: vegetarian meal" />
      <div className="sm:col-span-2 flex flex-col gap-3">
        <Notice notice={notice} />
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className={plainButton}>Close</button>
          <button type="submit" disabled={busy} className={primaryButton}>{busy ? 'Saving…' : 'Save'}</button>
        </div>
      </div>
    </form>
  );
}

export default function HistoryList() {
  const [filter, setFilter] = useState({ q: '', status: '' });
  const { data, error, loading, reload } = useApi(`my/registrations?${new URLSearchParams(filter)}`);
  const { notice, busy, run, info } = useSubmit();
  const [editing, setEditing] = useState(null);
  const [cancelling, setCancelling] = useState(null);
  const filtered = filter.q || filter.status;

  const cancel = () => run(async () => {
    try {
      info((await request(`registrations/${cancelling.registration_id}`, 'DELETE')).message);
    } finally {
      setCancelling(null);
      reload();
    }
  });

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-headline-lg">My Registrations</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">Only you can see and change this list.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input type="search" aria-label="Search" placeholder="Search event or university..." value={filter.q} onChange={(e) => setFilter({ ...filter, q: e.target.value })} className={`${inputClass} sm:col-span-2`} />
        <select aria-label="Status" value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })} className={inputClass}>
          <option value="">Any status</option>
          {['upcoming', 'ongoing', 'completed'].map((s) => <option key={s} value={s}>{label(s)}</option>)}
        </select>
      </div>
      <Notice notice={notice} />
      {error ? <ErrorState error={error} onRetry={reload} /> : !data ? loading && <Loading />
        : data.events.length === 0 ? <Empty title={filtered ? 'Nothing matches' : 'No registrations yet'}><Link to="/events" className="text-light-primary hover:underline">Browse events</Link></Empty>
        : (
          <ul className="flex flex-col gap-3">
            {data.events.map((e) => (
              <li key={e.registration_id} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link to={`/events/${e.event_id}`} className="font-title text-title-md hover:text-light-primary">{e.title}</Link>
                    <Badge tone={STATUS_TONE[e.status]}>{label(e.status)}</Badge>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{e.university} · {formatDate(e.start_at)} · {formatPrice(e.price)}</p>
                  <p className="font-body text-body-sm">Code: <span className="font-mono">{e.registration_code}</span>{e.phone && ` · ${e.phone}`}{e.note && ` · ${e.note}`}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {e.status !== 'completed' && <button type="button" onClick={() => setEditing(e.registration_id)} className={plainButton}>Edit</button>}
                  {e.status === 'upcoming' && <button type="button" onClick={() => setCancelling(e)} className={dangerButton}>Cancel registration</button>}
                </div>
                {editing === e.registration_id && (
                  <EditRegistration item={e} onClose={() => setEditing(null)} onSaved={(message) => { setEditing(null); info(message); reload(); }} />
                )}
              </li>
            ))}
          </ul>
        )}
      {cancelling && <ConfirmDialog title="Cancel this registration?" text={`Your seat for "${cancelling.title}" will be given up.`} confirmText="Cancel registration" busy={busy} onConfirm={cancel} onCancel={() => setCancelling(null)} />}
    </main>
  );
}
