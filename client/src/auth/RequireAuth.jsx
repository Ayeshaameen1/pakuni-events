import { cloneElement, useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { api } from './api.js';
import PageShell from '../components/PageShell.jsx';
import { ErrorState, Loading } from '../components/States.jsx';

// Private pages: no login -> sign-in page; wrong role -> "no access" message.
// The server checks the same rules again on every request.
export default function RequireAuth({ roles, children }) {
  const { pathname } = useLocation();
  const [state, setState] = useState({ loading: true });

  const load = useCallback(async () => {
    try {
      setState({ user: (await api('me')).user });
    } catch (error) {
      setState(error.status === 401 ? { user: null } : { error });
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  if (state.loading) return <Loading />;
  if (state.error) return <PageShell title="Something went wrong"><ErrorState error={state.error} onRetry={load} /></PageShell>;
  if (!state.user) return <Navigate to="/sign-in" replace state={{ from: pathname, message: 'Please sign in to continue.' }} />;
  if (roles && !roles.includes(state.user.role)) {
    return (
      <PageShell title="No access" subtitle={`This page is only for: ${roles.join(', ')}. Your role is ${state.user.role}.`}>
        <Link to="/profile" className="text-light-primary hover:underline font-label text-label-lg">Go to my profile</Link>
      </PageShell>
    );
  }
  return cloneElement(children, { user: state.user, reloadUser: load });
}
