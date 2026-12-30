import { useState } from 'react';
import { Link } from 'react-router-dom';
import { request, useApi } from '../events/api.js';
import { formatDate, label } from '../events/format.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';
import PageShell from '../components/PageShell.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import MessageForm, { TOPICS } from '../components/MessageForm.jsx';
import { dangerButton, Field, formValues, inputClass, plainButton, primaryButton } from '../components/Form.jsx';
import { Empty, ErrorState, Loading } from '../components/States.jsx';

function ReplyForm({ item, onSaved, onClose }) {
  const { notice, errors, busy, run } = useSubmit();
  const save = (event) => {
    event.preventDefault();
    const values = formValues(event.currentTarget);
    run(async () => onSaved((await request(`messages/${item.message_id}/reply`, 'PUT', values)).message));
  };
  return (
    <form onSubmit={save} noValidate className="w-full flex flex-col gap-4">
      <Field as="textarea" rows={3} name="reply" title="Reply" defaultValue={item.reply || ''} error={errors.reply} required />
      <Notice notice={notice} />
      <div className="flex justify-end gap-3">
        <button type="button" onClick={onClose} className={plainButton}>Close</button>
        <button type="submit" disabled={busy} className={primaryButton}>{busy ? 'Saving…' : 'Save Reply'}</button>
      </div>
    </form>
  );
}

// all = admin inbox with everyone's messages; otherwise the user's own messages
export default function Messages({ all = false }) {
  const [filter, setFilter] = useState({ q: '', topic: '', status: '', page: 1 });
  const { data, error, loading, reload } = useApi(`messages?${new URLSearchParams({ ...filter, ...(all && { all: '1' }) })}`);
  const { notice, busy, run, info } = useSubmit();
  const [open, setOpen] = useState(null); // the message with an open edit or reply form
  const [deleting, setDeleting] = useState(null);
  const change = (part) => setFilter((f) => ({ ...f, page: 1, ...part }));
  const saved = (message) => { setOpen(null); info(message); reload(); };
  const remove = () => run(async () => {
    try {
      info((await request(`messages/${deleting.message_id}`, 'DELETE')).message);
    } finally {
      setDeleting(null);
      reload();
    }
  });

  return (
    <PageShell title={all ? 'All Messages' : 'My Messages'}
      subtitle={all ? 'Only admins can open this page.' : 'Only you and the admins can see these messages.'}
      action={!all && <Link to="/contact" className={primaryButton}>New Message</Link>}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input type="search" aria-label="Search messages" placeholder="Search subject or message..." value={filter.q} onChange={(e) => change({ q: e.target.value })} className={inputClass} />
        <select aria-label="Topic" value={filter.topic} onChange={(e) => change({ topic: e.target.value })} className={inputClass}>
          <option value="">All topics</option>
          {TOPICS.map((t) => <option key={t} value={t}>{label(t)}</option>)}
        </select>
        <select aria-label="Status" value={filter.status} onChange={(e) => change({ status: e.target.value })} className={inputClass}>
          <option value="">Any status</option>
          <option value="open">Open</option>
          <option value="answered">Answered</option>
        </select>
      </div>
      <Notice notice={notice} />
      {error ? <ErrorState error={error} onRetry={reload} /> : !data ? loading && <Loading text="Loading messages…" />
        : data.messages.length === 0 ? <Empty title="No messages here">{all ? 'Try another search or filter.' : 'Send your first message from the Contact page, or clear the filters.'}</Empty> : (
          <>
            <ul className="flex flex-col gap-3">
              {data.messages.map((m) => (
                <li key={m.message_id} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col gap-3">
                  {open === m.message_id && !all ? <MessageForm item={m} onSaved={saved} onClose={() => setOpen(null)} /> : (
                    <>
                      <div>
                        <h2 className="font-title text-title-md break-words">{m.subject}</h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {label(m.topic)} · {label(m.status)} · {formatDate(m.created_at)}{all && ` · ${m.full_name} (${m.email})`}
                        </p>
                      </div>
                      <p className="font-body text-body-md whitespace-pre-line break-words">{m.message}</p>
                      {m.reply && <p className="p-3 rounded bg-light-surface-container-low font-body text-body-md whitespace-pre-line break-words"><strong>Reply:</strong> {m.reply}</p>}
                      {open === m.message_id ? <ReplyForm item={m} onSaved={saved} onClose={() => setOpen(null)} /> : (
                        <div className="flex flex-wrap gap-2">
                          {all && <button type="button" onClick={() => setOpen(m.message_id)} className={plainButton}>{m.reply ? 'Edit reply' : 'Reply'}</button>}
                          {!all && m.status === 'open' && <button type="button" onClick={() => setOpen(m.message_id)} className={plainButton}>Edit</button>}
                          <button type="button" onClick={() => setDeleting(m)} className={dangerButton}>Delete</button>
                        </div>
                      )}
                    </>
                  )}
                </li>
              ))}
            </ul>
            <nav aria-label="Pages" className="flex items-center justify-center gap-4 font-label text-label-md">
              <button type="button" disabled={data.page <= 1} onClick={() => change({ page: data.page - 1 })} className={plainButton}>Previous</button>
              <span className="tabular-nums">Page {data.page} of {data.pages} · Total: {data.total}</span>
              <button type="button" disabled={data.page >= data.pages} onClick={() => change({ page: data.page + 1 })} className={plainButton}>Next</button>
            </nav>
          </>
        )}
      {deleting && <ConfirmDialog title="Delete this message?" text={`"${deleting.subject}" will be deleted permanently.`} busy={busy} onConfirm={remove} onCancel={() => setDeleting(null)} />}
    </PageShell>
  );
}
