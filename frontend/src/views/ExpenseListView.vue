<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap gap-2">
        <input v-model.number="filters.year" type="number" placeholder="ปี" class="input-field w-28" @change="reload" />
        <select v-model.number="filters.month" class="input-field w-32" @change="reload">
          <option :value="null">ทุกเดือน</option>
          <option v-for="m in 12" :key="m" :value="m">เดือน {{ m }}</option>
        </select>
        <select v-model.number="filters.expense_category_id" class="input-field w-40" @change="reload">
          <option :value="null">ทุกประเภท</option>
          <option v-for="c in categoryStore.expenseCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
        </select>
      </div>
      <RouterLink to="/expenses/create" class="btn-primary">+ เพิ่มรายการ</RouterLink>
    </div>

    <!-- Desktop table -->
    <div class="card hidden md:block overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="text-left text-gray-500 border-b">
            <th class="py-2 pr-3">เดือนบิล</th>
            <th class="py-2 pr-3">ประเภท</th>
            <th class="py-2 pr-3">หมวดเงิน</th>
            <th class="py-2 pr-3 text-right">จำนวนเงิน</th>
            <th class="py-2 pr-3">เลขที่ใบแจ้งหนี้</th>
            <th class="py-2 pr-3"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="e in expenseStore.items" :key="e.id" class="border-b last:border-0 hover:bg-gray-50">
            <td class="py-2 pr-3">{{ e.billing_month }}</td>
            <td class="py-2 pr-3">{{ e.expenseCategory?.name }}</td>
            <td class="py-2 pr-3">{{ e.budgetCategory?.name }}</td>
            <td class="py-2 pr-3 text-right">{{ Number(e.amount).toLocaleString('th-TH', {minimumFractionDigits:2}) }}</td>
            <td class="py-2 pr-3">{{ e.invoice_no || '-' }}</td>
            <td class="py-2 pr-3 text-right whitespace-nowrap">
              <RouterLink :to="`/expenses/${e.id}/edit`" class="text-primary-600 hover:underline mr-3">แก้ไข</RouterLink>
              <button @click="handleDelete(e.id)" class="text-red-600 hover:underline">ลบ</button>
            </td>
          </tr>
          <tr v-if="!expenseStore.items.length">
            <td colspan="6" class="py-6 text-center text-gray-400">ไม่มีรายการ</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Mobile card list -->
    <div class="md:hidden space-y-3">
      <div v-for="e in expenseStore.items" :key="e.id" class="card">
        <div class="flex justify-between items-start">
          <div>
            <p class="font-semibold">{{ e.expenseCategory?.name }}</p>
            <p class="text-xs text-gray-500">{{ e.budgetCategory?.name }} · {{ e.billing_month }}</p>
          </div>
          <p class="font-bold text-primary-700">{{ Number(e.amount).toLocaleString('th-TH', {minimumFractionDigits:2}) }}</p>
        </div>
        <div class="flex gap-3 mt-2 text-sm">
          <RouterLink :to="`/expenses/${e.id}/edit`" class="text-primary-600">แก้ไข</RouterLink>
          <button @click="handleDelete(e.id)" class="text-red-600">ลบ</button>
        </div>
      </div>
      <p v-if="!expenseStore.items.length" class="text-center text-gray-400 py-6">ไม่มีรายการ</p>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue';
import { useExpenseStore } from '../stores/expense';
import { useCategoryStore } from '../stores/category';

const expenseStore = useExpenseStore();
const categoryStore = useCategoryStore();

const filters = reactive({
  year: new Date().getFullYear(),
  month: null,
  expense_category_id: null,
});

async function reload() {
  const params = {};
  if (filters.year) params.year = filters.year;
  if (filters.month) params.month = filters.month;
  if (filters.expense_category_id) params.expense_category_id = filters.expense_category_id;
  await expenseStore.fetchList(params);
}

async function handleDelete(id) {
  if (confirm('ยืนยันการลบรายการนี้?')) {
    await expenseStore.remove(id);
  }
}

onMounted(async () => {
  if (!categoryStore.expenseCategories.length) await categoryStore.fetchExpenseCategories();
  await reload();
});
</script>
