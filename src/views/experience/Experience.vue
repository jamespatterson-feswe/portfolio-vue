<script setup lang="ts">
import { EXPERIENCE_CONSTANTS as experience } from '@/constants/experience/Experience.constants'
</script>

<template>
  <section class="experience">
    <header class="experience-header">
      <h1>{{ experience.header.heading }}</h1>
      <p>{{ experience.header.message }}</p>
    </header>

    <article class="experience-content">
      <section class="experience-section">
        <h2>{{ experience.architecture.heading }}</h2>
        <p>
          {{ experience.architecture.message }}
        </p>
      </section>

      <section class="experience-section">
        <h2>{{ experience.scaling.heading }}</h2>
        <p>
          {{ experience.scaling.message }}
        </p>
      </section>

      <section class="experience-section">
        <h2>{{ experience.backend.heading }}</h2>
        <p>
          {{ experience.backend.message }}
        </p>
      </section>

      <section class="experience-section">
        <h2>{{ experience.leadership.heading }}</h2>
        <p>
          {{ experience.leadership.message }}
        </p>
      </section>
    </article>
  </section>
</template>

<style lang="scss" src="@/assets/styles/experience/Experience.scss"></style>
