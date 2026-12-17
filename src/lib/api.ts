import axios from 'axios';

const isDevelopment = typeof process !== 'undefined' && process.env.NODE_ENV === 'development';
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (isDevelopment ? 'http://localhost:4000/api/v1' : 'https://api.esperanzalaguna.com/api/v1');

export interface SessionUser {
  id: string;
  name?: string;
  role: string;
}

export const getSessionUser = (): SessionUser | null => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem('user_data');
    return raw ? (JSON.parse(raw) as SessionUser) : null;
  } catch {
    return null;
  }
};

export const setSessionUser = (user: SessionUser | null) => {
  if (typeof window === 'undefined') return;
  if (!user) {
    localStorage.removeItem('user_data');
    return;
  }
  localStorage.setItem('user_data', JSON.stringify({ id: user.id, name: user.name, role: user.role }));
};

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isCredentialCheck = /^\/auth\/(login|register|google|recover|reset-password|logout)$/.test(
      error.config?.url ?? '',
    );
    if (error.response?.status === 401 && !isCredentialCheck) {
      setSessionUser(null);
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);

export const fetcher = (url: string) => api.get(url).then((res) => res.data);
