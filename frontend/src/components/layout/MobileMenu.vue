<template>
  <nav class="fixed bottom-0 inset-x-0 bg-white border-t border-gray-200 flex justify-around py-2 z-20">
    <RouterLink v-for="item in menu" :key="item.name" :to="item.to"
      class="flex flex-col items-center text-xs text-gray-500 px-2 py-1"
      active-class="text-primary-600 font-medium">
      <span class="text-lg">{{ item.icon }}</span>
      <span>{{ item.label }}</span>
    </RouterLink>
  </nav>
</template>

<script setup>
const menu = [
  { name: 'dashboard', to: '/', label: 'หน้าหลัก', icon: '📊' },
  { name: 'expenses', to: '/expenses', label: 'รายการ', icon: '🧾' },
  { name: 'expense-create', to: '/expenses/create', label: 'เพิ่ม', icon: '➕' },
  { name: 'reports', to: '/reports', label: 'รายงาน', icon: '📈' },
];
</script>
