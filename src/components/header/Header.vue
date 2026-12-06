<script setup lang="ts">
import { ref, watch } from 'vue'
import { useUserStore } from '@/stores/user'
import { useRoute } from 'vue-router'
import { CONNECT, MENUS, PATHS } from '@/constants/header/header.constants'

const route = useRoute()
const userStore = useUserStore()

const isMenuOpen = ref(false)

watch(
  () => route.path,
  () => {
    isMenuOpen.value = false
  },
)
</script>

<template>
  <header class="header">
    <button
      class="menu-toggle"
      type="button"
      :aria-expanded="isMenuOpen"
      aria-label="Toggle navigation"
      @click="isMenuOpen = !isMenuOpen"
    >
      <span>{{ isMenuOpen ? MENUS.close : MENUS.open }}</span>
    </button>

    <div class="details">
      <span>{{ userStore.name }}</span>
    </div>

    <nav class="nav desktop-nav">
      <div v-for="(value, key) in PATHS" :key="key">
        <RouterLink :to="value?.path" :class="{ disabled: route.path === value?.path }">{{
          value?.text
        }}</RouterLink>
      </div>
    </nav>

    <div class="connect">
      <a :href="CONNECT.mailto" class="connect-button">
        {{ CONNECT.text }}
      </a>
    </div>

    <nav v-if="isMenuOpen" class="mobile-nav">
      <div v-for="(value, key) in PATHS" :key="key">
        <RouterLink :to="value?.path" :class="{ disabled: route.path === value?.path }">{{
          value?.text
        }}</RouterLink>
      </div>
    </nav>
  </header>
</template>

<style lang="scss" src="@/assets/styles/header/Header.scss"></style>
