<script setup lang="ts">
import { computed } from 'vue'
import { ItButton } from '@infinitylib/infinity-theme-vue'

type Theme = 'light' | 'dark'

interface Props {
  /** Accessible name when the current mode is dark (switches to light). */
  toLightLabel?: string
  /** Accessible name when the current mode is light (switches to dark). */
  toDarkLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  toLightLabel: 'Switch to light mode',
  toDarkLabel: 'Switch to dark mode',
})

const mode = defineModel<Theme>({ required: true })
const label = computed(() => (mode.value === 'dark' ? props.toLightLabel : props.toDarkLabel))

function toggle() {
  mode.value = mode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <ItButton
    variant="ghost"
    size="sm"
    class="it-theme-toggle"
    :aria-label="label"
    :title="label"
    @click="toggle"
  >
    <svg
      v-if="mode === 'dark'"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="4" />
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
      />
    </svg>
    <svg
      v-else
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  </ItButton>
</template>
