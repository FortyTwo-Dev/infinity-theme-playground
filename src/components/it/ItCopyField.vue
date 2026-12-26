<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { ItButton } from '@infinitylib/infinity-theme-vue'

interface Props {
  value: string
  copyLabel?: string
  copiedLabel?: string
  errorLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  copyLabel: 'Copy',
  copiedLabel: 'Copied',
  errorLabel: 'Copy failed',
})

const copied = ref(false)
const failed = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

async function copy() {
  failed.value = false

  try {
    if (navigator.clipboard?.writeText === undefined) {
      throw new Error('Clipboard API unavailable')
    }

    await navigator.clipboard.writeText(props.value)
    copied.value = true

    if (timer !== null) clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    failed.value = true
  }
}

onBeforeUnmount(() => {
  if (timer !== null) clearTimeout(timer)
})
</script>

<template>
  <div class="it-copy-field">
    <code class="it-copy-field-value">{{ props.value }}</code>
    <ItButton variant="secondary" size="sm" @click="copy">
      {{ copied ? props.copiedLabel : props.copyLabel }}
    </ItButton>
    <p v-if="failed" class="it-small it-field-error it-copy-field-error" role="alert">
      {{ props.errorLabel }}
    </p>
  </div>
</template>
