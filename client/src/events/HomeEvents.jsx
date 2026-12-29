import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApi } from './api.js';
import EventCard from '../components/EventCard.jsx';
import { ErrorState, Loading } from '../components/States.jsx';

function Section({ title, subtitle, path, link }) {
  const { data, error, loading, reload } = useApi(path);
  return (
    <section className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-headline-md text-light-on-surface">{title}</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">{subtitle}</p>
        </div>
        <Link to={link} className="font-label text-label-lg text-light-primary hover:underline shrink-0">View All</Link>
      </div>
      {error && <ErrorState error={error} onRetry={reload} />}
      {loading ? <Loading text="Loading events…" /> : !error && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {data.events.map((event) => <EventCard key={event.event_id} event={event} />)}
        </div>
      )}
    </section>
  );
}

export default function HomeEvents() {
  const navigate = useNavigate();
  const { data: meta } = useApi('meta');
  const [q, setQ] = useState('');
  const [city, setCity] = useState('');
  const search = () => navigate(`/events?${new URLSearchParams(Object.entries({ q, city }).filter(([, v]) => v))}`);

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 -mt-6 relative z-10">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
          <div className="relative flex items-center md:col-span-2">
            <span className="material-symbols-outlined absolute left-3 text-title-md text-light-on-surface-variant pointer-events-none" aria-hidden="true">search</span>
            <input type="search" aria-label="Search events" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && search()} placeholder="Search hackathons, AI, cricket..." className="w-full pl-10 pr-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface" />
          </div>
          <select aria-label="City" value={city} onChange={(e) => setCity(e.target.value)} className="px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-body-md text-light-on-surface">
            <option value="">All Cities</option>
            {[...new Set(meta?.universities.map((u) => u.city))].sort().map((c) => <option key={c}>{c}</option>)}
          </select>
          <button type="button" onClick={search} className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer">Search Events</button>
        </div>
      </section>
      <Section title="Upcoming Campus Highlights" subtitle="Demo events you can try registering for." path="events?status=upcoming&limit=3" link="/events?status=upcoming" />
      <Section title="Featured" subtitle="Highlighted demo listings." path="events?featured=1&limit=3" link="/events?featured=1" />
      <Section title="Trending" subtitle="Most viewed and registered." path="events?sort=trending&limit=3" link="/events?sort=trending" />
    </>
  );
}
