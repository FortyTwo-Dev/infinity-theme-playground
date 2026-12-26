<script setup lang="ts">
import { ref } from 'vue'
import { ItAlert, ItButton } from '@infinitylib/infinity-theme-vue'
import { ItToast } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

type Horizontal = 'start' | 'center' | 'end'
type Vertical = 'top' | 'middle' | 'bottom'

const visible = ref(false)
const horizontal = ref<Horizontal>('end')
const vertical = ref<Vertical>('top')

const positions: {
  label: string
  note: string
  horizontal: Horizontal
  vertical: Vertical
}[] = [
  {
    label: 'Top right',
    note: 'Good for confirmations that should not cover content',
    horizontal: 'end',
    vertical: 'top',
  },
  {
    label: 'Bottom right',
    note: 'Common for chat and activity notifications',
    horizontal: 'end',
    vertical: 'bottom',
  },
  {
    label: 'Top left',
    note: 'Leaves the main action area free on mobile',
    horizontal: 'start',
    vertical: 'top',
  },
]

function show(target: (typeof positions)[number]) {
  horizontal.value = target.horizontal
  vertical.value = target.vertical
  visible.value = true
}

function toastCode(target: (typeof positions)[number]) {
  return `<ItToast horizontal="${target.horizontal}" vertical="${target.vertical}">
  <ItAlert variant="success" live>Your changes have been saved.</ItAlert>
</ItToast>`
}
</script>

<template>
  <DemoBlock
    title="Notification region"
    description="ItToast is a fixed region anchored to a horizontal and vertical edge. Place an ItAlert inside so the message is announced and can be dismissed. One region is enough per screen."
  >
    <DemoExample
      v-for="target in positions"
      :key="target.label"
      :label="target.label"
      :note="target.note"
      :code="toastCode(target)"
    >
      <ItButton variant="secondary" @click="show(target)">Show toast</ItButton>
    </DemoExample>
  </DemoBlock>

  <ItToast :horizontal="horizontal" :vertical="vertical">
    <ItAlert v-if="visible" class="demo-toast-alert" variant="success" live>
      <span class="it-alert-body">Your changes have been saved.</span>
      <ItButton variant="ghost" size="sm" @click="visible = false">Dismiss</ItButton>
    </ItAlert>
  </ItToast>
</template>

<style scoped>
.demo-toast-alert {
  inline-size: 100%;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 0.5rem 1.5rem oklch(0% 0 0 / 0.18);
}
</style>
