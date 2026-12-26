<script setup lang="ts">
import { ItSteps } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const steps = ['Account', 'Profile', 'Verification', 'Done']
const current = 1

const placements = [
  { value: 'end', label: 'End (default)', note: 'Label after the marker' },
  { value: 'start', label: 'Start', note: 'Label before the marker' },
  { value: 'top', label: 'Top', note: 'Label above the marker' },
  { value: 'bottom', label: 'Bottom', note: 'Label below the marker' },
] as const

function placementCode(placement: (typeof placements)[number]['value']) {
  return `<ItSteps :steps="steps" :current="1" label-placement="${placement}" />`
}
</script>

<template>
  <DemoBlock
    title="Horizontal steps"
    description="ItSteps renders an ordered list and marks the current step with aria-current=step, never with colour alone. The current index is zero-based, so 1 marks the second step."
  >
    <DemoExample
      label="Checkout progress"
      note="The current step is highlighted and exposed to assistive technology"
      code='<ItSteps :steps="steps" :current="1" />'
      fill
    >
      <ItSteps :steps="steps" :current="current" />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Vertical steps"
    description="Set vertical when the container is narrow or the step labels are long. The order and accessibility stay the same."
  >
    <DemoExample
      label="Sidebar checklist"
      note="A vertical list reads well in narrow panels"
      code='<ItSteps :steps="steps" :current="1" vertical />'
      fill
    >
      <ItSteps :steps="steps" :current="current" vertical />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Label placement"
    description="labelPlacement moves the step label around its numbered marker. End is the default and reads left to right; start reverses the order, while top and bottom stack the label above or below the marker."
  >
    <DemoExample
      v-for="placement in placements"
      :key="placement.value"
      :label="placement.label"
      :note="placement.note"
      :code="placementCode(placement.value)"
      fill
    >
      <ItSteps
        :steps="steps"
        :current="current"
        :label-placement="placement.value"
      />
    </DemoExample>
  </DemoBlock>
</template>
