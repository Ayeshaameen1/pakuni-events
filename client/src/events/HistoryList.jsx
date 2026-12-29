import { Link } from 'react-router-dom';
import { useApi } from './api.js';
import { formatDate, formatPrice, label } from './format.js';
import { Empty, ErrorState, Loading } from '../components/States.jsx';

export default function HistoryList() {
  const { data, error, loading, reload } = useApi('my/registrations');
  const th = 'px-5 py-3.5 font-label text-label-md text-light-on-surface';
  const td = 'px-5 py-3.5 font-body text-body-md';

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-headline-lg">Event History</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">All your event registrations.</p>
      </div>
      {error?.status === 401 ? (
        <Empty title="Sign in to see your registrations"><Link to="/sign-in" state={{ from: '/history' }} className="text-light-primary hover:underline">Sign in</Link></Empty>
      ) : error ? <ErrorState error={error} onRetry={reload} />
        : !data && loading ? <Loading />
        : data.events.length === 0 ? <Empty title="No registrations yet"><Link to="/events" className="text-light-primary hover:underline">Browse events</Link></Empty>
        : (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>{['Event', 'University', 'Date', 'Status', 'Code', 'Listed Fee'].map((h) => <th key={h} className={th}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {data.events.map((e) => (
                  <tr key={e.event_id} className="border-b border-light-outline-variant last:border-0">
                    <td className={td}><Link to={`/events/${e.event_id}`} className="text-light-primary hover:underline">{e.title}</Link></td>
                    <td className={td}>{e.university}</td>
                    <td className={`${td} tabular-nums whitespace-nowrap`}>{formatDate(e.start_at)}</td>
                    <td className={td}>{label(e.status)}</td>
                    <td className={`${td} font-mono text-mono-md whitespace-nowrap`}>{e.registration_code}</td>
                    <td className={`${td} tabular-nums whitespace-nowrap`}>{formatPrice(e.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
    </main>
  );
}
