const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

async function request(endpoint, options = {}) {
  const { token, ...fetchOptions } = options;
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...fetchOptions.headers,
  };

  let res;
  try {
    res = await fetch(`${API_BASE}${endpoint}`, { ...fetchOptions, headers });
  } catch {
    throw new Error(
      API_BASE
        ? 'Cannot reach API server. Start the backend with: cd server && npm run dev'
        : 'Set VITE_API_BASE_URL in client/.env (e.g. http://localhost:5000)'
    );
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg = data.error || data.message || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

export const api = {
  trips: {
    create: (token, body) => request('/api/trips/create', { method: 'POST', token, body: JSON.stringify(body) }),
    list: (token) => request('/api/trips', { token }),
    get: (token, id) => request(`/api/trips/${id}`, { token }),
    update: (token, id, body) => request(`/api/trips/${id}`, { method: 'PUT', token, body: JSON.stringify(body) }),
    delete: (token, id) => request(`/api/trips/${id}`, { method: 'DELETE', token }),
  },
  itinerary: {
    generate: (token, body) => request('/api/itinerary/generate', { method: 'POST', token, body: JSON.stringify(body) }),
  },
  weather: {
    get: (token, destination) => request(`/api/weather?destination=${encodeURIComponent(destination)}`, { token }),
  },
  places: {
    nearby: (token, destination, category) => {
      let url = `/api/places?destination=${encodeURIComponent(destination)}`;
      if (category) url += `&category=${encodeURIComponent(category)}`;
      return request(url, { token });
    },
    hotels: (token, destination, budget) =>
      request(`/api/places?destination=${encodeURIComponent(destination)}&type=hotels&budget=${budget || ''}`, { token }),
  },
  expenses: {
    add: (token, body) => request('/api/expenses', { method: 'POST', token, body: JSON.stringify(body) }),
    list: (token, tripId) => request(`/api/expenses/${tripId}`, { token }),
    delete: (token, id) => request(`/api/expenses/${id}`, { method: 'DELETE', token }),
  },
};
