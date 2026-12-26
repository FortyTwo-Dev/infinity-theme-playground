<script setup lang="ts">
import { ItKbd } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

type Size = 'sm' | 'md' | 'lg'

const escapeCode = `<ItKbd>Esc</ItKbd>`

const comboCode = `<p>Press <ItKbd>Ctrl</ItKbd> + <ItKbd>K</ItKbd> to open the command palette.</p>`

const arrowsCode = `<p>
  Move with <ItKbd>&larr;</ItKbd> <ItKbd>&uarr;</ItKbd> <ItKbd>&darr;</ItKbd> <ItKbd>&rarr;</ItKbd>
  or confirm with <ItKbd>Enter</ItKbd>.
</p>`

const sizes: { value: Size; label: string; note: string }[] = [
  { value: 'sm', label: 'Small', note: '12px keycap for dense toolbars' },
  { value: 'md', label: 'Medium', note: '14px default keycap' },
  { value: 'lg', label: 'Large', note: '16px keycap for shortcuts panels' },
]

function sizeCode(size: Size) {
  return `<ItKbd size="${size}">Shift</ItKbd>`
}
</script>

<template>
  <DemoBlock
    title="Keycap"
    description="ItKbd wraps the native kbd element with the it-kbd keycap style. Use one ItKbd per key and combine them with plus signs in the surrounding text. Surface, border, radius and mono stack follow the theme tokens."
  >
    <DemoExample label="Single key" note="Native kbd with the default medium size" :code="escapeCode">
      <ItKbd>Esc</ItKbd>
    </DemoExample>
    <DemoExample
      label="Shortcut combination"
      note="One keycap per key, separated by plain text"
      :code="comboCode"
      lang="html"
      fill
    >
      <p>Press <ItKbd>Ctrl</ItKbd> + <ItKbd>K</ItKbd> to open the command palette.</p>
    </DemoExample>
    <DemoExample
      label="Arrow keys"
      note="Symbols stay centered in a minimum key width"
      :code="arrowsCode"
      lang="html"
      fill
    >
      <p>
        Move with <ItKbd>&larr;</ItKbd> <ItKbd>&uarr;</ItKbd> <ItKbd>&darr;</ItKbd>
        <ItKbd>&rarr;</ItKbd> or confirm with <ItKbd>Enter</ItKbd>.
      </p>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Sizes"
    description="Three sizes scale the keycap font, inline padding and minimum width; medium is the default."
  >
    <DemoExample
      v-for="size in sizes"
      :key="size.value"
      :label="size.label"
      :note="size.note"
      :code="sizeCode(size.value)"
      lang="html"
    >
      <ItKbd :size="size.value">Shift</ItKbd>
    </DemoExample>
  </DemoBlock>
</template>
