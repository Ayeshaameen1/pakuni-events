import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { request, useApi } from './api.js';
import { formatDateTime, formatPrice, label } from './format.js';
import Reviews from './Reviews.jsx';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';
import { Badge, STATUS_TONE } from '../components/EventCard.jsx';
import { Empty, ErrorState, Loading } from '../components/States.jsx';

const Fact = ({ name, children }) => (
  <div>
    <span className="font-label text-label-sm text-light-on-surface-variant">{name}</span>
    <p className="font-title text-title-md tabular-nums">{children}</p>
  </div>
);

export default function EventView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { data, error, loading, reload } = useApi(`events/${encodeURIComponent(id)}`);
  const { notice, busy, run, info } = useSubmit();
  const wrap = 'flex-1 max-w-7xl w-full mx-auto px-6 py-8';

  if (error?.status === 404) return <main className={wrap}><Empty title="Event not found"><Link to="/events" className="text-light-primary hover:underline">Browse all events</Link></Empty></main>;
  if (error) return <main className={wrap}><ErrorState error={error} onRetry={reload} /></main>;
  // keep showing the page while it refreshes after an action
  if (!data || String(data.event.event_id) !== id) return <main className={wrap}>{loading && <Loading text="Loading event…" />}</main>;

  const { event, registration, saved, signedIn, closed, canManage } = data;
  const needSignIn = () => navigate('/sign-in', { state: { from: pathname, message: 'Please sign in to continue.' } });
  const act = (path, method, message) => () => {
    if (!signedIn) return needSignIn();
    return run(async () => {
      try {
        await request(path, method);
        if (message) info(message);
      } finally {
        reload();
      }
    });
  };

  const full = event.seats_left <= 0;
  const buttonText = registration ? 'Registered' : closed ? 'Registration closed' : full ? 'Event full' : signedIn ? 'Register' : 'Sign in to register';

  return (
    <main className={`${wrap} grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`}>
      <div className="lg:col-span-8 flex flex-col gap-6">
        <div className="rounded-md overflow-hidden border border-light-outline-variant">
          <img src={event.image_url} alt="" className="w-full aspect-video max-h-80 object-cover" />
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{event.category}</Badge>
            <Badge tone={STATUS_TONE[event.status]}>{label(event.status)}</Badge>
            {Boolean(event.is_demo) && <Badge tone="bg-warning text-on-warning">Demo event</Badge>}
          </div>
          <h1 className="font-display text-headline-lg text-light-on-surface">{event.title}</h1>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">{event.description}</p>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Fact name="UNIVERSITY">{event.university}, {event.city}</Fact>
          <Fact name="VENUE">{event.venue}</Fact>
          <Fact name="STARTS">{formatDateTime(event.start_at)}</Fact>
          <Fact name="ENDS">{formatDateTime(event.end_at)}</Fact>
          <Fact name="REGISTRATION DEADLINE">{formatDateTime(event.registration_deadline)}</Fact>
          <Fact name="ORGANIZER">{event.organizer}</Fact>
          <Fact name="FORMAT">{label(event.event_type)}</Fact>
        </div>
        <Reviews key={`${event.event_id}-${Boolean(registration)}`} eventId={event.event_id} />
      </div>
      <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 shadow-sm flex flex-col gap-5">
        <div className="flex items-baseline justify-between">
          <span className="font-body text-body-md text-light-on-surface-variant">Delegate Pass</span>
          <span className="font-headline text-headline-md text-light-primary tabular-nums">{formatPrice(event.price)}</span>
        </div>
        <div className="p-3 rounded bg-light-surface-container-low flex items-center justify-between text-body-sm">
          <span>Available Seats</span>
          <span className="font-semibold text-light-on-surface tabular-nums">{event.seats_left} / {event.capacity}</span>
        </div>
        <button type="button" disabled={busy || Boolean(registration) || closed || full}
          onClick={act(`events/${event.event_id}/register`, 'POST', 'Registration saved.')}
          className="w-full py-3 rounded bg-light-primary text-light-on-primary text-center font-label text-label-lg hover:bg-light-primary-container disabled:opacity-60 disabled:cursor-not-allowed">
          {busy ? 'Please wait…' : buttonText}
        </button>
        <button type="button" disabled={busy}
          onClick={act(`events/${event.event_id}/save`, saved ? 'DELETE' : 'POST')}
          className="w-full py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md">
          {saved ? 'Remove from Saved' : 'Save Event'}
        </button>
        {canManage && <Link to={`/manage-events/${event.event_id}`} className="text-center font-label text-label-md text-light-primary hover:underline">Edit this event</Link>}
        {registration && <Link to="/history" className="text-center font-label text-label-md text-light-primary hover:underline">Edit or cancel my registration</Link>}
        {registration && <p className="font-body text-body-sm">Your registration code: <span className="font-mono text-mono-md">{registration.registration_code}</span></p>}
        <Notice notice={notice} />
        {Number(event.price) > 0 && <p className="font-body text-body-sm text-light-on-surface-variant">No online payment is taken. This records your registration only.</p>}
      </aside>
    </main>
  );
}
