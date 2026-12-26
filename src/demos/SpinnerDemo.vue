<script setup lang="ts">
import { ItSpinner } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

type Size = 'sm' | 'md' | 'lg'
type Shape = 'circle' | 'square'
type Variant = 'accent' | 'neutral' | 'success' | 'warning' | 'danger' | 'current'

const labelCode = `<ItSpinner label="Loading" />`

const decorativeCode = `<ItSpinner />`

const sizes: { value: Size; label: string; note: string }[] = [
  { value: 'sm', label: 'Small', note: '16px ring for inline and compact controls' },
  { value: 'md', label: 'Medium', note: '24px default size' },
  { value: 'lg', label: 'Large', note: '32px ring for page and panel loading' },
]

const shapes: { value: Shape; label: string; note: string }[] = [
  { value: 'circle', label: 'Circle', note: 'Default shape using --it-radius-full' },
  { value: 'square', label: 'Square', note: 'Square corners follow --it-radius' },
]

const variants: { value: Variant; label: string; note: string }[] = [
  { value: 'accent', label: 'Accent', note: 'Default brand accent arc' },
  { value: 'neutral', label: 'Neutral', note: 'Quiet foreground arc without status meaning' },
  { value: 'success', label: 'Success', note: 'Completed or positive process' },
  { value: 'warning', label: 'Warning', note: 'Process needing attention' },
  { value: 'danger', label: 'Danger', note: 'Failed or critical process' },
  { value: 'current', label: 'Current', note: 'Follows the surrounding text colour' },
]

function sizeCode(size: Size) {
  return `<ItSpinner label="Loading" size="${size}" />`
}

function shapeCode(shape: Shape) {
  return `<ItSpinner label="Loading" shape="${shape}" />`
}

function variantCode(variant: Variant) {
  return `<ItSpinner label="Loading" variant="${variant}" />`
}
</script>

<template>
  <DemoBlock
    title="Accessible loading"
    description="ItSpinner renders a rotating ring on a span. Pass label to expose role=status with an accessible name; omit it when nearby text already announces the loading state, and the spinner stays aria-hidden=true. The rotation stops under prefers-reduced-motion while the ring remains visible."
  >
    <DemoExample
      label="With label"
      note="role=status and aria-label=Loading"
      :code="labelCode"
    >
      <ItSpinner label="Loading" />
    </DemoExample>
    <DemoExample
      label="Decorative"
      note="aria-hidden=true when no label is provided"
      :code="decorativeCode"
    >
      <ItSpinner />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Sizes"
    description="Three ring sizes scale from the spacing scale; medium is the default."
  >
    <DemoExample
      v-for="size in sizes"
      :key="size.value"
      :label="size.label"
      :note="size.note"
      :code="sizeCode(size.value)"
    >
      <ItSpinner label="Loading" :size="size.value" />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Shapes"
    description="The ring is circular by default with the full radius. The square shape keeps its upright geometry and moves the accent around its four edges instead of rotating, so it never turns into a diamond. It follows --it-radius, so a theme radius rounds its corners without turning it back into a circle."
  >
    <DemoExample
      v-for="shape in shapes"
      :key="shape.value"
      :label="shape.label"
      :note="shape.note"
      :code="shapeCode(shape.value)"
    >
      <ItSpinner label="Loading" :shape="shape.value" />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Variants"
    description="Semantic variants map the arc to the accent, status colours or the current text colour."
  >
    <DemoExample
      v-for="variant in variants"
      :key="variant.value"
      :label="variant.label"
      :note="variant.note"
      :code="variantCode(variant.value)"
    >
      <ItSpinner label="Loading" :variant="variant.value" />
    </DemoExample>
  </DemoBlock>
</template>
