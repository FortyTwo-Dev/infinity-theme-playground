<script setup lang="ts">
import { ItAvatar } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

type Size = 'sm' | 'md' | 'lg'
type Shape = 'circle' | 'square'

const imageCode = `<ItAvatar src="/element-avatar.svg" alt="Ada Lovelace" />`

const initialsCode = `<ItAvatar name="Ada Lovelace" />`

const fallbackCode = `<ItAvatar name="Infinity Theme">∞</ItAvatar>`

const sizes: { value: Size; label: string; note: string }[] = [
  { value: 'sm', label: 'Small', note: '32px for compact rows and lists' },
  { value: 'md', label: 'Medium', note: '40px default size' },
  { value: 'lg', label: 'Large', note: '64px for profile headers' },
]

const shapes: { value: Shape; label: string; note: string }[] = [
  { value: 'circle', label: 'Circle', note: 'Default shape using --it-radius-full' },
  { value: 'square', label: 'Square', note: 'Square corners follow --it-radius' },
]

function sizeCode(size: Size) {
  return `<ItAvatar name="Ada Lovelace" size="${size}" />`
}

function shapeCode(shape: Shape) {
  return `<ItAvatar name="Ada Lovelace" shape="${shape}" />`
}
</script>

<template>
  <DemoBlock
    title="Avatar content"
    description="ItAvatar renders an image with src and a span fallback otherwise. alt overrides name as the image alternative text and as the fallback accessible label; initials use the first and last word of name. The default slot replaces the initials while keeping the accessible name."
  >
    <DemoExample
      label="Image"
      note="Native img with explicit alt text and circular crop"
      :code="imageCode"
    >
      <ItAvatar src="/element-avatar.svg" alt="Ada Lovelace" />
    </DemoExample>
    <DemoExample
      label="Initials fallback"
      note="No src: the span shows AL and exposes name as aria-label"
      :code="initialsCode"
    >
      <ItAvatar name="Ada Lovelace" />
    </DemoExample>
    <DemoExample
      label="Custom fallback"
      note="The default slot replaces initials without losing the accessible name"
      :code="fallbackCode"
    >
      <ItAvatar name="Infinity Theme">∞</ItAvatar>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Sizes"
    description="Three sizes scale the box and the initials together; medium is the default."
  >
    <DemoExample
      v-for="size in sizes"
      :key="size.value"
      :label="size.label"
      :note="size.note"
      :code="sizeCode(size.value)"
    >
      <ItAvatar name="Ada Lovelace" :size="size.value" />
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Shapes"
    description="The circle is the default and always uses the full radius. Square follows the theme --it-radius so a rebrand or a custom token reaches the corners."
  >
    <DemoExample
      v-for="shape in shapes"
      :key="shape.value"
      :label="shape.label"
      :note="shape.note"
      :code="shapeCode(shape.value)"
    >
      <ItAvatar name="Ada Lovelace" :shape="shape.value" />
    </DemoExample>
  </DemoBlock>
</template>
