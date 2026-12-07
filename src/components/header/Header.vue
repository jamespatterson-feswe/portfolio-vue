<script setup lang="ts">
import { ref, watch } from 'vue'
import { useUserStore } from '@/stores/user.store'
import { useRoute } from 'vue-router'

import RouterLinks from '@/components/router-links/Router-Links.vue'

import { CONNECT, MENUS } from '@/constants/header/Header.constants'

const route = useRoute()
const userStore = useUserStore()

const isMenuOpen = ref(false)

/** monitor existing path | if changed => close menu */
watch(
  () => route.path,
  () => {
    isMenuOpen.value = false
  },
)

/**
 * @description To toggle the menu open/close
 *
 * @function toggleMenu
 * @returns { void }
 */
const toggleMenu = () => (isMenuOpen.value = !isMenuOpen.value)
</script>

<template>
  <header class="header">
    <button
      class="menu-toggle"
      type="button"
      :aria-expanded="isMenuOpen"
      aria-label="Toggle navigation"
      @click="toggleMenu"
    >
      <span>{{ isMenuOpen ? MENUS.close : MENUS.open }}</span>
    </button>

    <div class="details">
      <span>{{ userStore.name }}</span>
    </div>

    <nav class="nav desktop-nav">
      <RouterLinks />
    </nav>

    <nav v-if="isMenuOpen" class="mobile-nav">
      <RouterLinks />
    </nav>

    <div class="connect">
      <a :href="CONNECT.mailto" class="connect-button">
        {{ CONNECT.text }}
      </a>
    </div>
  </header>
</template>

<style lang="scss" src="@/assets/styles/header/Header.scss"></style>
