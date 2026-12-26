<script setup lang="ts">
import { ItDots } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

type Size = 'sm' | 'md' | 'lg'
type Shape = 'circle' | 'square'
type Variant = 'accent' | 'neutral' | 'success' | 'warning' | 'danger' | 'current'
type Direction = 'ltr' | 'rtl'

const labelCode = `<ItDots label="Loading" />`

const decorativeCode = `<ItDots />`

const fadeCode = `<ItDots label="Loading" fade />`

const noFadeCode = `<ItDots label="Loading" />`

const counts: { value: number; label: string; note: string }[] = [
  { value: 2, label: 'Two dots', note: 'Shorter row for tight inline spaces' },
  { value: 4, label: 'Four dots', note: 'Longer sequence following the same stagger' },
  { value: 5, label: 'Five dots', note: 'Wider row for larger loading surfaces' },
]

const sizes: { value: Size; label: string; note: string }[] = [
  { value: 'sm', label: 'Small', note: '6px dots for inline and compact controls' },
  { value: 'md', label: 'Medium', note: '8px default dot size' },
  { value: 'lg', label: 'Large', note: '12px dots for page and panel loading' },
]

const directions: { value: Direction; label: string; note: string }[] = [
  { value: 'ltr', label: 'Left to right', note: 'Default: the pulse starts on the first dot' },
  { value: 'rtl', label: 'Right to left', note: 'The pulse starts on the last dot' },
]

const shapes: { value: Shape; label: string; note: string }[] = [
  { value: 'circle', label: 'Circle', note: 'Default shape using --it-radius-full' },
  { value: 'square', label: 'Square', note: 'Square dots follow --it-radius' },
]

const variants: { value: Variant; label: string; note: string }[] = [
  { value: 'accent', label: 'Accent', note: 'Default brand accent dots' },
  { value: 'neutral', label: 'Neutral', note: 'Quiet foreground dots without status meaning' },
  { value: 'success', label: 'Success', note: 'Completed or positive process' },
  { value: 'warning', label: 'Warning', note: 'Process needing attention' },
  { value: 'danger', label: 'Danger', note: 'Failed or critical process' },
  { value: 'current', label: 'Current', note: 'Follows the surrounding text colour' },
]

function countCode(count: number) {
  return `<ItDots label="Loading" :count="${count}" />`
}

function sizeCode(size: Size) {
  return `<ItDots label="Loading" size="${size}" />`
}

function directionCode(direction: Direction) {
  return `<ItDots label="Loading" direction="${direction}" />`
}

function shapeCode(shape: Shape) {
  return `<ItDots label="Loading" shape="${shape}" />`
}

function variantCode(variant: Variant) {
  return `<ItDots label="Loading" variant="${variant}" />`
}
</script>

<template>
  <DemoBlock
    title="Accessible loading"
    description="ItDots renders a row of dots that grow and shrink one after another on a span. Pass label to expose role=status with an accessible name; omit it when nearby text already announces the loading state, and the dots stay aria-hidden=true. The pulse stops under prefers-reduced-motion while the dots remain visible."
  >
    <DemoExample label="With label" note="role=status and aria-label=Loading" :code="labelCode">
      <ItDots label="Loading" />
    </DemoExample>
    <DemoExample
      label="Decorative"
      note="aria-hidden=true when no label is provided"
      :code="decorativeCode"
    >
      <ItDots />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Color fade"
    description="fade adds an opacity fade on the dot colour in sync with the size pulse. It is off by default, so dots keep their full colour while growing and shrinking."
  >
    <DemoExample
      label="With fade"
      note="Colour opacity fades in and out with the dot size"
      :code="fadeCode"
    >
      <ItDots label="Loading" fade />
    </DemoExample>
    <DemoExample
      label="Without fade"
      note="Default: full colour throughout the pulse"
      :code="noFadeCode"
    >
      <ItDots label="Loading" />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Count"
    description="count sets how many dots are rendered; three is the default and values below one are clamped to one dot."
  >
    <DemoExample
      v-for="count in counts"
      :key="count.value"
      :label="count.label"
      :note="count.note"
      :code="countCode(count.value)"
    >
      <ItDots label="Loading" :count="count.value" />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Sizes"
    description="Three dot sizes scale from the spacing scale; medium is the default."
  >
    <DemoExample
      v-for="size in sizes"
      :key="size.value"
      :label="size.label"
      :note="size.note"
      :code="sizeCode(size.value)"
    >
      <ItDots label="Loading" :size="size.value" />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Direction"
    description="direction chooses which edge starts the pulse. Left to right is the default; right to left reverses the stagger."
  >
    <DemoExample
      v-for="direction in directions"
      :key="direction.value"
      :label="direction.label"
      :note="direction.note"
      :code="directionCode(direction.value)"
    >
      <ItDots label="Loading" :direction="direction.value" />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Shapes"
    description="Dots are circular by default with the full radius. The square shape follows --it-radius, so a theme radius rounds their corners without turning them back into circles."
  >
    <DemoExample
      v-for="shape in shapes"
      :key="shape.value"
      :label="shape.label"
      :note="shape.note"
      :code="shapeCode(shape.value)"
    >
      <ItDots label="Loading" :shape="shape.value" />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Variants"
    description="Semantic variants map the dots to the accent, status colours or the current text colour."
  >
    <DemoExample
      v-for="variant in variants"
      :key="variant.value"
      :label="variant.label"
      :note="variant.note"
      :code="variantCode(variant.value)"
    >
      <ItDots label="Loading" :variant="variant.value" />
    </DemoExample>
  </DemoBlock>
</template>
