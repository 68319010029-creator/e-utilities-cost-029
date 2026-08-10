<template>
  <div>
    <ExpenseForm :model-value="existing" @submit="handleSubmit" @cancel="router.push('/expenses')" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../services/api';
import { useExpenseStore } from '../stores/expense';
import ExpenseForm from '../components/forms/ExpenseForm.vue';

const route = useRoute();
const router = useRouter();
const expenseStore = useExpenseStore();
const existing = ref({});

onMounted(async () => {
  if (route.params.id) {
    const { data } = await api.get(`/expenses/${route.params.id}`);
    existing.value = data;
  }
});

async function handleSubmit(payload) {
  if (route.params.id) {
    await expenseStore.update(route.params.id, payload);
  } else {
    await expenseStore.create(payload);
  }
  router.push('/expenses');
}
</script>
