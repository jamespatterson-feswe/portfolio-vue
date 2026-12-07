import { USER } from '@/constants/user/User.constants'
import type { User } from '@/types/user/user.interface'

export class UserService {
  async getUser(): Promise<User> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(USER)
      }, 0)
    })
  }
}
