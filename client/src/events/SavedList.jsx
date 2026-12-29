import { Link } from 'react-router-dom';
import { request, useApi } from './api.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';
import EventCard from '../components/EventCard.jsx';
import { Empty, ErrorState, Loading } from '../components/States.jsx';

export default function SavedList() {
  const { data, error, loading, reload } = useApi('my/saved');
  const { notice, run } = useSubmit();
  const remove = (id) => run(async () => { await request(`events/${id}/save`, 'DELETE'); reload(); });

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-headline-lg">Saved Events</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Events you bookmarked.</p>
        </div>
        {data && !error && <span className="px-3 py-1 rounded-sm bg-light-surface-variant text-light-primary font-label text-label-md tabular-nums">{data.events.length} Saved</span>}
      </div>
      <Notice notice={notice} />
      {error?.status === 401 ? (
        <Empty title="Sign in to see saved events"><Link to="/sign-in" state={{ from: '/saved' }} className="text-light-primary hover:underline">Sign in</Link></Empty>
      ) : error ? <ErrorState error={error} onRetry={reload} />
        : !data && loading ? <Loading />
        : data.events.length === 0 ? <Empty title="Nothing saved yet"><Link to="/events" className="text-light-primary hover:underline">Find an event to save</Link></Empty>
        : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.events.map((event) => (
              <EventCard key={event.event_id} event={event}
                action={<button type="button" onClick={() => remove(event.event_id)} className="font-label text-label-sm text-light-secondary">Remove</button>} />
            ))}
          </div>
        )}
    </main>
  );
}
