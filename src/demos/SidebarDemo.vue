<script setup lang="ts">
import { ref } from 'vue'
import { ItSidebar, type SidebarGroup, type SidebarItem } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const active = ref('button')

const groups: SidebarGroup[] = [
  {
    title: 'Actions',
    items: [{ id: 'button', label: 'Button' }],
  },
  {
    title: 'Forms',
    items: [
      { id: 'input', label: 'Input' },
      { id: 'select', label: 'Select' },
    ],
  },
  {
    title: 'Display',
    items: [
      { id: 'card', label: 'Card', badge: 'app' },
      { id: 'badge', label: 'Badge', badge: 'app' },
    ],
  },
]

function onSelect(item: SidebarItem) {
  active.value = item.id
}

const code = `<ItSidebar :groups="groups" :active="active" label="Sections" @select="onSelect">
  <template #header>
    <p class="it-small it-muted">Sections</p>
  </template>
</ItSidebar>

<!-- Below 64rem, add drawer and control open: -->
<ItSidebar
  :groups="groups"
  :active="active"
  drawer
  :open="open"
  @close="open = false"
  @select="onSelect"
/>`
</script>

<template>
  <DemoBlock
    title="Grouped navigation"
    description="ItSidebar renders titled groups of links or buttons and marks the active item with aria-current=page. Items accept href for page links or emit select for in-page navigation. Pass drawer to turn the sidebar into an off-canvas panel below 64rem, controlled with open, close and the backdrop."
  >
    <DemoExample
      label="Sidebar groups"
      note="Click an item to update the active state"
      :code="code"
      fill
    >
      <div class="demo-sidebar-frame">
        <ItSidebar
          :groups="groups"
          :active="active"
          label="Demo sections"
          @select="onSelect"
        >
          <template #header>
            <p class="it-small it-muted">Sections</p>
          </template>
        </ItSidebar>
      </div>
    </DemoExample>
  </DemoBlock>
</template>

<style scoped>
.demo-sidebar-frame {
  block-size: 18rem;
  inline-size: 100%;
  max-inline-size: 18rem;
  overflow: hidden;
  border: var(--it-border-width) solid var(--it-border);
  border-radius: var(--it-radius);
}

.demo-sidebar-frame .it-sidebar {
  block-size: 100%;
}
</style>
