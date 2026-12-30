import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { request, useApi } from '../events/api.js';
import { formatDate, label } from '../events/format.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';
import PageShell from '../components/PageShell.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import { Badge, STATUS_TONE } from '../components/EventCard.jsx';
import { dangerButton, inputClass, plainButton, primaryButton } from '../components/Form.jsx';
import { Empty, ErrorState, Loading } from '../components/States.jsx';

export default function ManageEvents({ user }) {
  const [filter, setFilter] = useState({ q: '', status: '', category: '', page: 1 });
  const { data, error, loading, reload } = useApi(`manage/events?${new URLSearchParams(filter)}`);
  const { data: meta } = useApi('meta');
  const { notice, busy, run, info } = useSubmit();
  const [deleting, setDeleting] = useState(null);
  const flash = useLocation().state?.message;
  const change = (part) => setFilter((f) => ({ ...f, page: 1, ...part }));

  const remove = () => run(async () => {
    try {
      info((await request(`manage/events/${deleting.event_id}`, 'DELETE')).message);
      reload();
    } finally {
      setDeleting(null);
    }
  });

  return (
    <PageShell title={user.role === 'admin' ? 'Manage Events' : 'My Events'}
      subtitle={user.role === 'admin' ? 'As an admin you can manage every event.' : 'You only see events that you created.'}
      action={<Link to="/manage-events/new" className={primaryButton}>Add Event</Link>}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input type="search" aria-label="Search" placeholder="Search title or university..." value={filter.q} onChange={(e) => change({ q: e.target.value })} className={inputClass} />
        <select aria-label="Status" value={filter.status} onChange={(e) => change({ status: e.target.value })} className={inputClass}>
          <option value="">Any status</option>
          {['upcoming', 'ongoing', 'completed'].map((s) => <option key={s} value={s}>{label(s)}</option>)}
        </select>
        <select aria-label="Category" value={filter.category} onChange={(e) => change({ category: e.target.value })} className={inputClass}>
          <option value="">All categories</option>
          {meta?.categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </div>
      <Notice notice={notice || (flash && { type: 'info', text: flash })} />
      {error ? <ErrorState error={error} onRetry={reload} /> : !data ? loading && <Loading text="Loading events…" />
        : data.events.length === 0 ? <Empty title="No events here">Add your first event, or clear the filters.</Empty> : (
          <>
            <ul className="flex flex-col gap-3">
              {data.events.map((e) => (
                <li key={e.event_id} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link to={`/events/${e.event_id}`} className="font-title text-title-md hover:text-light-primary">{e.title}</Link>
                      <Badge tone={STATUS_TONE[e.status]}>{label(e.status)}</Badge>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {e.category} · {e.university} · {formatDate(e.start_at)} · {e.registrations} registered · {e.seats_left} of {e.capacity} seats left
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link to={`/manage-events/${e.event_id}/attendees`} className={plainButton}>Attendees</Link>
                    <Link to={`/manage-events/${e.event_id}`} className={plainButton}>Edit</Link>
                    <button type="button" onClick={() => setDeleting(e)} className={dangerButton}>Delete</button>
                  </div>
                </li>
              ))}
            </ul>
            <nav aria-label="Pages" className="flex items-center justify-center gap-4 font-label text-label-md">
              <button type="button" disabled={data.page <= 1} onClick={() => change({ page: data.page - 1 })} className={plainButton}>Previous</button>
              <span className="tabular-nums">Page {data.page} of {data.pages} · {data.total} events</span>
              <button type="button" disabled={data.page >= data.pages} onClick={() => change({ page: data.page + 1 })} className={plainButton}>Next</button>
            </nav>
          </>
        )}
      {deleting && <ConfirmDialog title="Delete this event?" text={`"${deleting.title}" will be deleted permanently.`} busy={busy} onConfirm={remove} onCancel={() => setDeleting(null)} />}
    </PageShell>
  );
}
