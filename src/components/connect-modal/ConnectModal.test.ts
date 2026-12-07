import { mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import ConnectModal from './ConnectModal.vue'
import { CONNECT, MESSAGE_FORM } from '@/constants/header/Header.constants'

describe('ConnectModal', () => {
  let wrapper: VueWrapper | undefined

  const mountComponent = (isOpen = true) => {
    wrapper = mount(ConnectModal, {
      props: { isOpen },
      global: {
        stubs: {
          Teleport: true,
        },
      },
    })

    return wrapper
  }

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    wrapper?.unmount()
    wrapper = undefined

    vi.clearAllTimers()
    vi.useRealTimers()
  })

  it('should not render the modal when closed', () => {
    mountComponent(false)

    expect(wrapper!.find('.modal-overlay').exists()).toBe(false)
  })

  it('should render the home screen when opened', () => {
    mountComponent()

    expect(wrapper!.text()).toContain("Let's Connect")
    expect(wrapper!.text()).toContain('How would you like to get in touch?')
  })

  it('should display the email link', () => {
    mountComponent()

    const emailLink = wrapper!.find('.connect-option[href]')

    expect(emailLink.exists()).toBe(true)
    expect(emailLink.attributes('href')).toBe(CONNECT.mailto)
  })

  it('should navigate to the message form', async () => {
    mountComponent()

    await wrapper!.get('.connect-option[type="button"]').trigger('click')

    expect(wrapper!.text()).toContain(MESSAGE_FORM.title)
    expect(wrapper!.find('form.message-form').exists()).toBe(true)
  })

  it('should return to the home screen when Back is clicked', async () => {
    mountComponent()

    await wrapper!.get('.connect-option[type="button"]').trigger('click')
    await wrapper!.get('.back-button').trigger('click')

    expect(wrapper!.text()).toContain("Let's Connect")
    expect(wrapper!.find('form.message-form').exists()).toBe(false)
  })

  it('should display the confirmation after a valid submission', async () => {
    mountComponent()

    await wrapper!.get('.connect-option[type="button"]').trigger('click')

    await wrapper!.get('#visitor-name').setValue('John Doe')
    await wrapper!.get('#visitor-email').setValue('john@example.com')
    await wrapper!.get('#visitor-message').setValue('Hello!')

    await wrapper!.get('form').trigger('submit')

    expect(wrapper!.text()).toContain(MESSAGE_FORM.confirmation.greeting)
    expect(wrapper!.text()).toContain(MESSAGE_FORM.confirmation.info)
    expect(wrapper!.find('form.message-form').exists()).toBe(false)
  })

  it('should close automatically after five seconds', async () => {
    mountComponent()

    await wrapper!.get('.connect-option[type="button"]').trigger('click')

    await wrapper!.get('#visitor-name').setValue('John Doe')
    await wrapper!.get('#visitor-email').setValue('john@example.com')
    await wrapper!.get('#visitor-message').setValue('Hello!')

    await wrapper!.get('form').trigger('submit')

    expect(wrapper!.emitted('close')).toBeUndefined()

    await vi.advanceTimersByTimeAsync(5000)

    expect(wrapper!.emitted('close')).toHaveLength(1)
  })

  it('should close when the close button is clicked', async () => {
    mountComponent()

    await wrapper!.get('.modal-close').trigger('click')

    expect(wrapper!.emitted('close')).toHaveLength(1)
  })

  it('should close when the overlay is clicked', async () => {
    mountComponent()

    await wrapper!.get('.modal-overlay').trigger('click.self')

    expect(wrapper!.emitted('close')).toHaveLength(1)
  })

  it('should close when the email link is clicked', async () => {
    mountComponent()

    await wrapper!.get('.connect-option[href]').trigger('click')

    expect(wrapper!.emitted('close')).toHaveLength(1)
  })
})
