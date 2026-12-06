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

<style scoped lang="scss">
.header {
  position: sticky;
  top: 0;
  z-index: 100;

  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;

  width: 100%;
  height: 64px;
  padding: 0 32px;

  background: #222222;
  border: 2px solid #444;
  border-top: none;
  border-radius: 0 0 8px 8px;

  .details {
    font-size: 16px;
    font-weight: 500;
    color: white;
  }

  .nav {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 16px;
  }

  a {
    color: #bdbdbd;
    text-decoration: none;

    &.disabled {
      color: #666;
      pointer-events: none;
      cursor: default;
    }

    &:hover:not(.disabled) {
      color: white;
    }

    &:active:not(.disabled) {
      animation: jiggle 0.4s ease-in-out;
    }
  }

  .connect {
    display: flex;
    justify-content: flex-end;
  }

  .connect-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 9px 18px;
    border: 1px solid #666;
    border-radius: 6px;
    background: transparent;
    color: white;
    font-size: 13px;
    text-decoration: none;
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover {
      background: #333;
    }

    &:active {
      animation: jiggle 0.4s ease-in-out;
    }
  }

  .menu-toggle,
  .mobile-nav,
  .mobile-connect {
    display: none;
  }
}

@keyframes jiggle {
  0%,
  100% {
    transform: rotate(0deg);
  }

  25% {
    transform: rotate(-3deg);
  }

  50% {
    transform: rotate(3deg);
  }

  75% {
    transform: rotate(-2deg);
  }
}

@media (max-width: 600px) {
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 14px;

    .menu-toggle {
      display: flex;
      flex: 1;
      justify-content: flex-start;
      padding: 0;
      border: none;
      background: transparent;
      color: white;
      font-size: 24px;
      cursor: pointer;
    }

    .details {
      display: flex;
      flex: 1;
      justify-content: center;
      text-align: center;
      white-space: nowrap;
      font-size: 14px;
    }

    .desktop-nav,
    .desktop-connect {
      display: none;
    }

    .mobile-connect {
      display: flex;
      flex: 1;
      justify-content: flex-end;

      .connect-button {
        padding: 8px 10px;
        font-size: 11px;
        white-space: nowrap;
      }
    }

    .mobile-nav {
      position: absolute;
      top: 62px;
      left: -2px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      width: calc(100% + 4px);
      padding: 24px 20px;
      background: #222222;
      border: 2px solid #444;
      border-top: none;
      border-radius: 0 0 8px 8px;

      a {
        font-size: 15px;
      }
    }
  }
}
</style>
