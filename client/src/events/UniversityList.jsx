import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from './api.js';
import { Empty, ErrorState, Loading } from '../components/States.jsx';

const field = 'w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md';

export default function UniversityList() {
  const { data, error, reload } = useApi('meta');
  const [q, setQ] = useState('');
  const [city, setCity] = useState('');
  const [sector, setSector] = useState('');
  const all = data?.universities || [];
  const shown = all.filter((u) => u.name.toLowerCase().includes(q.trim().toLowerCase())
    && (!city || u.city === city) && (!sector || u.sector === sector));

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8 flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Universities and Campuses</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Check current recognition status on hec.gov.pk.</p>
        </div>
        <span role="status" className="font-label text-label-md text-light-primary tabular-nums">{data ? `${shown.length} of ${all.length}` : ''}</span>
      </div>
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        <input type="search" aria-label="Search universities" placeholder="Search university name..." value={q} onChange={(e) => setQ(e.target.value)} className={field} />
        <select aria-label="City" value={city} onChange={(e) => setCity(e.target.value)} className={field}>
          <option value="">All Cities</option>
          {[...new Set(all.map((u) => u.city))].sort().map((c) => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="Sector" value={sector} onChange={(e) => setSector(e.target.value)} className={field}>
          <option value="">Public and private</option>
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>
      </div>
      {error && <ErrorState error={error} onRetry={reload} />}
      {!data && !error && <Loading />}
      {data && shown.length === 0 && <Empty title="No university matches">Try a shorter name or another city.</Empty>}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {shown.map((u) => (
          <li key={u.university_id}>
            <Link to={`/events?university=${u.university_id}`} className="h-full p-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary flex flex-col gap-1">
              <span className="font-title text-title-md">{u.name}</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">{u.city}{u.sector ? ` · ${u.sector === 'public' ? 'Public' : 'Private'}` : ''}</span>
              <span className="font-label text-label-sm text-light-primary">{u.events} demo events</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
