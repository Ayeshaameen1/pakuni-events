import { useEffect, useState } from 'react';

export async function request(path, method = 'GET', body) {
  let response;
  try {
    response = await fetch(`/api/${path}`, body === undefined ? { method } : {
      method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Cannot reach the server.');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw Object.assign(new Error(data.message || 'Cannot reach the server. Is the backend running?'), { status: response.status, errors: data.errors });
  }
  return data;
}

// Loads a URL and reports loading / error. Old answers are ignored when the path changes.
export function useApi(path) {
  const [state, setState] = useState({ path: null });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let current = true;
    request(path)
      .then((data) => current && setState({ path, data }))
      .catch((error) => current && setState({ path, error }));
    return () => { current = false; };
  }, [path, attempt]);
  const fresh = state.path === path;
  return {
    data: state.data, error: fresh ? state.error : null, loading: !fresh,
    reload: () => setAttempt((n) => n + 1),
  };
}
