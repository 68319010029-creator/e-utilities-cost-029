<template>
  <Bar :data="chartData" :options="options" />
</template>

<script setup>
import { computed } from 'vue';
import { Bar } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const props = defineProps({
  year1: { type: Number, required: true },
  year2: { type: Number, required: true },
  monthly1: { type: Array, required: true },
  monthly2: { type: Array, required: true },
});

const labels = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

const chartData = computed(() => ({
  labels,
  datasets: [
    { label: String(props.year1), backgroundColor: '#93c5fd', borderRadius: 6, data: props.monthly1 },
    { label: String(props.year2), backgroundColor: '#2563eb', borderRadius: 6, data: props.monthly2 },
  ],
}));

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { position: 'top' } },
  scales: { y: { beginAtZero: true } },
};
</script>
