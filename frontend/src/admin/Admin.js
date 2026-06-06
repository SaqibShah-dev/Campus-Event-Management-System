// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/admin';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add the admin token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken'); // Or wherever you store the admin token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getEvents = (status) => api.get(`/events?status=${status || ''}`);
export const approveEvent = (id) => api.put(`/events/${id}/approve`);
export const deleteEvent = (id) => api.delete(`/events/${id}`);
export const getUserStats = () => api.get('/stats/users');
export const getReports = () => api.get('/reports');
export const resolveReport = (id) => api.put(`/reports/${id}/resolve`);