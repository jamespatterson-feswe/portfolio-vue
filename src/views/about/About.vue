<script setup lang="ts">
import { ABOUT_CONSTANTS as about } from '@/constants/about/About.constants'
</script>

<template>
  <section class="about">
    <header class="about-header">
      <h1>{{ about.header.heading }}</h1>
      <p>{{ about.header.message }}.</p>
    </header>

    <article class="about-content">
      <section class="about-section">
        <h2>{{ about.background.heading }}</h2>
        <p>
          {{ about.background.message }}
        </p>
      </section>

      <section class="about-section">
        <h2>{{ about.what.heading }}</h2>
        <p>
          {{ about.what.message }}
        </p>
        <p>
          {{ about.what.additional }}
        </p>
      </section>

      <section class="about-section">
        <h2>{{ about.how.heading }}</h2>
        <p>
          {{ about.how.message }}
        </p>
      </section>

      <section class="about-section">
        <h2>{{ about.beyond.heading }}</h2>
        <p>
          {{ about.beyond.message }}
        </p>
        <p>
          {{ about.beyond.additional }}
        </p>
      </section>
    </article>
  </section>
</template>

<style lang="scss" src="@/assets/styles/about/About.scss"></style>
