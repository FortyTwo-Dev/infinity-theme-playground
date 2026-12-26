<script setup lang="ts">
import { ItProgress } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const variants = [
  { variant: 'accent' as const, note: 'Default brand accent for general progress' },
  { variant: 'success' as const, note: 'Completed steps and positive outcomes' },
  { variant: 'warning' as const, note: 'Approaching a limit or needing attention' },
  { variant: 'danger' as const, note: 'Failed, critical or over the limit' },
  { variant: 'neutral' as const, note: 'Quiet progress without status meaning' },
]

function variantCode(variant: (typeof variants)[number]['variant']) {
  return `<ItProgress label="Progress" :value="70" variant="${variant}" />`
}
</script>

<template>
  <DemoBlock
    title="Determinate and indeterminate"
    description="Pass value (and optionally max) for a bar that shows how much is done. Omit value for an indeterminate bar while the total is unknown. Always provide a label so assistive technology can name the bar."
  >
    <DemoExample
      label="Determinate"
      note="value sets the filled portion of the bar"
      code='<ItProgress label="Upload progress" :value="60" />'
      fill
    >
      <ItProgress label="Upload progress" :value="60" />
    </DemoExample>
    <DemoExample
      label="Indeterminate"
      note="Omit value while the total is unknown"
      code='<ItProgress label="Loading" />'
      fill
    >
      <ItProgress label="Loading" />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Variants"
    description="The variant prop maps the bar colour to a semantic status token so the bar reads correctly in both colour modes."
  >
    <DemoExample
      v-for="item in variants"
      :key="item.variant"
      :label="item.variant"
      :note="item.note"
      :code="variantCode(item.variant)"
      fill
    >
      <ItProgress :label="`Progress ${item.variant}`" :value="70" :variant="item.variant" />
    </DemoExample>
  </DemoBlock>
</template>
