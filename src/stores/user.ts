import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

import { UserService } from '@/services/user/user.service'

export const useUserStore = defineStore('user', () => {
  const userService = new UserService()

  const user = ref({
    name: '',
    title: '',
  })

  const description = computed(() => `${user.value.name}, ${user.value.title}`)

  userService.getUser().then((data) => {
    user.value = data
  })

  return { user, description }
})
