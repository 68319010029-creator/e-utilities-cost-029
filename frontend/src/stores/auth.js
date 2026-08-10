import { defineStore } from 'pinia';
import authService from '../services/auth.service';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: null,
    user: null,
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
    },
    async logout() {
      try {
        await authService.logout();
      } catch (e) {
        // ignore
      }
      this.accessToken = null;
      this.user = null;
    },
    async refreshAccessToken() {
      const { data } = await authService.refresh();
      this.accessToken = data.accessToken;
      if (!this.user) {
        const me = await authService.me();
        this.user = me.data;
      }
      return data.accessToken;
    },
  },
});
