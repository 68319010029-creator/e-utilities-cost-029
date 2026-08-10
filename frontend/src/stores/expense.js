import { defineStore } from 'pinia';
import api from '../services/api';

export const useExpenseStore = defineStore('expense', {
  state: () => ({
    items: [],
    total: 0,
    page: 1,
    limit: 20,
    filters: {},
    dashboardSummary: null,
    byCategory: [],
    byBudget: [],
  }),
  actions: {
    async fetchList(params = {}) {
      const { data } = await api.get('/expenses', { params: { ...this.filters, ...params } });
      this.items = data.data;
      this.total = data.total;
      this.page = data.page;
      this.limit = data.limit;
    },
    async create(payload) {
      const { data } = await api.post('/expenses', payload);
      return data;
    },
    async update(id, payload) {
      const { data } = await api.put(`/expenses/${id}`, payload);
      return data;
    },
    async remove(id) {
      await api.delete(`/expenses/${id}`);
      this.items = this.items.filter((e) => e.id !== id);
    },
    async fetchSummary(year) {
      const { data } = await api.get('/dashboard/summary', { params: { year } });
      this.dashboardSummary = data;
    },
    async fetchByCategory(year) {
      const { data } = await api.get('/dashboard/by-category', { params: { year } });
      this.byCategory = data;
    },
    async fetchByBudget(year) {
      const { data } = await api.get('/dashboard/by-budget', { params: { year } });
      this.byBudget = data;
    },
    async fetchCompare(year1, year2) {
      const { data } = await api.get('/dashboard/compare', { params: { year1, year2 } });
      return data;
    },
  },
});
