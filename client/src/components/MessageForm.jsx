import useSubmit from '../auth/useSubmit.js';
import { request } from '../events/api.js';
import { label } from '../events/format.js';
import Notice from './Notice.jsx';
import { Field, formValues, plainButton, primaryButton } from './Form.jsx';

export const TOPICS = ['account', 'event', 'registration', 'other'];

// Sends a new message, or edits one when "item" is given
export default function MessageForm({ item, onSaved, onClose }) {
  const { notice, errors, busy, run, info } = useSubmit();
  const save = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = formValues(form);
    run(async () => {
      const { message } = await request(item ? `messages/${item.message_id}` : 'messages', item ? 'PUT' : 'POST', values);
      if (onSaved) return onSaved(message);
      form.reset();
      info(message);
    });
  };
  return (
    <form onSubmit={save} noValidate className="w-full flex flex-col gap-4">
      <Field as="select" name="topic" title="Topic" defaultValue={item?.topic || ''} error={errors.topic} required>
        <option value="">Choose a topic</option>
        {TOPICS.map((t) => <option key={t} value={t}>{label(t)}</option>)}
      </Field>
      <Field name="subject" title="Subject" defaultValue={item?.subject} error={errors.subject} required />
      <Field as="textarea" rows={4} name="message" title="Message" defaultValue={item?.message} error={errors.message} required />
      <Notice notice={notice} />
      <div className="flex justify-end gap-3">
        {onClose && <button type="button" onClick={onClose} className={plainButton}>Close</button>}
        <button type="submit" disabled={busy} className={primaryButton}>{busy ? 'Please wait…' : item ? 'Save Message' : 'Send Message'}</button>
      </div>
    </form>
  );
}
