import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from './api.js';
import { formatDate } from './format.js';
import { ErrorState, Loading } from '../components/States.jsx';

const pad = (n) => String(n).padStart(2, '0');

export default function CalendarView() {
  // today in Pakistan
  const today = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10);
  const [month, setMonth] = useState(today.slice(0, 7));
  const [selected, setSelected] = useState(today);
  const { data, error, loading, reload } = useApi(`events?month=${month}&limit=300`);

  const [year, number] = month.split('-').map(Number);
  const first = new Date(Date.UTC(year, number - 1, 1));
  const days = new Date(Date.UTC(year, number, 0)).getUTCDate();
  const blanks = (first.getUTCDay() + 6) % 7;
  const title = first.toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const startingOn = (date) => (data?.events || []).filter((e) => e.start_at.startsWith(date));

  function move(step) {
    const next = new Date(Date.UTC(year, number - 1 + step, 1)).toISOString().slice(0, 7);
    setMonth(next);
    setSelected(`${next}-01`);
  }
  const arrow = 'px-3 py-1.5 rounded border border-light-outline-variant font-label text-label-md';

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <section className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 md:p-6 shadow-sm flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-headline text-headline-md">{title} — Campus Calendar</h1>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => move(-1)} className={arrow}>Previous</button>
            <button type="button" onClick={() => move(1)} className={arrow}>Next</button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1 md:gap-2 text-center font-label text-label-sm text-light-on-surface-variant">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <span key={d}>{d}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1 md:gap-2 text-center">
          {Array.from({ length: blanks }, (_, i) => <span key={`b${i}`} />)}
          {Array.from({ length: days }, (_, i) => {
            const date = `${month}-${pad(i + 1)}`;
            const count = startingOn(date).length;
            return (
              <button key={date} type="button" onClick={() => setSelected(date)} aria-pressed={date === selected}
                className={`p-2 md:p-3 rounded text-body-sm flex flex-col items-center gap-1 border-2 ${date === selected ? 'border-light-primary' : 'border-transparent'} ${count ? 'bg-light-surface-variant text-light-primary font-semibold' : 'bg-light-surface-container-low'}`}>
                <span>{i + 1}</span>
                <span className="text-body-sm min-h-4">{count || ''}</span>
              </button>
            );
          })}
        </div>
      </section>
      <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 shadow-sm flex flex-col gap-3">
        <h2 className="font-title text-title-lg">Starting {formatDate(`${selected} 00:00:00`)}</h2>
        {error && <ErrorState error={error} onRetry={reload} />}
        {loading && <Loading />}
        {!loading && !error && startingOn(selected).length === 0 && <p className="font-body text-body-md text-light-on-surface-variant">No events start on this day.</p>}
        {!loading && startingOn(selected).map((e) => (
          <Link key={e.event_id} to={`/events/${e.event_id}`} className="p-3 rounded border border-light-outline-variant hover:border-light-primary flex flex-col gap-1">
            <span className="font-title text-title-md">{e.title}</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">Demo · {e.university} · {e.city}</span>
          </Link>
        ))}
      </aside>
    </main>
  );
}
