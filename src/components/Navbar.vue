<script setup>
import logo from '@/assets/img/logo.png';
import { RouterLink, useRoute } from 'vue-router';
import router from '@/router'; // router, not routes

// Only include routes that should be in the navbar
const navRoutes = router.options.routes.filter(
  (r) => r.type === 'navbar'
  
);


const isActiveLink = (path) => {
  const route = useRoute();
  return route.path === path;
};
</script>

<template>
  <nav class="bg-green-700 border-b border-green-500">
    <div class="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
      <div class="flex h-20 items-center justify-between">
        <div class="flex flex-1 items-center justify-center md:items-stretch md:justify-start">
          <!-- Logo -->
          <RouterLink to="/" class="flex flex-shrink-0 items-center mr-4">
            <img class="h-10 w-auto" :src="logo" alt="Vue Jobs" />
            <span class="hidden md:block text-white text-2xl font-bold ml-2">
              Vue Jobs
            </span>
          </RouterLink>

          <!-- Navbar Links -->
          <div class="md:ml-auto">
            <div class="flex space-x-2">
              <RouterLink
                v-for="route in navRoutes"
                :key="route.path"
                :to="route.path"
                :class="[
                  isActiveLink(route.path) && 'bg-gray-900',
                  'text-white',
                  'hover:text-white',
                  'rounded-md',
                  'px-3',
                  'py-2'
                ]"
              >
                {{ route.name }}
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>
