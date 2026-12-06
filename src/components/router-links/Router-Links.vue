<script setup lang="ts">
import { useRoute } from 'vue-router'
import { PATHS } from '@/constants/header/header.constants'

const route = useRoute()
</script>

<template>
  <div v-for="(value, key) in PATHS" :key="key">
    <RouterLink :to="value?.path" :class="{ disabled: route.path === value?.path }">{{
      value?.text
    }}</RouterLink>
  </div>
</template>
