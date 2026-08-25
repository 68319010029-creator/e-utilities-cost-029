<template>
  <div v-if="isAuthPage">
    <router-view />
  </div>
  <div v-else class="min-h-screen flex flex-col md:flex-row bg-gray-50">
    <Sidebar class="hidden md:block" />
    <MobileMenu class="md:hidden" />
    <div class="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main class="flex-1 p-4 md:p-6 pb-20 md:pb-6">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import Sidebar from './components/layout/Sidebar.vue';
import Navbar from './components/layout/Navbar.vue';
import MobileMenu from './components/layout/MobileMenu.vue';

const route = useRoute();
const isAuthPage = computed(() => ['login', 'register'].includes(route.name));
</script>
