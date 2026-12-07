<script setup lang="ts">
import { PROJECTS_CONSTANTS as projects } from '@/constants/projects/Projects.constants'
import shadow from '@/assets/images/shadow.jpg'
</script>

<template>
  <section class="projects">
    <header class="projects-header">
      <h1>{{ projects.header.heading }}</h1>
    </header>

    <article class="projects-content">
      <section class="projects-section">
        <h2>{{ projects.actuallyMi.heading }}</h2>
        <div class="project-links">
          <a :href="projects.actuallyMi.backend.repo" target="_blank" rel="noopener noreferrer">
            {{ projects.actuallyMi.backend.title }}
          </a>

          <a :href="projects.actuallyMi.frontend.repo" target="_blank" rel="noopener noreferrer">
            {{ projects.actuallyMi.frontend.title }}
          </a>
        </div>
        <p>
          {{ projects.actuallyMi.messages.why }}
        </p>
        <p>
          {{ projects.actuallyMi.messages.backend }}
        </p>
        <p>
          {{ projects.actuallyMi.messages.frontend }}
        </p>
        <p>
          {{ projects.actuallyMi.messages.final }}
        </p>
      </section>

      <section class="projects-section">
        <h2>{{ projects.memoryCard.heading }}</h2>
        <div class="project-links">
          <a :href="projects.memoryCard.repo" target="_blank" rel="noopener noreferrer">
            {{ projects.memoryCard.title }}
          </a>
        </div>
        <p>
          {{ projects.memoryCard.messages.why }}
        </p>
        <p>
          {{ projects.memoryCard.messages.info }}
        </p>
        <p>
          {{ projects.memoryCard.messages.final }}
        </p>
      </section>

      <section class="projects-section">
        <h2>{{ projects.gameEngine.heading }}</h2>
        <div class="project-links">
          <a :href="projects.gameEngine.repo" target="_blank" rel="noopener noreferrer">
            {{ projects.gameEngine.title }}
          </a>
        </div>
        <p>
          {{ projects.gameEngine.messages.why }}
        </p>
        <p>
          {{ projects.gameEngine.messages.info }}
        </p>
        <p>
          {{ projects.gameEngine.messages.final }}
        </p>
      </section>

      <section class="projects-section">
        <h2>{{ projects.weather.heading }}</h2>
        <div class="project-links">
          <a :href="projects.weather.repo" target="_blank" rel="noopener noreferrer">
            {{ projects.weather.title }}
          </a>
        </div>
        <p>
          {{ projects.weather.messages.why }}
        </p>
        <p>
          {{ projects.weather.messages.info }}
        </p>
        <p>
          {{ projects.weather.messages.final }}
        </p>
      </section>

      <section class="projects-section">
        <h2>{{ projects.shadow.heading }}</h2>

        <div class="project-links">
          <p>
            {{ projects.shadow.title }}
          </p>
        </div>

        <img :src="shadow" alt="Shadow" class="project-image" />

        <p>
          {{ projects.shadow.messages.why }}
        </p>
        <p>
          {{ projects.shadow.messages.info }}
        </p>
        <p>
          {{ projects.shadow.messages.additionalInfo }}
        </p>
        <p>
          {{ projects.shadow.messages.final }}
        </p>
      </section>
    </article>
  </section>
</template>

<style lang="scss" src="@/assets/styles/projects/Projects.scss"></style>
