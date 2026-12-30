import { Link, useNavigate, useParams } from 'react-router-dom';
import { request, useApi } from '../events/api.js';
import { label } from '../events/format.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';
import PageShell from '../components/PageShell.jsx';
import { Field, formValues, plainButton, primaryButton } from '../components/Form.jsx';
import { ErrorState, Loading } from '../components/States.jsx';

const forInput = (value) => value?.slice(0, 16).replace(' ', 'T');

// Used for both "Add Event" and "Edit Event"
export function EventFields({ event, meta, eventId }) {
  const navigate = useNavigate();
  const { notice, errors, busy, run } = useSubmit();
  const save = (submit) => {
    submit.preventDefault();
    const values = formValues(submit.currentTarget);
    run(async () => {
      const { message } = await request(eventId ? `manage/events/${eventId}` : 'manage/events', eventId ? 'PUT' : 'POST', values);
      navigate('/manage-events', { state: { message } });
    });
  };
  return (
    <form onSubmit={save} noValidate className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Field name="title" title="Title" defaultValue={event?.title} error={errors.title} required className="sm:col-span-2" />
      <Field as="textarea" rows={4} name="description" title="Description" defaultValue={event?.description} error={errors.description} required className="sm:col-span-2" />
      <Field as="select" name="category" title="Category" defaultValue={event?.category_id || ''} error={errors.category} required>
        <option value="">Choose a category</option>
        {meta.categories.map((c) => <option key={c.category_id} value={c.category_id}>{c.name}</option>)}
      </Field>
      <Field as="select" name="university" title="University" defaultValue={event?.university_id || ''} error={errors.university} required>
        <option value="">Choose a university</option>
        {meta.universities.map((u) => <option key={u.university_id} value={u.university_id}>{u.name}</option>)}
      </Field>
      <Field name="organizer" title="Society or organizer name" defaultValue={event?.organizer} error={errors.organizer} required />
      <Field name="venue" title="Venue" defaultValue={event?.venue} error={errors.venue} required />
      <Field type="datetime-local" name="start" title="Starts (Pakistan time)" defaultValue={forInput(event?.start_at)} error={errors.start} required />
      <Field type="datetime-local" name="end" title="Ends (Pakistan time)" defaultValue={forInput(event?.end_at)} error={errors.end} required />
      <Field type="datetime-local" name="deadline" title="Registration deadline" defaultValue={forInput(event?.registration_deadline)} error={errors.deadline} required />
      <Field as="select" name="type" title="Format" defaultValue={event?.event_type || 'offline'} error={errors.type} required>
        {['offline', 'online', 'hybrid'].map((t) => <option key={t} value={t}>{label(t)}</option>)}
      </Field>
      <Field type="number" min="1" name="capacity" title="Total seats" defaultValue={event?.capacity} error={errors.capacity} required />
      <Field type="number" min="0" step="any" name="price" title="Fee in PKR (0 = free)" defaultValue={event ? Number(event.price) : 0} error={errors.price} />
      <div className="sm:col-span-2 flex flex-col gap-3">
        <Notice notice={notice} />
        <div className="flex justify-end gap-3">
          <Link to="/manage-events" className={plainButton}>Cancel</Link>
          <button type="submit" disabled={busy} className={primaryButton}>{busy ? 'Saving…' : eventId ? 'Save Changes' : 'Create Event'}</button>
        </div>
      </div>
    </form>
  );
}

export function NewEvent() {
  const { data: meta, error, reload } = useApi('meta');
  return (
    <PageShell title="Add Event" subtitle="Fields with * are required.">
      {error ? <ErrorState error={error} onRetry={reload} /> : !meta ? <Loading /> : <EventFields meta={meta} />}
    </PageShell>
  );
}

export function EditEvent() {
  const { id } = useParams();
  const { data: meta, error: metaError, reload: reloadMeta } = useApi('meta');
  const { data, error, reload } = useApi(`manage/events/${encodeURIComponent(id)}`);
  const problem = error || metaError;
  return (
    <PageShell title="Edit Event" subtitle="Fields with * are required.">
      {problem ? <ErrorState error={problem} onRetry={error ? reload : reloadMeta} />
        : !meta || !data ? <Loading /> : <EventFields key={id} meta={meta} event={data.event} eventId={id} />}
    </PageShell>
  );
}
