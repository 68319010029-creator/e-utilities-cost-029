<template>
  <form @submit.prevent="submit" class="card space-y-4 max-w-2xl">
    <div>
      <label class="block text-sm font-medium mb-1">ประเภทค่าใช้จ่าย</label>
      <select v-model="form.expense_category_id" class="input-field" required>
        <option disabled value="">-- เลือกประเภท --</option>
        <option v-for="c in categoryStore.expenseCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>
    </div>
    <div>
      <label class="block text-sm font-medium mb-1">หมวดเงินที่เบิก</label>
      <select v-model="form.budget_category_id" class="input-field" required>
        <option disabled value="">-- เลือกหมวดเงิน --</option>
        <option v-for="b in categoryStore.budgetCategories" :key="b.id" :value="b.id">{{ b.name }}</option>
      </select>
    </div>
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium mb-1">จำนวนเงิน (บาท)</label>
        <input v-model.number="form.amount" type="number" step="0.01" min="0" class="input-field" required />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">เดือนของบิล</label>
        <input v-model="form.billing_month" type="month" class="input-field" required />
      </div>
    </div>
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium mb-1">วันที่ชำระจริง</label>
        <input v-model="form.paid_date" type="date" class="input-field" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">เลขที่ใบแจ้งหนี้</label>
        <input v-model="form.invoice_no" type="text" class="input-field" />
      </div>
    </div>
    <div>
      <label class="block text-sm font-medium mb-1">หมายเหตุ</label>
      <textarea v-model="form.note" class="input-field" rows="3"></textarea>
    </div>
    <div class="flex gap-3">
      <button type="submit" class="btn-primary">บันทึก</button>
      <button type="button" class="btn-secondary" @click="$emit('cancel')">ยกเลิก</button>
    </div>
  </form>
</template>

<script setup>
import { reactive, watch, onMounted } from 'vue';
import { useCategoryStore } from '../../stores/category';

const props = defineProps({
  modelValue: { type: Object, default: () => ({}) },
});
const emit = defineEmits(['submit', 'cancel']);

const categoryStore = useCategoryStore();

const form = reactive({
  expense_category_id: '',
  budget_category_id: '',
  amount: null,
  billing_month: '',
  paid_date: '',
  invoice_no: '',
  note: '',
});

watch(
  () => props.modelValue,
  (val) => {
    if (val && val.id) {
      Object.assign(form, {
        expense_category_id: val.expense_category_id,
        budget_category_id: val.budget_category_id,
        amount: val.amount,
        billing_month: val.billing_month?.slice(0, 7),
        paid_date: val.paid_date || '',
        invoice_no: val.invoice_no || '',
        note: val.note || '',
      });
    }
  },
  { immediate: true }
);

onMounted(async () => {
  if (!categoryStore.expenseCategories.length) await categoryStore.fetchExpenseCategories();
  if (!categoryStore.budgetCategories.length) await categoryStore.fetchBudgetCategories();
});

function submit() {
  const payload = { ...form, billing_month: `${form.billing_month}-01` };
  emit('submit', payload);
}
</script>
