import axios from 'axios';

// For local development, use localhost:5100
// In production, set NEXT_PUBLIC_BACKEND_URL environment variable
const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5100';

// Log for debugging (only in development)
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  console.log('🔗 Backend API URL:', API_URL);
}

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token and frontend URL to requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Ensure Origin header is set (browser does this automatically, but explicit is better)
    if (!config.headers.Origin && window.location.origin) {
      config.headers.Origin = window.location.origin;
    }
  }
  return config;
});

// Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error
      return Promise.reject(error);
    } else if (error.request) {
      // Request made but no response
      console.error('Network error:', error.request);
      return Promise.reject(new Error('Network error. Please check if the backend is running.'));
    } else {
      // Something else happened
      console.error('Error:', error.message);
      return Promise.reject(error);
    }
  }
);

export const authAPI = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export const projectsAPI = {
  getAll: () => api.get('/projects'),
  getOne: (slug: string) => api.get(`/projects/${slug}`),
  create: (data: { prompt: string; title?: string }) =>
    api.post('/projects', data),
  delete: (id: string) => api.delete(`/projects/${id}`),
  chat: (id: string, data: { instruction: string }) =>
    api.post(`/projects/${id}/chat`, data),
  publish: (id: string) => api.post(`/projects/${id}/publish`),
};

export const publicAPI = {
  getPublished: (slug: string) => api.get(`/public/${slug}`),
};

export default api;

