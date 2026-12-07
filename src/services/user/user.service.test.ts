import { describe, expect, it } from 'vitest'

import { USER } from '@/constants/user/User.constants'
import { UserService } from './user.service'

describe('UserService', () => {
  it('should return the user data', async () => {
    const service = new UserService()

    const result = await service.getUser()

    expect(result).toEqual(USER)
  })

  it('should return a Promise', () => {
    const service = new UserService()

    expect(service.getUser()).toBeInstanceOf(Promise)
  })
})
