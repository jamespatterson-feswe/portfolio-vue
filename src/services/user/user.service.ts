import type { User } from '@/types/user/user.interface'

export class UserService {
  async getUser(): Promise<User> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          name: 'James Patterson',
          title: 'Senior Software Engineer',
        })
      }, 0)
    })
  }
}
