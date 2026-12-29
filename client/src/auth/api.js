export async function api(path, body) {
  let response;
  try {
    response = await fetch(`/api/auth/${path}`, body === undefined ? {} : {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Cannot reach the server.');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || 'Cannot reach the server. Is the backend running?');
    Object.assign(error, data, { status: response.status });
    throw error;
  }
  return data;
}
