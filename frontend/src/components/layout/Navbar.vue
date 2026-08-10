<template>
  <header class="bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex items-center justify-between">
    <h2 class="font-semibold text-gray-700">{{ pageTitle }}</h2>
    <div class="flex items-center gap-3">
      <span class="text-sm text-gray-500 hidden sm:inline">{{ auth.user?.full_name || auth.user?.username }}</span>
      <button @click="handleLogout" class="text-sm btn-secondary">ออกจากระบบ</button>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const titles = {
  dashboard: 'แดชบอร์ด',
  expenses: 'รายการค่าใช้จ่าย',
  'expense-create': 'เพิ่มรายการค่าใช้จ่าย',
  'expense-edit': 'แก้ไขรายการค่าใช้จ่าย',
  'expense-categories': 'จัดการประเภทค่าใช้จ่าย',
  'budget-categories': 'จัดการหมวดเงิน',
  reports: 'รายงานย้อนหลัง',
};
const pageTitle = computed(() => titles[route.name] || '');

async function handleLogout() {
  await auth.logout();
  router.push('/login');
}
</script>
