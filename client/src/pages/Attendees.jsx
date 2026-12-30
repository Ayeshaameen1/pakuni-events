import { Link, useParams } from 'react-router-dom';
import { useApi } from '../events/api.js';
import PageShell from '../components/PageShell.jsx';
import { plainButton } from '../components/Form.jsx';
import { Empty, ErrorState, Loading } from '../components/States.jsx';

export default function Attendees() {
  const { id } = useParams();
  const { data, error, reload } = useApi(`manage/events/${encodeURIComponent(id)}/registrations`);
  return (
    <PageShell title="Attendees" subtitle={data?.title} action={<Link to="/manage-events" className={plainButton}>Back to events</Link>}>
      {error ? <ErrorState error={error} onRetry={reload} /> : !data ? <Loading />
        : data.people.length === 0 ? <Empty title="Nobody has registered yet" /> : (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-x-auto shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>{['Name', 'Email', 'University', 'Phone', 'Note', 'Code'].map((h) => <th key={h} className="px-4 py-3 font-label text-label-md">{h}</th>)}</tr>
              </thead>
              <tbody>
                {data.people.map((p) => (
                  <tr key={p.registration_id} className="border-b border-light-outline-variant last:border-0">
                    {[p.full_name, p.email, p.university, p.phone, p.note, p.registration_code].map((v, i) => <td key={i} className="px-4 py-3 font-body text-body-md">{v || '—'}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
    </PageShell>
  );
}
