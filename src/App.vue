<script setup lang="ts">
import Header from '@/components/header/Header.vue'
</script>

<template>
  <div class="app-shell">
    <Header />

    <main class="page-content">
      <RouterView />
    </main>
  </div>
</template>
