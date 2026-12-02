const configuredApi = (import.meta.env && import.meta.env.VITE_API_URL) || '';
const raw = import.meta.env?.PROD ? '' : configuredApi;

export const API_BASE = String(raw).replace(/\/$/, '');

export const apiUrl = url => (typeof url === 'string' && url.startsWith('/api') ? `${API_BASE}${url}` : url);

export const mediaUrl = value => (typeof value === 'string' && value.startsWith('/uploads') ? `${API_BASE}${value}` : value);
