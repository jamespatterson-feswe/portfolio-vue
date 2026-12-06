import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { Skill, User } from '@/types/user/user.interface'

import { UserService } from '@/services/user/user.service'
import { animationSkills, DEFAULT_USER } from '@/constants/user/user.constants'

export const useUserStore = defineStore('user', () => {
  const userService = new UserService()

  const user = ref(DEFAULT_USER as User)
  const skills = ref([] as Skill[])

  const name = computed(() => `${user.value.firstName} ${user.value.lastName}`)

  userService
    .getUser()
    .then((data) => {
      if (data) {
        user.value = data
        if (data.skills) skills.value = data.skills
      }
    })
    .catch((error: unknown) => {
      console.warn(`Error: ${error}`)
    })

  return { user, name, skills, animationSkills }
})
