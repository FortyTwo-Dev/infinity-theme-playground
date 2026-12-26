<script setup lang="ts">
import { ref } from 'vue'
import { ItBadge } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const variants = ['neutral', 'primary', 'success', 'warning', 'danger', 'info', 'ghost'] as const
type BadgeVariant = (typeof variants)[number]

const variantNotes: Record<BadgeVariant, string> = {
  neutral: 'Metadata, counts and labels',
  primary: 'Brand emphasis or a highlighted item',
  success: 'Completed, active or healthy',
  warning: 'Needs attention soon',
  danger: 'Error, failure or blocked',
  info: 'Neutral information',
  ghost: 'Subtle labels without a frame',
}

const tags = ref(['Vue', 'TypeScript', 'CSS'])

function remove(tag: string) {
  tags.value = tags.value.filter((item) => item !== tag)
}

function variantCode(variant: BadgeVariant) {
  return `<ItBadge variant="${variant}">${variant}</ItBadge>`
}

function stylesCode(variant: BadgeVariant) {
  return `<ItBadge variant="${variant}" soft>${variant} soft</ItBadge>
<ItBadge variant="${variant}" outline>${variant} outline</ItBadge>`
}

const removableCode = `<ItBadge
  v-for="tag in tags"
  :key="tag"
  variant="primary"
  soft
  removable
  :remove-label="\`Remove \${tag}\`"
  @remove="remove(tag)"
>
  {{ tag }}
</ItBadge>`
</script>

<template>
  <DemoBlock
    title="Variants"
    description="Variants map to semantic status roles rather than fixed colours. Pick the role that matches the meaning so the label keeps working in light and dark themes."
  >
    <DemoExample
      v-for="variant in variants"
      :key="variant"
      :label="variant"
      :note="variantNotes[variant]"
      :code="variantCode(variant)"
    >
      <ItBadge :variant="variant">{{ variant }}</ItBadge>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Soft and outline"
    description="Soft renders a tinted background with readable ink, which suits filters and tags. Outline keeps only the border and text colour, useful on dense surfaces where a solid fill would compete with content."
  >
    <DemoExample
      v-for="variant in variants"
      :key="variant"
      :label="variant"
      note="Soft on top, outline below"
      :code="stylesCode(variant)"
    >
      <ItBadge :variant="variant" soft>{{ variant }} soft</ItBadge>
      <ItBadge :variant="variant" outline>{{ variant }} outline</ItBadge>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Sizes"
    description="Badges come in two sizes. Medium is the default, with regular inline padding and a 0.875rem label. Small reduces the padding and uses a 0.75rem label, which suits dense rows and table cells."
  >
    <DemoExample
      label="Small"
      note="Compact padding and a 0.75rem label"
      code='<ItBadge variant="neutral" size="sm">Small</ItBadge>'
    >
      <ItBadge variant="neutral" size="sm">Small</ItBadge>
    </DemoExample>
    <DemoExample
      label="Medium"
      note="Default padding and a 0.875rem label"
      code='<ItBadge variant="neutral" size="md">Medium</ItBadge>'
    >
      <ItBadge variant="neutral" size="md">Medium</ItBadge>
    </DemoExample>
  </DemoBlock>

  <DemoBlock
    title="Removal"
    description="The removable prop adds a close button that emits remove. Disable it when the tag cannot be changed; the button keeps its place and stays visible in the disabled state."
  >
    <DemoExample
      label="Removable tags"
      note="Click the cross to remove a tag"
      :code="removableCode"
      fill
    >
      <div class="demo-row">
        <ItBadge
          v-for="tag in tags"
          :key="tag"
          variant="primary"
          soft
          removable
          :remove-label="`Remove ${tag}`"
          @remove="remove(tag)"
        >
          {{ tag }}
        </ItBadge>
      </div>
    </DemoExample>
    <DemoExample
      label="Disabled removal"
      note="The cross is visible but cannot be used"
      code='<ItBadge variant="danger" removable disabled remove-label="Removal disabled">Locked</ItBadge>'
    >
      <ItBadge variant="danger" removable disabled remove-label="Removal disabled">
        Locked
      </ItBadge>
    </DemoExample>
  </DemoBlock>
</template>
