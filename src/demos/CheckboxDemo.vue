<script setup lang="ts">
import { ref } from 'vue'
import { ItCheckbox } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const accepted = ref(false)
const subscribed = ref(true)
</script>

<template>
  <DemoBlock
    title="Checkbox"
    description="ItCheckbox wraps a native checkbox and its label, so clicking the text toggles the box as well. Bind the checked state with a boolean v-model. The box follows --it-radius with a cap, so a large radius rounds its corners without turning it into a radio circle."
  >
    <DemoExample
      label="Interactive"
      note="Toggles the boolean v-model when clicked"
      code='<ItCheckbox id="accepted" v-model="accepted" label="I accept the terms" />'
      fill
    >
      <ItCheckbox id="demo-check-accepted" v-model="accepted" label="I accept the terms" />
    </DemoExample>
    <DemoExample
      label="Checked by default"
      note="Initialise the ref to true to start checked"
      code='<ItCheckbox id="subscribed" v-model="subscribed" label="Subscribe to updates" />'
      fill
    >
      <ItCheckbox id="demo-check-subscribed" v-model="subscribed" label="Subscribe to updates" />
    </DemoExample>
    <DemoExample
      label="Disabled"
      note="Keeps its checked value but cannot be toggled"
      code='<ItCheckbox id="disabled" :model-value="true" disabled label="Disabled option" />'
      fill
    >
      <ItCheckbox id="demo-check-disabled" :model-value="true" disabled label="Disabled option" />
    </DemoExample>
  </DemoBlock>
</template>
