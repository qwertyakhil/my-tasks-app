import { auth } from './firebase';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function fetchWithAuth(url, options = {}) {
  if (!auth.currentUser) {
    throw new Error('User not authenticated');
  }
  
  const token = await auth.currentUser.getIdToken();
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
    ...options.headers,
  };

  // Trailing slash handled properly by ensuring NextJS routes or FastAPI don't require specific formatting
  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`API returned ${response.status}`);
  }
  
  if (response.status === 204 || response.headers.get('content-length') === '0') {
    return null;
  }

  return response.json();
}

export const api = {
  getTasks: () => fetchWithAuth('/api/tasks'),
  createTask: (data) => fetchWithAuth('/api/tasks', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  updateTask: (id, data) => fetchWithAuth(`/api/tasks/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),
  deleteTask: (id) => fetchWithAuth(`/api/tasks/${id}`, {
    method: 'DELETE',
  }),
};
