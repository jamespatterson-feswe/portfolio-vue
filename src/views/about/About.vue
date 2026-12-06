<script setup lang="ts">
import { ref } from 'vue'

const message = ref('About me')
</script>

<template>
  <h1>{{ message }}</h1>
</template>

<style scoped lang="scss">
h1 {
  color: red;
}
</style>
