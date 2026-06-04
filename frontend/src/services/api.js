import axios from 'axios';
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1';
const api = axios.create({ baseURL: BASE_URL, headers: { 'Content-Type': 'application/json' } });
api.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use(res => res, async err => {
  const original = err.config;
  if (err.response?.status === 401 && !original._retry) {
    original._retry = true;
    try {
      const refresh = localStorage.getItem('refresh_token');
      const { data } = await axios.post(`${BASE_URL}/auth/token/refresh/`, { refresh });
      localStorage.setItem('access_token', data.access);
      original.headers.Authorization = `Bearer ${data.access}`;
      return api(original);
    } catch { localStorage.clear(); window.location.href = '/login'; }
  }
  return Promise.reject(err);
});
export default api;
export const authAPI = {
  login: d => api.post('/auth/login/', d),
  register: d => api.post('/auth/register/', d),
  logout: d => api.post('/auth/logout/', d),
  profile: () => api.get('/auth/profile/'),
  updateProfile: d => api.patch('/auth/profile/', d),
  changePassword: d => api.post('/auth/change-password/', d),
  dashboardStats: () => api.get('/auth/dashboard/stats/'),
};
export const accidentsAPI = {
  list: p => api.get('/accidents/', { params: p }),
  get: id => api.get(`/accidents/${id}/`),
  create: d => api.post('/accidents/', d),
  update: (id,d) => api.patch(`/accidents/${id}/`, d),
  delete: id => api.delete(`/accidents/${id}/`),
  verify: id => api.post(`/accidents/${id}/verify/`),
  close: id => api.post(`/accidents/${id}/close/`),
  statistics: () => api.get('/accidents/statistics/'),
};
export const violationsAPI = {
  list: p => api.get('/violations/', { params: p }),
  get: id => api.get(`/violations/${id}/`),
  create: d => api.post('/violations/', d),
  update: (id,d) => api.patch(`/violations/${id}/`, d),
  delete: id => api.delete(`/violations/${id}/`),
  statistics: () => api.get('/violations/statistics/'),
};
export const driversAPI = {
  list: p => api.get('/drivers/', { params: p }),
  get: id => api.get(`/drivers/${id}/`),
  create: d => api.post('/drivers/', d),
  update: (id,d) => api.patch(`/drivers/${id}/`, d),
  delete: id => api.delete(`/drivers/${id}/`),
  expiringSoon: () => api.get('/drivers/expiring_soon/'),
};
export const vehiclesAPI = {
  list: p => api.get('/vehicles/', { params: p }),
  get: id => api.get(`/vehicles/${id}/`),
  create: d => api.post('/vehicles/', d),
  update: (id,d) => api.patch(`/vehicles/${id}/`, d),
  delete: id => api.delete(`/vehicles/${id}/`),
};
export const hazardsAPI = {
  list: p => api.get('/hazards/', { params: p }),
  get: id => api.get(`/hazards/${id}/`),
  create: d => api.post('/hazards/', d),
  update: (id,d) => api.patch(`/hazards/${id}/`, d),
  delete: id => api.delete(`/hazards/${id}/`),
  confirm: id => api.post(`/hazards/${id}/confirm/`),
  dismiss: id => api.post(`/hazards/${id}/dismiss/`),
};
export const emergencyAPI = {
  list: p => api.get('/emergency/', { params: p }),
  get: id => api.get(`/emergency/${id}/`),
  create: d => api.post('/emergency/', d),
  dispatch: id => api.post(`/emergency/${id}/dispatch/`),
  arrive: id => api.post(`/emergency/${id}/arrive/`),
  complete: id => api.post(`/emergency/${id}/complete/`),
};
export const campaignsAPI = {
  list: p => api.get('/campaigns/', { params: p }),
  get: id => api.get(`/campaigns/${id}/`),
  create: d => api.post('/campaigns/', d),
  update: (id,d) => api.patch(`/campaigns/${id}/`, d),
};
export const paymentsAPI = {
  list: p => api.get('/payments/', { params: p }),
  create: d => api.post('/payments/', d),
  confirm: (id,d) => api.post(`/payments/${id}/confirm/`, d),
};
export const notificationsAPI = {
  list: () => api.get('/notifications/'),
  markRead: id => api.post(`/notifications/${id}/mark_read/`),
  markAllRead: () => api.post('/notifications/mark_all_read/'),
  unreadCount: () => api.get('/notifications/unread_count/'),
};
export const reportsAPI = { summary: () => api.get('/reports/summary/') };
