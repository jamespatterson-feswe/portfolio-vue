import { describe, expect, it } from 'vitest'
import { animationSkills } from './User.constants'

describe('animationSkills', () => {
  it('should return the expected animation properties', () => {
    const result = animationSkills(2)

    expect(result).toHaveProperty('left')
    expect(result).toHaveProperty('duration')
    expect(result).toHaveProperty('delay')
    expect(result).toHaveProperty('rotation')
    expect(result).toHaveProperty('zIndex')
    expect(result).toHaveProperty('opacity')
  })

  it('should generate values within the expected ranges', () => {
    const result = animationSkills(2)

    expect(result.left).toBeGreaterThanOrEqual(2 * (100 / 12))
    expect(result.left).toBeLessThan(2 * (100 / 12) + 3)

    expect(result.duration).toBeGreaterThanOrEqual(8)
    expect(result.duration).toBeLessThan(16)

    expect(result.delay).toBeGreaterThan(-16)
    expect(result.delay).toBeLessThanOrEqual(0)

    expect(result.rotation).toBeGreaterThanOrEqual(-10)
    expect(result.rotation).toBeLessThan(10)

    expect(result.zIndex).toBeGreaterThanOrEqual(0)
    expect(result.zIndex).toBeLessThan(3)

    expect(result.opacity).toBeGreaterThanOrEqual(0.3)
    expect(result.opacity).toBeLessThan(0.6)
  })
})
