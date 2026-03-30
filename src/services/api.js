import axios from 'axios';

const BASE_URL = 'https://dev.natureland.hipster-virtual.com';

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('booking_token');

  if (token) {
    config.headers.Authorization = 'Bearer ' + token;
  }

  return config;
});
export const bookingApi = {
  login: (payload) => api.post('/api/v1/login', payload),
  getBookings: (params) => api.get('/api/v1/bookings', { params }),
  createBooking: (payload) => api.post('/api/v1/bookings/create', payload),
  updateBooking: (id, payload) => api.put('/api/v1/bookings/' + id, payload),
  cancelBooking: (payload) => api.post('/api/v1/bookings/item/cancel', payload),
  deleteBooking: (id) => api.delete('/api/v1/bookings/destroy/' + id),
};

export const clientsApi = {
  getUsers: (params) => api.get('/api/v1/users', { params }),
  getUser: (id) => api.get(`/api/v1/users/${id}`),
  createUser: (payload) => api.post('/api/v1/users/create', payload),
};