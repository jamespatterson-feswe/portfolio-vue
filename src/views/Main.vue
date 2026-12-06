<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/stores/user'

interface Skill {
  name: string
  experience: number
  left: number
  duration: number
  delay: number
  rotation: number
}

const userStore = useUserStore()
const message = computed(() => `${userStore.user.name}, ${userStore.user.title}`)

const skills: Skill[] = [
  { name: 'Angular', experience: 8 },
  { name: 'AngularJS', experience: 3 },
  { name: 'TypeScript', experience: 8 },
  { name: 'JavaScript', experience: 8 },
  { name: 'RxJS', experience: 8 },
  { name: 'React', experience: 4 },
  { name: 'NgRx', experience: 4 },
  { name: 'Nx', experience: 3 },
  { name: 'Angular Material', experience: 5 },
  { name: 'Bootstrap', experience: 5 },
  { name: 'Tailwind CSS', experience: 1 },
  { name: 'SCSS', experience: 8 },
  { name: 'CSS', experience: 8 },
  { name: 'Node.js', experience: 4 },
  { name: 'Express', experience: 2 },
  { name: 'Java', experience: 1 },
  { name: 'Spring Boot', experience: 1 },
  { name: 'Prisma ORM', experience: 1 },
  { name: 'Apache Cassandra', experience: 1 },
  { name: 'REST APIs', experience: 8 },
  { name: 'Apollo GraphQL', experience: 3 },
  { name: 'Playwright', experience: 3 },
  { name: 'Jest', experience: 4 },
  { name: 'Jasmine', experience: 5 },
  { name: 'Git', experience: 8 },
  { name: 'GitHub Actions', experience: 8 },
  { name: 'GitLab', experience: 4 },
  { name: 'Vite', experience: 1 },
  { name: 'JFrog Artifactory', experience: 3 },
  { name: 'Argo CD', experience: 2 },
  { name: 'Harness', experience: 2 },
  { name: 'Jira', experience: 8 },
  { name: 'Rally', experience: 3 },
  { name: 'npm', experience: 8 },
  { name: 'pnpm', experience: 2 },
  { name: 'Adobe Experience Manager', experience: 4 },
  { name: 'LaunchDarkly', experience: 4 },
  { name: 'Datadog', experience: 1 },
  { name: 'Splunk', experience: 1 },
  { name: 'Quantum Metric', experience: 4 },
  { name: 'Tealium', experience: 4 },
  { name: 'AES-256', experience: 4 },
  { name: 'WCAG', experience: 6 },
  { name: 'axe DevTools', experience: 4 },
].map((skill) => ({
  ...skill,
  left: Math.random() * 95,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * -14,
  rotation: Math.random() * 20 - 10,
}))

const visibleSkills = skills.slice(0, 12).map((skill, index) => ({
  ...skill,
  left: index * (100 / 12) + Math.random() * 3,
  duration: Math.random() * 8 + 8,
  delay: Math.random() * -16,
  rotation: Math.random() * 20 - 10,
  zIndex: Math.floor(Math.random() * 3),
  opacity: Math.random() * 0.3 + 0.3,
}))
</script>

<template>
  <div class="background">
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
      <span>{{ skill.name }}</span>
      <span>{{ skill.experience }} years exp</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.background {
  width: 100%;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: #151515;

  .skill {
    position: absolute;
    top: -50px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
    color: rgba(255, 255, 255, 0.8);
    font-size: 12px;
    font-weight: 600;
    animation: fall linear infinite;

    padding: 8px;
    text-align: center;

    span {
      position: static;
    }
  }
}

@keyframes fall {
  from {
    transform: translateY(-50px) rotate(var(--rotation));
  }

  to {
    transform: translateY(100vh) rotate(0deg);
  }
}
</style>
