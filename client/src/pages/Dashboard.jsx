import { Link } from 'react-router-dom';
import { useApi } from '../events/api.js';
import { formatDateTime, label } from '../events/format.js';
import PageShell from '../components/PageShell.jsx';
import { plainButton } from '../components/Form.jsx';
import { ErrorState, Loading } from '../components/States.jsx';

const card = 'bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 shadow-sm';

const Numbers = ({ title, items }) => (
  <section className="flex flex-col gap-3">
    <h2 className="font-headline text-title-lg">{title}</h2>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map(([name, value, to]) => (
        <div key={name} className={card}>
          <p className="font-display text-headline-lg text-light-primary tabular-nums">{value ?? '—'}</p>
          {to ? <Link to={to} className="font-label text-label-md hover:underline">{name}</Link> : <p className="font-label text-label-md">{name}</p>}
        </div>
      ))}
    </div>
  </section>
);

const Listing = ({ title, empty, rows }) => (
  <section className={`${card} flex flex-col gap-3`}>
    <h2 className="font-headline text-title-lg">{title}</h2>
    {rows.length === 0 ? <p className="font-body text-body-md text-light-on-surface-variant">{empty}</p> : (
      <ul className="flex flex-col divide-y divide-light-outline-variant">
        {rows.map(({ key, left, right }) => (
          <li key={key} className="py-2.5 flex items-center justify-between gap-4 font-body text-body-md">
            <span className="min-w-0">{left}</span><span className="shrink-0 tabular-nums text-light-on-surface-variant">{right}</span>
          </li>
        ))}
      </ul>
    )}
  </section>
);

const eventLink = (e) => <Link to={`/events/${e.event_id}`} className="text-light-primary hover:underline">{e.title}</Link>;
const counts = (list) => list.map((x) => ({ key: x.name, left: label(x.name), right: x.total }));

export default function Dashboard({ user }) {
  const { data, error, reload } = useApi('dashboard');
  return (
    <PageShell title="Dashboard" subtitle={`Welcome, ${user.fullName}. You are signed in as ${user.role}.`}
      action={(
        <div className="flex flex-wrap gap-2">
          {user.role !== 'student' && <Link to="/manage-events" className={plainButton}>Manage Events</Link>}
          <Link to="/messages" className={plainButton}>My Messages</Link>
          {user.role === 'admin' && <Link to="/admin/messages" className={plainButton}>All Messages</Link>}
          {user.role === 'admin' && <Link to="/admin/users" className={plainButton}>Manage Users</Link>}
        </div>
      )}>
      {error ? <ErrorState error={error} onRetry={reload} /> : !data ? <Loading text="Loading numbers…" /> : (
        <>
          {data.admin && <Numbers title="Whole system" items={[['Users', data.admin.users, '/admin/users'], ['Events', data.admin.events, '/manage-events'], ['Registrations', data.admin.registrations], ['Reviews', data.admin.reviews]]} />}
          {data.organizer && <Numbers title="My events" items={[['Events created', data.organizer.events, '/manage-events'], ['Upcoming', data.organizer.upcoming], ['Registrations received', data.organizer.registrations], ['Average rating', data.organizer.rating]]} />}
          <Numbers title="My activity" items={[['My registrations', data.mine.registrations, '/history'], ['Upcoming', data.mine.upcoming, '/history'], ['Saved events', data.mine.saved, '/saved'], ['Reviews written', data.mine.reviews]]} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {data.organizer && <Listing title="My most popular events" empty="Add your first event to see it here."
              rows={data.topEvents.map((e) => ({ key: e.event_id, left: eventLink(e), right: `${e.registrations} registered · ${e.seats_left} seats left` }))} />}
            {data.admin && (
              <>
                <Listing title="Users by role" empty="" rows={counts(data.roles)} />
                <Listing title="Events by status" empty="" rows={counts(data.statuses)} />
                <Listing title="Top categories by registrations" empty="No registrations yet." rows={counts(data.categories)} />
                <Listing title="Latest registrations" empty="No registrations yet." rows={data.latest.map((r) => ({ key: r.registration_id, left: eventLink(r), right: r.full_name }))} />
              </>
            )}
            <Listing title="My next events" empty="You have no upcoming events."
              rows={data.next.map((e) => ({ key: e.event_id, left: eventLink(e), right: formatDateTime(e.start_at) }))} />
          </div>
        </>
      )}
    </PageShell>
  );
}
