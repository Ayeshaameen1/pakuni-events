import { useState } from 'react';
import { request, useApi } from '../events/api.js';
import { formatDate, label } from '../events/format.js';
import useSubmit from '../auth/useSubmit.js';
import Notice from '../components/Notice.jsx';
import PageShell from '../components/PageShell.jsx';
import { inputClass, plainButton } from '../components/Form.jsx';
import { Empty, ErrorState, Loading } from '../components/States.jsx';

const ROLES = ['student', 'organizer', 'admin'];

export default function AdminUsers({ user: me }) {
  const [filter, setFilter] = useState({ q: '', role: '', page: 1 });
  const { data, error, loading, reload } = useApi(`admin/users?${new URLSearchParams(filter)}`);
  const { notice, busy, run, info } = useSubmit();
  const change = (part) => setFilter((f) => ({ ...f, page: 1, ...part }));
  const setRole = (user, role) => run(async () => {
    const { message } = await request(`admin/users/${user.user_id}/role`, 'PUT', { role });
    info(message);
    reload();
  });
  const cell = 'px-4 py-3 font-body text-body-md';

  return (
    <PageShell title="Users" subtitle="Only admins can open this page. Change a role to give or remove access.">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input type="search" aria-label="Search users" placeholder="Search name or email..." value={filter.q} onChange={(e) => change({ q: e.target.value })} className={`${inputClass} sm:col-span-2`} />
        <select aria-label="Role" value={filter.role} onChange={(e) => change({ role: e.target.value })} className={inputClass}>
          <option value="">All roles</option>
          {ROLES.map((r) => <option key={r} value={r}>{label(r)}</option>)}
        </select>
      </div>
      <Notice notice={notice} />
      {error ? <ErrorState error={error} onRetry={reload} /> : !data || (loading && !data) ? <Loading text="Loading users…" />
        : data.users.length === 0 ? <Empty title="No users found">Try another name or role.</Empty> : (
          <>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-x-auto shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>{['Name', 'Email', 'University', 'Verified', 'Joined', 'Role'].map((h) => <th key={h} className="px-4 py-3 font-label text-label-md">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {data.users.map((u) => (
                    <tr key={u.user_id} className="border-b border-light-outline-variant last:border-0">
                      <td className={cell}>{u.full_name}</td>
                      <td className={cell}>{u.email}</td>
                      <td className={cell}>{u.university || '—'}</td>
                      <td className={cell}>{u.is_verified ? 'Yes' : 'No'}</td>
                      <td className={`${cell} whitespace-nowrap`}>{formatDate(u.created_at)}</td>
                      <td className={cell}>
                        {u.user_id === me.id ? `${label(u.role)} (you)` : (
                          <select aria-label={`Role of ${u.full_name}`} value={u.role} disabled={busy} onChange={(e) => setRole(u, e.target.value)} className={`${inputClass} min-w-32`}>
                            {ROLES.map((r) => <option key={r} value={r}>{label(r)}</option>)}
                          </select>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <nav aria-label="Pages" className="flex items-center justify-center gap-4 font-label text-label-md">
              <button type="button" disabled={data.page <= 1} onClick={() => change({ page: data.page - 1 })} className={plainButton}>Previous</button>
              <span className="tabular-nums">Page {data.page} of {data.pages} · {data.total} users</span>
              <button type="button" disabled={data.page >= data.pages} onClick={() => change({ page: data.page + 1 })} className={plainButton}>Next</button>
            </nav>
          </>
        )}
    </PageShell>
  );
}
