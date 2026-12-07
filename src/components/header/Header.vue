<script setup lang="ts">
import { ref, watch } from 'vue'
import { useUserStore } from '@/stores/user.store'
import { useRoute } from 'vue-router'

import ConnectModal from '@/components/connect-modal/ConnectModal.vue'
import RouterLinks from '@/components/router-links/Router-Links.vue'

import { CONNECT, MENUS } from '@/constants/header/Header.constants'

const route = useRoute()
const userStore = useUserStore()

const isMenuOpen = ref(false)
const isModalOpen = ref(false)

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

/**
 * @description To toggle the modal open/close
 *
 * @function toggleModal
 * @returns { void }
 */
const toggleModal = () => (isModalOpen.value = !isModalOpen.value)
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

    <!-- <div class="connect">
      <a :href="CONNECT.mailto" class="connect-button">
        {{ CONNECT.text }}
      </a>
    </div> -->
    <div class="connect">
      <button class="connect-button" type="button" @click="toggleModal">
        {{ CONNECT.text }}
      </button>
    </div>
  </header>

  <!-- isOpen is the child's input -->
  <ConnectModal :is-open="isModalOpen" @close="toggleModal" />
</template>

<style lang="scss" src="@/assets/styles/header/Header.scss"></style>
