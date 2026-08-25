import { defineStore } from 'pinia';
import authService from '../services/auth.service';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: localStorage.getItem('accessToken'),
    user: JSON.parse(localStorage.getItem('authUser') || 'null'),
  }),
  getters: {
    isLoggedIn: (state) => !!state.accessToken,
    isAdmin: (state) => state.user?.role === 'admin',
  },
  actions: {
    async login(username, password) {
      const { data } = await authService.login(username, password);
      this.accessToken = data.accessToken;
      this.user = data.user;
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('authUser', JSON.stringify(data.user));
    },
    async register(username, password, full_name) {
      const { data } = await authService.register(username, password, full_name);
      this.accessToken = data.accessToken;
      this.user = data.user;
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('authUser', JSON.stringify(data.user));
    },
    async logout() {
      try {
        await authService.logout();
      } catch (e) {
        // ignore
      }
      this.accessToken = null;
      this.user = null;
      localStorage.removeItem('accessToken');
      localStorage.removeItem('authUser');
    },
    async refreshAccessToken() {
      const { data } = await authService.refresh();
      this.accessToken = data.accessToken;
      localStorage.setItem('accessToken', data.accessToken);
      if (!this.user) {
        const me = await authService.me();
        this.user = me.data;
        localStorage.setItem('authUser', JSON.stringify(me.data));
      }
      return data.accessToken;
    },
  },
});
