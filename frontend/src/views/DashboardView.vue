<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <label class="text-sm text-gray-500">ปี:</label>
        <select v-model.number="year" class="input-field w-28" @change="loadAll">
          <option v-for="y in years" :key="y" :value="y">{{ y }}</option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="card">
        <p class="text-xs text-gray-500">ยอดรวมเดือนนี้</p>
        <p class="text-xl font-bold text-primary-700">{{ formatBaht(summary?.currentMonth) }}</p>
      </div>
      <div class="card">
        <p class="text-xs text-gray-500">ยอดรวมเดือนก่อน</p>
        <p class="text-xl font-bold">{{ formatBaht(summary?.prevMonth) }}</p>
      </div>
      <div class="card">
        <p class="text-xs text-gray-500">เปลี่ยนแปลง</p>
        <p class="text-xl font-bold" :class="changeColor">{{ summary?.changePercent ?? 0 }}%</p>
      </div>
      <div class="card">
        <p class="text-xs text-gray-500">ยอดรวมปีนี้</p>
        <p class="text-xl font-bold">{{ formatBaht(summary?.yearTotal) }}</p>
      </div>
    </div>

    <div class="card">
      <h3 class="font-semibold mb-3">ยอดรายเดือน</h3>
      <div class="h-72">
        <MonthlyBarChart v-if="summary" :monthly="summary.monthly" />
      </div>
    </div>

    <div class="grid md:grid-cols-2 gap-6">
      <div class="card">
        <h3 class="font-semibold mb-3">สัดส่วนตามประเภทค่าใช้จ่าย</h3>
        <div class="h-64">
          <CategoryPieChart v-if="byCategory.length" :items="byCategory" />
          <p v-else class="text-sm text-gray-400">ไม่มีข้อมูล</p>
        </div>
      </div>
      <div class="card">
        <h3 class="font-semibold mb-3">แยกตามหมวดเงิน</h3>
        <div class="h-64">
          <BudgetStackedChart v-if="byBudget.length" :items="byBudget" />
          <p v-else class="text-sm text-gray-400">ไม่มีข้อมูล</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useExpenseStore } from '../stores/expense';
import MonthlyBarChart from '../components/charts/MonthlyBarChart.vue';
import CategoryPieChart from '../components/charts/CategoryPieChart.vue';
import BudgetStackedChart from '../components/charts/BudgetStackedChart.vue';

const expenseStore = useExpenseStore();
const currentYear = new Date().getFullYear();
const year = ref(currentYear);
const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

const summary = computed(() => expenseStore.dashboardSummary);
const byCategory = computed(() => expenseStore.byCategory);
const byBudget = computed(() => expenseStore.byBudget);

const changeColor = computed(() => {
  const c = summary.value?.changePercent ?? 0;
  return c > 0 ? 'text-red-600' : c < 0 ? 'text-green-600' : 'text-gray-600';
});

function formatBaht(v) {
  if (v == null) return '-';
  return Number(v).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' บาท';
}

async function loadAll() {
  await Promise.all([
    expenseStore.fetchSummary(year.value),
    expenseStore.fetchByCategory(year.value),
    expenseStore.fetchByBudget(year.value),
  ]);
}

onMounted(loadAll);
</script>
