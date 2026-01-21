<script setup lang="ts">
const isLoginOpen = useLoginModal()
</script>

<template>
  <div class="font-sans antialiased text-gray-800 bg-brand-light min-h-screen selection:bg-brand-red selection:text-white overflow-x-hidden">
    
    <TheNavbar />
    
    <main>
      <NuxtPage />
      
      <TheFooter />
    </main>

    <LazyLoginModal v-if="isLoginOpen" :is-open="isLoginOpen" @close="isLoginOpen = false" />
  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
}

::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #111;
}
::-webkit-scrollbar-thumb {
  background: #690A0A;
  border-radius: 4px;
}

.page-enter-active,
.page-leave-active {
  transition: opacity 0.4s ease, filter 0.4s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(4px);
}
</style>