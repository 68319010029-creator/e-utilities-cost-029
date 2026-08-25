<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-primary-50 px-4 py-10 lg:px-8">
    <div class="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
      <div class="grid min-h-[760px] lg:grid-cols-2">
        <div class="hidden lg:flex flex-col justify-between bg-primary-700 p-10 text-white">
          <div>
            <div class="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-[0.2em] uppercase">
              Utility Expense Tracking
            </div>
            <h1 class="mt-8 text-4xl font-bold leading-tight">ระบบติดตามค่าสาธารณูปโภค</h1>
            <p class="mt-4 max-w-md text-sm text-primary-50 leading-7">
              ติดตามค่าใช้จ่าย งบประมาณ และประเภทรายการต่าง ๆ อย่างเป็นระบบ เพื่อช่วยให้การบริหารจัดการงบประมาณของหน่วยงานทำได้เร็วและแม่นยำขึ้น
            </p>
          </div>

          <div class="grid gap-3 text-sm text-primary-50">
            <div class="rounded-2xl border border-white/10 bg-white/5 p-4">• จัดการประเภทรายจ่ายและหมวดงบประมาณ</div>
            <div class="rounded-2xl border border-white/10 bg-white/5 p-4">• ดูสรุปค่าใช้จ่ายและรายงานย้อนหลัง</div>
            <div class="rounded-2xl border border-white/10 bg-white/5 p-4">• ควบคุมการใช้จ่ายได้แบบเรียลไทม์</div>
          </div>
        </div>

        <div class="flex items-center justify-center p-6 sm:p-10">
          <div class="w-full max-w-md">
            <div class="mb-8 text-center lg:text-left">
              <p class="text-sm font-medium uppercase tracking-[0.25em] text-primary-600">Welcome</p>
              <h2 class="mt-2 text-3xl font-bold text-gray-900">เข้าสู่ระบบ</h2>
            </div>

            <form @submit.prevent="handleLogin" class="space-y-4">
              <div>
                <label class="block text-sm font-medium mb-1">ชื่อผู้ใช้</label>
                <input v-model="username" type="text" class="input-field" required autofocus />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">รหัสผ่าน</label>
                <input v-model="password" type="password" class="input-field" required />
              </div>
              <p v-if="error" class="text-sm text-red-600">{{ error }}</p>
              <button type="submit" class="btn-primary w-full" :disabled="loading">
                {{ loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ' }}
              </button>

              <router-link :to="{ name: 'register' }" class="btn-secondary w-full text-center block">
                สมัครสมาชิก
              </router-link>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const username = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

async function handleLogin() {
  error.value = '';
  loading.value = true;
  try {
    await auth.login(username.value, password.value);
    router.push(route.query.redirect || '/');
  } catch (e) {
    error.value = e.response?.data?.message || 'เข้าสู่ระบบไม่สำเร็จ';
  } finally {
    loading.value = false;
  }
}
</script>
