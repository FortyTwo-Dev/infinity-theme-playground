<script setup lang="ts">
import { ItBadge } from '@infinitylib/infinity-theme-vue'
import { LFlex } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const rowCode = `<LFlex wrap gap="sm" align="center" justify="between">
  <ItBadge>Item 1</ItBadge>
  <ItBadge>Item 2</ItBadge>
</LFlex>`

const inlineCode = `<LFlex inline gap="md" align="center" justify="center">
  <ItBadge variant="primary">Draft</ItBadge>
  <ItBadge variant="success">Published</ItBadge>
</LFlex>`

const columnCode = `<LFlex direction="col" gap="sm" align="start">
  <ItBadge variant="primary">First</ItBadge>
  <ItBadge variant="info">Second</ItBadge>
  <ItBadge variant="success">Third</ItBadge>
</LFlex>`
</script>

<template>
  <DemoBlock
    title="Row with wrapping"
    description="LFlex maps direction, wrap, gap, align and justify to utility classes. It is useful for toolbars, chip lists and action rows where items share one line and wrap when space runs out."
  >
    <DemoExample
      label="Wrapping row"
      note="wrap, gap=sm, align=center, justify=between"
      :code="rowCode"
      fill
    >
      <LFlex class="demo-flex-box" wrap gap="sm" align="center" justify="between">
        <ItBadge v-for="item in 5" :key="item" variant="neutral" soft>
          Item {{ item }}
        </ItBadge>
      </LFlex>
    </DemoExample>
    <DemoExample
      label="Centered inline group"
      note="inline, gap=md, align=center, justify=center"
      :code="inlineCode"
      fill
    >
      <LFlex class="demo-flex-box" inline gap="md" align="center" justify="center">
        <ItBadge variant="primary">Draft</ItBadge>
        <ItBadge variant="success">Published</ItBadge>
      </LFlex>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Column stack"
    description="Use direction=col with align=start for a vertical stack. fullWidth makes the flex container fill its parent."
  >
    <DemoExample
      label="Vertical stack"
      note="direction=col, gap=sm, align=start"
      :code="columnCode"
      fill
    >
      <LFlex class="demo-flex-box" direction="col" gap="sm" align="start">
        <ItBadge variant="primary">First</ItBadge>
        <ItBadge variant="info">Second</ItBadge>
        <ItBadge variant="success">Third</ItBadge>
      </LFlex>
    </DemoExample>
  </DemoBlock>
</template>

<style scoped>
.demo-flex-box {
  inline-size: 100%;
  padding: var(--it-space-3);
  border: var(--it-border-width) dashed var(--it-border);
  border-radius: var(--it-radius);
}
</style>
