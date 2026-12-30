import { useState } from 'react';
import { request, useApi } from './api.js';
import { formatDate } from './format.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import { dangerButton, Field, formValues, plainButton, primaryButton } from '../components/Form.jsx';
import { ErrorState, Loading } from '../components/States.jsx';

const Stars = ({ value }) => <span role="img" aria-label={`${value} out of 5`} className="text-warning tracking-wider">{'★'.repeat(value)}{'☆'.repeat(5 - value)}</span>;

function ReviewForm({ review, eventId, onSaved, onClose }) {
  const { notice, errors, busy, run } = useSubmit();
  const save = (event) => {
    event.preventDefault();
    const values = formValues(event.currentTarget);
    run(async () => onSaved((await request(review ? `reviews/${review.review_id}` : `events/${eventId}/reviews`, review ? 'PUT' : 'POST', values)).message));
  };
  return (
    <form onSubmit={save} noValidate className="flex flex-col gap-4">
      <Field as="select" name="rating" title="Rating" defaultValue={review?.rating || ''} error={errors.rating} required>
        <option value="">Choose a rating</option>
        {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} {'★'.repeat(n)}</option>)}
      </Field>
      <Field as="textarea" rows={3} name="comment" title="Your review" defaultValue={review?.comment} error={errors.comment} required placeholder="How was the event?" />
      <Notice notice={notice} />
      <div className="flex gap-3">
        <button type="submit" disabled={busy} className={primaryButton}>{busy ? 'Saving…' : review ? 'Save Review' : 'Add Review'}</button>
        {onClose && <button type="button" onClick={onClose} className={plainButton}>Close</button>}
      </div>
    </form>
  );
}

export default function Reviews({ eventId }) {
  const { data, error, reload } = useApi(`events/${eventId}/reviews`);
  const { notice, busy, run, info } = useSubmit();
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const saved = (message) => { setEditing(null); info(message); reload(); };
  const remove = () => run(async () => {
    try {
      info((await request(`reviews/${deleting.review_id}`, 'DELETE')).message);
    } finally {
      setDeleting(null);
      reload();
    }
  });

  return (
    <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-headline text-title-lg">Reviews</h2>
        {data?.total > 0 && <span className="font-label text-label-lg tabular-nums">{data.average} / 5 · {data.total} review{data.total === 1 ? '' : 's'}</span>}
      </div>
      {error ? <ErrorState error={error} onRetry={reload} /> : !data ? <Loading text="Loading reviews…" /> : (
        <>
          <Notice notice={notice} />
          {data.canAdd && <ReviewForm key="new" eventId={eventId} onSaved={saved} />}
          {data.total === 0 && (
            <p className="font-body text-body-md text-light-on-surface-variant">
              {data.started ? 'No reviews yet. People who registered can write one.' : 'Reviews open after the event starts, for people who registered.'}
            </p>
          )}
          <ul className="flex flex-col divide-y divide-light-outline-variant">
            {data.reviews.map((r) => (
              <li key={r.review_id} className="py-4 first:pt-0 last:pb-0 flex flex-col gap-2">
                {editing === r.review_id ? <ReviewForm review={r} onSaved={saved} onClose={() => setEditing(null)} /> : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-label text-label-lg">{r.name}{Boolean(r.mine) && ' (you)'} <Stars value={r.rating} /></span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">{formatDate(r.created_at)}</span>
                    </div>
                    <p className="font-body text-body-md break-words">{r.comment}</p>
                    <div className="flex gap-2">
                      {Boolean(r.mine) && <button type="button" onClick={() => setEditing(r.review_id)} className={plainButton}>Edit review</button>}
                      {(Boolean(r.mine) || data.isAdmin) && <button type="button" onClick={() => setDeleting(r)} className={dangerButton}>Delete review</button>}
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
      {deleting && <ConfirmDialog title="Delete this review?" text="This cannot be undone." busy={busy} onConfirm={remove} onCancel={() => setDeleting(null)} />}
    </section>
  );
}
