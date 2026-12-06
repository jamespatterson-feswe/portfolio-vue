<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const visibleSkills = computed(() => {
  return userStore?.user?.skills?.slice(0, 12).map((skill, index) => ({
    ...skill,
    ...userStore.animationSkills(index),
  }))
})
</script>

<template>
  <div class="main-container">
    <div class="skills-background">
      <div
        v-for="skill in visibleSkills"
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
