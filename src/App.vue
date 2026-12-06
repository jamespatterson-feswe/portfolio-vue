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

<style lang="scss">
* {
  box-sizing: border-box;
}

html,
body,
#app {
  width: 100%;
  min-height: 100%;
  margin: 0;
}

body {
  background: #151515;
}

.app-shell {
  width: 100%;
  min-height: 100vh;
  background: #151515;
}

.page-content {
  width: 100%;
  min-height: calc(100vh - 64px);
}
</style>
