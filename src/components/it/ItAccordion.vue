<script setup lang="ts">
import { ItDisclosure } from '@infinitylib/infinity-theme-vue'
import type { AccordionIcon, AccordionIconPlacement, AccordionItem } from './types'

interface Props {
  items: AccordionItem[]
  /** Keep several panels open at once. By default opening one closes the others. */
  multiple?: boolean
  icon?: AccordionIcon
  iconPlacement?: AccordionIconPlacement
}

const props = withDefaults(defineProps<Props>(), {
  multiple: false,
  icon: 'chevron',
  iconPlacement: 'start',
})
const open = defineModel<string[]>({ default: () => [] })

function isOpen(id: string) {
  return open.value.includes(id)
}

function setOpen(id: string, value: boolean) {
  if (props.multiple) {
    if (value) {
      if (!open.value.includes(id)) open.value = [...open.value, id]
    } else {
      open.value = open.value.filter((entry) => entry !== id)
    }
    return
  }

  open.value = value ? [id] : []
}
</script>

<template>
  <div class="it-accordion">
    <ItDisclosure
      v-for="item in props.items"
      :key="item.id"
      :summary="item.summary"
      :icon="props.icon"
      :icon-placement="props.iconPlacement"
      :model-value="isOpen(item.id)"
      @update:model-value="setOpen(item.id, $event)"
    >
      <slot :name="item.id" :item="item">{{ item.content }}</slot>
    </ItDisclosure>
  </div>
</template>
