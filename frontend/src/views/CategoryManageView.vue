<template>
  <div class="space-y-6 max-w-2xl">
    <h3 class="font-semibold">{{ isExpense ? 'จัดการประเภทค่าใช้จ่าย' : 'จัดการหมวดเงิน' }}</h3>

    <form @submit.prevent="handleAdd" class="card flex flex-wrap gap-3 items-end">
      <div class="flex-1 min-w-[150px]">
        <label class="block text-sm font-medium mb-1">ชื่อ</label>
        <input v-model="newItem.name" class="input-field" required />
      </div>
      <div class="w-32">
        <label class="block text-sm font-medium mb-1">รหัส</label>
        <input v-model="newItem.code" class="input-field" required />
      </div>
      <button type="submit" class="btn-primary">เพิ่ม</button>
    </form>

    <div class="card divide-y">
      <div v-for="item in items" :key="item.id" class="flex items-center justify-between py-3 first:pt-0 last:pb-0">
        <div>
          <p class="font-medium">{{ item.name }}</p>
          <p class="text-xs text-gray-500">{{ item.code }}</p>
        </div>
        <button @click="handleDelete(item.id)" class="text-red-600 text-sm hover:underline">ลบ</button>
      </div>
      <p v-if="!items.length" class="py-6 text-center text-gray-400">ไม่มีข้อมูล</p>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useCategoryStore } from '../stores/category';

const route = useRoute();
const store = useCategoryStore();

const isExpense = computed(() => route.name === 'expense-categories');
const items = computed(() => (isExpense.value ? store.expenseCategories : store.budgetCategories));

const newItem = reactive({ name: '', code: '' });

async function load() {
  if (isExpense.value) await store.fetchExpenseCategories();
  else await store.fetchBudgetCategories();
}

async function handleAdd() {
  if (isExpense.value) await store.createExpenseCategory({ ...newItem });
  else await store.createBudgetCategory({ ...newItem });
  newItem.name = '';
  newItem.code = '';
}

async function handleDelete(id) {
  if (!confirm('ยืนยันการลบ?')) return;
  if (isExpense.value) await store.deleteExpenseCategory(id);
  else await store.deleteBudgetCategory(id);
}

watch(() => route.name, load);
onMounted(load);
</script>
