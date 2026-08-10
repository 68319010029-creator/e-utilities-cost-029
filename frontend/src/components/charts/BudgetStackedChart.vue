<template>
  <Bar :data="chartData" :options="options" />
</template>

<script setup>
import { computed } from 'vue';
import { Bar } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const props = defineProps({
  items: { type: Array, required: true }, // [{name, total}]
});

const palette = ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];

const chartData = computed(() => ({
  labels: props.items.map((i) => i.name),
  datasets: [
    {
      label: 'ยอดรวม (บาท)',
      data: props.items.map((i) => i.total),
      backgroundColor: props.items.map((_, i) => palette[i % palette.length]),
      borderRadius: 6,
    },
  ],
}));

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: { y: { beginAtZero: true } },
};
</script>
