<template>
  <div class="space-y-6">
    <div class="card flex flex-wrap items-end gap-3">
      <div>
        <label class="block text-sm font-medium mb-1">ปีที่ 1</label>
        <select v-model.number="year1" class="input-field w-28">
          <option v-for="y in years" :key="y" :value="y">{{ y }}</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">ปีที่ 2</label>
        <select v-model.number="year2" class="input-field w-28">
          <option v-for="y in years" :key="y" :value="y">{{ y }}</option>
        </select>
      </div>
      <button class="btn-primary" @click="loadCompare">เปรียบเทียบ</button>
    </div>

    <div class="card">
      <h3 class="font-semibold mb-3">เปรียบเทียบยอดรายเดือน {{ year1 }} vs {{ year2 }}</h3>
      <div class="h-72">
        <CompareBarChart v-if="compareData" :year1="year1" :year2="year2" :monthly1="compareData.monthly1" :monthly2="compareData.monthly2" />
      </div>
    </div>

    <div class="card overflow-x-auto">
      <table class="w-full text-sm" v-if="compareData">
        <thead>
          <tr class="text-left text-gray-500 border-b">
            <th class="py-2 pr-3">เดือน</th>
            <th class="py-2 pr-3 text-right">{{ year1 }}</th>
            <th class="py-2 pr-3 text-right">{{ year2 }}</th>
            <th class="py-2 pr-3 text-right">ผลต่าง</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(m, idx) in monthLabels" :key="idx" class="border-b last:border-0">
            <td class="py-2 pr-3">{{ m }}</td>
            <td class="py-2 pr-3 text-right">{{ fmt(compareData.monthly1[idx]) }}</td>
            <td class="py-2 pr-3 text-right">{{ fmt(compareData.monthly2[idx]) }}</td>
            <td class="py-2 pr-3 text-right" :class="diffColor(idx)">{{ fmt(compareData.monthly2[idx] - compareData.monthly1[idx]) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import CompareBarChart from '../components/charts/CompareBarChart.vue';
import { useExpenseStore } from '../stores/expense';

const expenseStore = useExpenseStore();
const currentYear = new Date().getFullYear();
const year1 = ref(currentYear - 1);
const year2 = ref(currentYear);
const years = Array.from({ length: 6 }, (_, i) => currentYear - i);
const compareData = ref(null);
const monthLabels = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

function fmt(v) {
  return Number(v || 0).toLocaleString('th-TH', { minimumFractionDigits: 2 });
}
function diffColor(idx) {
  const d = compareData.value.monthly2[idx] - compareData.value.monthly1[idx];
  return d > 0 ? 'text-red-600' : d < 0 ? 'text-green-600' : '';
}

async function loadCompare() {
  compareData.value = await expenseStore.fetchCompare(year1.value, year2.value);
}

onMounted(loadCompare);
</script>
