<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-primary-50 px-4 py-10 lg:px-8">
    <div class="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
      <div class="grid min-h-[760px] lg:grid-cols-2">
        <div class="hidden lg:flex flex-col justify-between bg-primary-700 p-10 text-white">
          <div>
            <div class="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-[0.2em] uppercase">
              Utility Expense Tracking
            </div>
            <h1 class="mt-8 text-4xl font-bold leading-tight">สร้างบัญชีผู้ใช้ใหม่</h1>
            <p class="mt-4 max-w-md text-sm text-primary-50 leading-7">
              เริ่มต้นใช้งานระบบติดตามค่าใช้จ่ายและงบประมาณของหน่วยงานได้ทันที เพื่อติดตามความเคลื่อนไหวและสรุปผลลัพธ์ได้อย่างมีประสิทธิภาพ
            </p>
          </div>

          <div class="grid gap-3 text-sm text-primary-50">
            <div class="rounded-2xl border border-white/10 bg-white/5 p-4">• ระบุรายละเอียดประเภทรายจ่ายและหมวดงบประมาณ</div>
            <div class="rounded-2xl border border-white/10 bg-white/5 p-4">• สร้างรายงานค่าใช้จ่ายแบบครบถ้วน</div>
            <div class="rounded-2xl border border-white/10 bg-white/5 p-4">• เรียกดูข้อมูลได้แบบง่ายและสะดวก</div>
          </div>
        </div>

        <div class="flex items-center justify-center p-6 sm:p-10">
          <div class="w-full max-w-md">
            <div class="mb-8 text-center lg:text-left">
              <p class="text-sm font-medium uppercase tracking-[0.25em] text-primary-600">Register</p>
              <h2 class="mt-2 text-3xl font-bold text-gray-900">สมัครสมาชิก</h2>
            </div>

            <form @submit.prevent="handleRegister" class="space-y-4">
              <div>
                <label class="block text-sm font-medium mb-1">ชื่อผู้ใช้</label>
                <input v-model="username" type="text" class="input-field" required autofocus />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">ชื่อ-สกุล (ไม่บังคับ)</label>
                <input v-model="full_name" type="text" class="input-field" />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">รหัสผ่าน</label>
                <input v-model="password" type="password" class="input-field" required />
              </div>
              <p v-if="error" class="text-sm text-red-600">{{ error }}</p>
              <button type="submit" class="btn-primary w-full" :disabled="loading">
                {{ loading ? 'กำลังลงทะเบียน...' : 'ลงทะเบียน' }}
              </button>
            </form>

            <p class="mt-6 text-center text-sm text-gray-600">
              มีบัญชีแล้ว?
              <router-link :to="{ name: 'login' }" class="font-semibold text-primary-700 hover:text-primary-800">
                เข้าสู่ระบบ
              </router-link>
            </p>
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
import authService from '../services/auth.service';

const username = ref('');
const password = ref('');
const full_name = ref('');
const error = ref('');
const loading = ref(false);

const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

async function handleRegister() {
  error.value = '';
  loading.value = true;
  try {
    await auth.register(username.value, password.value, full_name.value);
    router.push(route.query.redirect || '/');
  } catch (e) {
    error.value = e.response?.data?.message || 'ลงทะเบียนไม่สำเร็จ';
  } finally {
    loading.value = false;
  }
}
</script>
