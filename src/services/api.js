import axios from 'axios';
import toast from '../utils/toast';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

if (import.meta.env.DEV) {
  api.interceptors.request.use((config) => {
    console.log("API →", (config.baseURL || "") + config.url);
    return config;
  });
}

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for global validation & error toast handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const status = error.response?.status;
    const serverMsg = error.response?.data?.message || error.response?.data?.error;

    if (status === 401 && !error.config?.url?.includes('/auth/login')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    } else if (serverMsg) {
      toast.error(serverMsg);
    } else if (error.message && error.code !== 'ERR_CANCELED') {
      toast.error(error.message);
    }

    return Promise.reject(error);
  }
);

export default api;
