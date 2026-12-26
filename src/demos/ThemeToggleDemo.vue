<script setup lang="ts">
import { ref } from 'vue'
import { ItThemeToggle } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const mode = ref<'light' | 'dark'>('light')

const code = `<ItThemeToggle
  v-model="mode"
  to-dark-label="Switch to dark mode"
  to-light-label="Switch to light mode"
/>`
</script>

<template>
  <DemoBlock
    title="Theme toggle"
    description="ItThemeToggle renders a ghost icon button that flips a v-model between light and dark. It only owns the mode value; the application decides how to apply it, usually by setting data-theme on the html element. The labels are the accessible names announced when switching."
  >
    <DemoExample
      label="Light and dark"
      note="This example keeps its own mode value; the site header binds the toggle to the page theme"
      :code="code"
    >
      <ItThemeToggle
        v-model="mode"
        to-dark-label="Switch to dark mode"
        to-light-label="Switch to light mode"
      />
    </DemoExample>
  </DemoBlock>
</template>
