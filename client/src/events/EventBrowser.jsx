import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApi } from './api.js';
import EventCard from '../components/EventCard.jsx';
import { Empty, ErrorState, Loading } from '../components/States.jsx';

const field = 'w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md';
const TABS = [
  ['All', {}], ['Upcoming', { status: 'upcoming' }], ['Ongoing', { status: 'ongoing' }], ['Completed', { status: 'completed' }],
  ['Featured', { featured: '1' }], ['Recently added', { sort: 'recent' }], ['Trending', { sort: 'trending' }],
];

// Every filter lives in the URL, so results can be shared and the Back button works.
export default function EventBrowser() {
  const [params, setParams] = useSearchParams();
  const { data: meta } = useApi('meta');
  const { data, error, loading, reload } = useApi(`events?${params}`);
  const get = (key) => params.get(key) || '';

  function set(changes) {
    setParams((current) => {
      const next = new URLSearchParams(current);
      next.delete('page');
      Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
      return next;
    }, { replace: true });
  }

  // Searchable university filter: type part of a name and pick from the list
  const chosen = meta?.universities.find((u) => String(u.university_id) === get('university'));
  const [typed, setTyped] = useState('');
  useEffect(() => { setTyped(chosen?.name || ''); }, [chosen?.name]);
  function pickUniversity(value) {
    setTyped(value);
    const match = meta?.universities.find((u) => u.name === value);
    if (match) set({ university: String(match.university_id) });
    else if (get('university')) set({ university: '' });
  }

  const cities = [...new Set(meta?.universities.map((u) => u.city))].sort();
  const activeTab = TABS.findIndex(([, t]) => get('status') === (t.status || '') && get('featured') === (t.featured || '') && get('sort') === (t.sort || ''));
  const page = data?.page || 1;

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8 flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">All University Events</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Filter by Pakistani city, university, or category. <Link to="/universities" className="text-light-primary hover:underline">Browse universities</Link>
          </p>
        </div>
        <span role="status" className="font-label text-label-md text-light-primary tabular-nums">
          {data && !loading ? `${data.total} events found` : ''}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map(([name, t], i) => (
          <button key={name} type="button" aria-pressed={i === activeTab}
            onClick={() => set({ status: t.status, featured: t.featured, sort: t.sort })}
            className={`px-3.5 py-1.5 rounded-full border font-label text-label-md ${i === activeTab ? 'bg-light-primary border-light-primary text-light-on-primary' : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface'}`}>
            {name}
          </button>
        ))}
      </div>

      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input type="search" aria-label="Search events" placeholder="Search event title..." value={get('q')} onChange={(e) => set({ q: e.target.value })} className={field} />
        <input type="search" aria-label="University" placeholder="All Universities (type to search)" list="university-options" value={typed} onChange={(e) => pickUniversity(e.target.value)} className={field} />
        <datalist id="university-options">
          {meta?.universities.map((u) => <option key={u.university_id} value={u.name}>{u.city}</option>)}
        </datalist>
        <select aria-label="City" value={get('city')} onChange={(e) => set({ city: e.target.value })} className={field}>
          <option value="">All Cities</option>
          {cities.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="Category" value={get('category')} onChange={(e) => set({ category: e.target.value })} className={field}>
          <option value="">All Categories</option>
          {meta?.categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <input type="date" aria-label="Date" value={get('date')} onChange={(e) => set({ date: e.target.value })} className={field} />
        <select aria-label="Price" value={get('price')} onChange={(e) => set({ price: e.target.value })} className={field}>
          <option value="">Free and paid</option>
          <option value="free">Free only</option>
          <option value="paid">Paid only</option>
        </select>
        <select aria-label="Event type" value={get('type')} onChange={(e) => set({ type: e.target.value })} className={field}>
          <option value="">Online and offline</option>
          <option value="online">Online</option>
          <option value="offline">Offline</option>
          <option value="hybrid">Hybrid</option>
        </select>
        <button type="button" onClick={() => { setTyped(''); setParams({}, { replace: true }); }} className="px-3 py-2 rounded border border-light-outline-variant font-label text-label-md">Clear filters</button>
      </div>

      {error && <ErrorState error={error} onRetry={reload} />}
      {loading && <Loading text="Loading events…" />}
      {!loading && !error && data.events.length === 0 && <Empty title="No events match these filters">Try removing a filter or searching for something else.</Empty>}
      {!loading && !error && data.events.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {data.events.map((event) => <EventCard key={event.event_id} event={event} />)}
          </div>
          <nav aria-label="Pages" className="flex items-center justify-center gap-4 font-label text-label-md">
            <button type="button" disabled={page <= 1} onClick={() => { set({ page: String(page - 1) }); window.scrollTo(0, 0); }} className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest disabled:opacity-40">Previous</button>
            <span className="tabular-nums">Page {page} of {data.pages}</span>
            <button type="button" disabled={page >= data.pages} onClick={() => { set({ page: String(page + 1) }); window.scrollTo(0, 0); }} className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest disabled:opacity-40">Next</button>
          </nav>
        </>
      )}
    </main>
  );
}
