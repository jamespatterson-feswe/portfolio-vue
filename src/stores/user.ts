import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { User } from '@/types/user/user.interface'

import { UserService } from '@/services/user/user.service'
import { animationSkills } from '@/constants/user/user.constants'

export const useUserStore = defineStore('user', () => {
  const userService = new UserService()

  const user = ref({
    firstName: '',
    lastName: '',
    age: 0,
    location: '',
    zip: 0,
    title: '',
    skills: [],
  } as User)

  const name = computed(() => `${user.value.firstName}, ${user.value.lastName}`)

  userService
    .getUser()
    .then((data) => {
      user.value = data
    })
    .catch((error: unknown) => {
      console.warn(`Error: ${error}`)
    })

  return { user, name, animationSkills }
})
