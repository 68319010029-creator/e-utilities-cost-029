import api from './api';

export default {
  login(username, password) {
    return api.post('/auth/login', { username, password });
  },
  register(username, password, full_name) {
    return api.post('/auth/register', { username, password, full_name });
  },
  logout() {
    return api.post('/auth/logout');
  },
  refresh() {
    return api.post('/auth/refresh');
  },
  me() {
    return api.get('/auth/me');
  },
};
