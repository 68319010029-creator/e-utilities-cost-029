<template>
  <aside class="w-60 bg-white border-r border-gray-200 flex flex-col shrink-0 h-screen sticky top-0">
    <div class="p-5 border-b border-gray-100">
      <h1 class="font-bold text-lg text-primary-700 leading-tight">ระบบค่าสาธารณูปโภค</h1>
    </div>
    <nav class="flex-1 p-3 space-y-1">
      <RouterLink v-for="item in menu" :key="item.name" :to="item.to"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-primary-50 hover:text-primary-700"
        active-class="bg-primary-50 text-primary-700">
        <span>{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>

<script setup>
const menu = [
  { name: 'dashboard', to: '/', label: 'แดชบอร์ด', icon: '📊' },
  { name: 'expenses', to: '/expenses', label: 'รายการค่าใช้จ่าย', icon: '🧾' },
  { name: 'reports', to: '/reports', label: 'รายงานย้อนหลัง', icon: '📈' },
  { name: 'expense-categories', to: '/settings/expense-categories', label: 'จัดการประเภทค่าใช้จ่าย', icon: '⚙️' },
  { name: 'budget-categories', to: '/settings/budget-categories', label: 'จัดการหมวดเงิน', icon: '💰' },
];
</script>
