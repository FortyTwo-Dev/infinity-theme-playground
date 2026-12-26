<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import type { SidebarGroup, SidebarItem } from './types'

defineOptions({ inheritAttrs: false })

interface Props {
  groups: SidebarGroup[]
  active?: string
  /** Drawer state used below the desktop breakpoint. */
  open?: boolean
  /** Turns the sidebar into an off-canvas drawer below 64rem. */
  drawer?: boolean
  /** Accessible name of the navigation landmark. */
  label?: string
  /** Accessible name of the drawer backdrop. */
  closeLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  active: undefined,
  open: false,
  drawer: false,
  label: 'Navigation',
  closeLabel: 'Close navigation',
})

const emit = defineEmits<{ select: [item: SidebarItem]; close: [] }>()

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.open && props.drawer) emit('close')
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <button
    v-if="drawer && open"
    type="button"
    class="it-sidebar-backdrop"
    :aria-label="props.closeLabel"
    @click="emit('close')"
  />
  <aside
    v-bind="$attrs"
    class="it-sidebar"
    :data-drawer="drawer ? 'true' : undefined"
    :data-open="open ? 'true' : undefined"
  >
    <div v-if="$slots.header" class="it-sidebar-header">
      <slot name="header" />
    </div>
    <nav class="it-sidebar-nav" :aria-label="props.label">
      <div v-for="(group, index) in groups" :key="group.title ?? index" class="it-sidebar-group">
        <p v-if="group.title" class="it-sidebar-title">{{ group.title }}</p>
        <ul class="it-sidebar-list">
          <li v-for="item in group.items" :key="item.id">
            <component
              :is="item.href ? 'a' : 'button'"
              :href="item.href"
              :type="item.href ? undefined : 'button'"
              class="it-sidebar-link"
              :aria-current="item.id === active ? 'page' : undefined"
              @click="emit('select', item)"
            >
              <slot name="icon" :item="item" />
              <span class="it-sidebar-label">{{ item.label }}</span>
              <span v-if="item.badge" class="it-sidebar-badge">{{ item.badge }}</span>
            </component>
          </li>
        </ul>
      </div>
    </nav>
  </aside>
</template>
