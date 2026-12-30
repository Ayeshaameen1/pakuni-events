import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../auth/api.js';

// Right side of the public headers: the user's name when signed in, Login/Register otherwise.
export default function HeaderAuth() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    let current = true;
    api('me').then((data) => current && setUser(data.user)).catch(() => current && setUser(null));
    return () => { current = false; };
  }, []);

  if (user === undefined) return <div className="h-9" />; // still checking: avoids a flash of the wrong buttons
  if (user) {
    return (
      <div className="flex items-center gap-2 min-w-0">
        <Link to="/dashboard" className="px-3 py-2 rounded font-label text-label-md text-light-primary hover:bg-light-surface-container-low">Dashboard</Link>
        <Link to="/profile" className="flex items-center gap-2 min-w-0 px-3 py-1.5 rounded bg-light-surface-variant text-light-primary font-label text-label-md">
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">account_circle</span>
          <span className="truncate max-w-32 hidden sm:inline">{user.fullName}</span>
        </Link>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2 md:gap-3 min-w-0">
      <Link to="/login" className="px-3 md:px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low">Login</Link>
      <Link to="/register" className="px-3 md:px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container">Register</Link>
    </div>
  );
}
