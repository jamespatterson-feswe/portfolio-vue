import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

import { useUserStore } from './user.store'
import { DEFAULT_USER } from '@/constants/user/User.constants'
import type { Skill, User } from '@/types/user/user.interface'

const { getUserMock } = vi.hoisted(() => ({
  getUserMock: vi.fn<() => Promise<User | undefined>>(),
}))

vi.mock('@/services/user/user.service', () => ({
  UserService: class {
    getUser = getUserMock
  },
}))

describe('useUserStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    getUserMock.mockReset()
    getUserMock.mockResolvedValue(undefined)
  })

  it('should initialize with the default user', () => {
    const store = useUserStore()

    expect(store.user).toEqual(DEFAULT_USER)
    expect(store.skills).toEqual([])
  })

  it('should return the computed user name', () => {
    const store = useUserStore()

    expect(store.name).toBe(`${DEFAULT_USER.firstName} ${DEFAULT_USER.lastName}`)
  })

  it('should return the expected intro details', () => {
    const store = useUserStore()

    expect(store.introDetails).toEqual({
      downloadText: DEFAULT_USER.downloadText,
      downloadType: DEFAULT_USER.downloadType,
      intro: DEFAULT_USER.intro,
      showcasedSkills: DEFAULT_USER.showcasedSkills,
      title: DEFAULT_USER.title,
    })
  })

  it('should update the user and skills when the API returns data', async () => {
    const skills = [{ name: 'Vue' } as Skill]

    const apiUser = {
      ...DEFAULT_USER,
      firstName: 'John',
      lastName: 'Doe',
      skills,
    } as User

    getUserMock.mockResolvedValue(apiUser)

    const store = useUserStore()

    await vi.waitFor(() => {
      expect(store.user).toEqual(apiUser)
    })

    expect(store.name).toBe('John Doe')
    expect(store.skills).toEqual(skills)
  })

  it('should handle API errors', async () => {
    const error = new Error('API request failed')
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})

    getUserMock.mockRejectedValue(error)

    useUserStore()

    await vi.waitFor(() => {
      expect(warnSpy).toHaveBeenCalledWith(`Error: ${error}`)
    })

    warnSpy.mockRestore()
  })
})
