<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div class="card w-full max-w-sm">
      <h1 class="text-xl font-bold text-primary-700 mb-1 text-center">สร้างบัญชีผู้ใช้ใหม่</h1>
      <p class="text-sm text-gray-500 text-center mb-6">ลงทะเบียนเพื่อเข้าใช้งานระบบ</p>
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
    await authService.register(username.value, password.value, full_name.value);
    // auto-login after successful registration
    await auth.login(username.value, password.value);
    router.push(route.query.redirect || '/');
  } catch (e) {
    error.value = e.response?.data?.message || 'ลงทะเบียนไม่สำเร็จ';
  } finally {
    loading.value = false;
  }
}
</script>
