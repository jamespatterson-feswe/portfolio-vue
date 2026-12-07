<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/stores/user.store'

import portrait from '@/assets/images/profile_photo.jpg'

const userStore = useUserStore()

const skills = computed(() => {
  return userStore?.skills?.slice(0, 12).map((skill, index) => ({
    ...skill,
    ...userStore?.animationSkills(index),
  }))
})
</script>

<template>
  <div class="main-container">
    <div class="portrait">
      <img :src="portrait" alt="Portrait of James Patterson" />
    </div>

    <div class="intro">
      <h1>{{ userStore.introDetails.title }}</h1>

      <h2>{{ userStore.introDetails.intro }}</h2>

      <p>{{ userStore.introDetails.showcasedSkills }}</p>

      <div class="resume-download">
        <p>{{ userStore.introDetails.downloadText }}</p>

        <div class="resume-buttons">
          <a :href="userStore.introDetails.downloadType.pdf.link" download class="resume-button">
            {{ userStore.introDetails.downloadType.pdf.text }}
          </a>

          <a :href="userStore.introDetails.downloadType.docx.link" download class="resume-button">
            {{ userStore.introDetails.downloadType.docx.text }}
          </a>
        </div>
      </div>
    </div>

    <div class="skills-background">
      <div
        v-for="skill in skills"
        :key="skill.name"
        class="skill"
        :style="{
          left: `${skill.left}%`,
          animationDuration: `${skill.duration}s`,
          animationDelay: `${skill.delay}s`,
          '--rotation': `${skill.rotation}deg`,
          zIndex: skill.zIndex,
          opacity: skill.opacity,
        }"
      >
        <span>{{ skill?.name }}</span>
        <span>{{ skill?.experience }} years exp</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" src="@/assets/styles/main/Main.scss"></style>
