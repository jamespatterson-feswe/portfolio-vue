```vue
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

import { CONNECT, MESSAGE_FORM, OPTIONS } from '@/constants/header/Header.constants'

const selectedOption = ref<OPTIONS>(OPTIONS.home)

const name = ref('')
const email = ref('')
const message = ref('')
const isSubmitted = ref(false)

let closeTimeout: ReturnType<typeof setTimeout> | undefined

defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const switchSelectedOption = (input: OPTIONS) => (selectedOption.value = input)

const closeModal = () => {
  if (closeTimeout) {
    clearTimeout(closeTimeout)
    closeTimeout = undefined
  }

  emit('close')
  isSubmitted.value = false
  selectedOption.value = OPTIONS.home
}

onBeforeUnmount(() => {
  if (closeTimeout) clearTimeout(closeTimeout)
})

const submitMessage = () => {
  if (!name.value.trim() || !email.value.trim() || !message.value.trim()) return

  // Backend submission will go here.
  console.log({
    name: name.value,
    email: email.value,
    message: message.value,
  })

  isSubmitted.value = true

  closeTimeout = setTimeout(() => {
    closeModal()
  }, 5000)
}
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="modal-overlay" @click.self="closeModal">
      <section
        class="connect-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="connect-modal-title"
      >
        <button class="modal-close" type="button" aria-label="Close modal" @click="closeModal">
          &times;
        </button>

        <template v-if="isSubmitted">
          <h2 id="connect-modal-title">
            {{ MESSAGE_FORM.confirmation.greeting }}
          </h2>
          <p>{{ MESSAGE_FORM.confirmation.info }}</p>
        </template>

        <template v-else-if="selectedOption === OPTIONS.home">
          <h2 id="connect-modal-title">{{ MESSAGE_FORM.connect.greeting }}</h2>
          <p>{{ MESSAGE_FORM.connect.info }}</p>

          <div class="connect-options">
            <a :href="CONNECT.mailto" class="connect-option" @click="closeModal">
              <span>{{ MESSAGE_FORM.fields.email.send }}</span>
              <span>→</span>
            </a>

            <button
              class="connect-option"
              type="button"
              @click="switchSelectedOption(OPTIONS.message)"
            >
              <span>{{ MESSAGE_FORM.fields.message.leave }}</span>
              <span>→</span>
            </button>
          </div>
        </template>

        <template v-else-if="selectedOption === OPTIONS.message">
          <h2 id="connect-modal-title">{{ MESSAGE_FORM.title }}</h2>
          <p>{{ MESSAGE_FORM.subtitle }}</p>

          <form class="message-form" @submit.prevent="submitMessage">
            <div class="form-field">
              <label for="visitor-name">
                {{ MESSAGE_FORM.fields.name.label }}
              </label>
              <input
                id="visitor-name"
                v-model.trim="name"
                type="text"
                :placeholder="MESSAGE_FORM.fields.name.placeholder"
                required
                maxlength="100"
              />
            </div>

            <div class="form-field">
              <label for="visitor-email">
                {{ MESSAGE_FORM.fields.email.label }}
              </label>
              <input
                id="visitor-email"
                v-model.trim="email"
                type="email"
                :placeholder="MESSAGE_FORM.fields.email.placeholder"
                required
                maxlength="254"
              />
            </div>

            <div class="form-field">
              <label for="visitor-message">
                {{ MESSAGE_FORM.fields.message.label }}
              </label>
              <textarea
                id="visitor-message"
                v-model.trim="message"
                :placeholder="MESSAGE_FORM.fields.message.placeholder"
                rows="5"
                required
                maxlength="2000"
              />
            </div>

            <div class="form-actions">
              <button type="button" class="back-button" @click="switchSelectedOption(OPTIONS.home)">
                {{ MESSAGE_FORM.buttons.back }}
              </button>

              <button type="submit" class="submit-button">
                {{ MESSAGE_FORM.buttons.submit }}
              </button>
            </div>
          </form>
        </template>
      </section>
    </div>
  </Teleport>
</template>

<style lang="scss" src="@/assets/styles/connect-modal/ConnectModal.scss"></style>
```
