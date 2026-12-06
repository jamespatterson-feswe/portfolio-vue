<script setup lang="ts">
import { ref, watch } from 'vue'
import { useUserStore } from '@/stores/user'
import { useRoute } from 'vue-router'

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
      <span>{{ isMenuOpen ? '✕' : '☰' }}</span>
    </button>

    <div class="details">
      <span>{{ userStore.user.name }}</span>
    </div>

    <nav class="nav desktop-nav">
      <RouterLink to="/" :class="{ disabled: route.path === '/' }">Home</RouterLink>
      <RouterLink to="/about" :class="{ disabled: route.path === '/about' }">About</RouterLink>
      <RouterLink to="/experience" :class="{ disabled: route.path === '/experience' }">
        Experience
      </RouterLink>
      <RouterLink to="/projects" :class="{ disabled: route.path === '/projects' }">
        Projects
      </RouterLink>
    </nav>

    <div class="connect desktop-connect">
      <a
        href="mailto:jamespatterson.swe@gmail.com?subject=Portfolio%20Inquiry"
        class="connect-button"
      >
        Let's Connect
      </a>
    </div>

    <div class="connect mobile-connect">
      <a
        href="mailto:jamespatterson.swe@gmail.com?subject=Portfolio%20Inquiry"
        class="connect-button"
      >
        Let's Connect
      </a>
    </div>

    <nav v-if="isMenuOpen" class="mobile-nav">
      <RouterLink to="/" :class="{ disabled: route.path === '/' }">Home</RouterLink>
      <RouterLink to="/about" :class="{ disabled: route.path === '/about' }">About</RouterLink>
      <RouterLink to="/experience" :class="{ disabled: route.path === '/experience' }">
        Experience
      </RouterLink>
      <RouterLink to="/projects" :class="{ disabled: route.path === '/projects' }">
        Projects
      </RouterLink>
    </nav>
  </header>
</template>

<style lang="scss" src="@/assets/styles/header/Header.scss"></style>
