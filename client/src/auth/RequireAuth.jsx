import { cloneElement, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { api } from './api.js';

export default function RequireAuth({ children }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    api('me').then((data) => setUser(data.user)).catch(() => setUser(null));
  }, []);

  if (user === undefined) return null;
  if (user === null) return <Navigate to="/sign-in" replace />;
  return cloneElement(children, { user });
}
