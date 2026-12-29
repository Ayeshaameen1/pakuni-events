import { Link } from 'react-router-dom';
import { formatDate, formatPrice, label } from '../events/format.js';

export const Badge = ({ children, tone = 'bg-light-surface-variant text-light-primary' }) => (
  <span className={`w-fit px-2.5 py-0.5 rounded-sm font-label text-label-sm ${tone}`}>{children}</span>
);

export const STATUS_TONE = {
  upcoming: 'bg-light-surface-variant text-light-primary',
  ongoing: 'bg-success text-on-success',
  completed: 'bg-light-surface-container-high text-light-on-surface-variant',
};

export default function EventCard({ event, action }) {
  const free = Number(event.price) === 0;
  return (
    <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col justify-between">
      <div>
        <Link to={`/events/${event.event_id}`} tabIndex={-1} aria-hidden="true">
          <img src={event.image_url} alt="" loading="lazy" className="w-full aspect-video object-cover" />
        </Link>
        <div className="p-5 flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{event.category}</Badge>
            <Badge tone={STATUS_TONE[event.status]}>{label(event.status)}</Badge>
            {Boolean(event.is_demo) && <Badge tone="bg-warning text-on-warning">Demo event</Badge>}
          </div>
          <h3 className="font-title text-title-lg text-light-on-surface">
            <Link to={`/events/${event.event_id}`} className="hover:text-light-primary">{event.title}</Link>
          </h3>
          <p className="font-body text-body-sm text-light-on-surface-variant">{event.university} · {event.city}</p>
          <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            {formatDate(event.start_at)} · {label(event.event_type)} · {event.seats_left > 0 ? `${event.seats_left} seats left` : 'Full'}
          </p>
        </div>
      </div>
      <footer className="px-5 py-3.5 border-t border-light-outline-variant flex items-center justify-between gap-3">
        <span className={`font-label text-label-lg tabular-nums ${free ? 'text-success' : 'text-light-primary'}`}>{formatPrice(event.price)}</span>
        <span className="flex items-center gap-3">
          {action}
          <Link to={`/events/${event.event_id}`} className="px-3.5 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container">View Details</Link>
        </span>
      </footer>
    </article>
  );
}
