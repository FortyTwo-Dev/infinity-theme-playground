<script setup lang="ts">
import { ItButton } from '@infinitylib/infinity-theme-vue'
import { ItNavbar } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const staticCode = `<ItNavbar label="Main navigation">
  <template #start>
    <a href="#" class="it-navbar-brand">Acme</a>
  </template>
  <a href="#" class="it-nav-link" aria-current="page">Home</a>
  <a href="#" class="it-nav-link">Docs</a>
  <template #end>
    <ItButton variant="secondary" size="sm">Sign in</ItButton>
  </template>
</ItNavbar>`

const stickyCode = `<ItNavbar sticky label="Main navigation">
  <template #start>
    <a href="#" class="it-navbar-brand">Acme</a>
  </template>
  <a href="#" class="it-nav-link" aria-current="page">Home</a>
  <a href="#" class="it-nav-link">Docs</a>
  <template #end>
    <ItButton variant="secondary" size="sm">Sign in</ItButton>
  </template>
</ItNavbar>`
</script>

<template>
  <DemoBlock
    title="Three-slot navbar"
    description="ItNavbar exposes three slots: start for the brand and menu toggle, the default slot for navigation links and end for actions such as a theme button. Use the label prop to name the navigation landmark."
  >
    <DemoExample
      label="Static navbar"
      note="Brand, links and actions in one row"
      :code="staticCode"
      fill
    >
      <ItNavbar label="Demo navigation">
        <template #start>
          <a class="it-navbar-brand" href="#" @click.prevent>Acme</a>
        </template>
        <a class="it-nav-link" href="#" aria-current="page" @click.prevent>Home</a>
        <a class="it-nav-link" href="#" @click.prevent>Docs</a>
        <template #end>
          <ItButton variant="secondary" size="sm">Sign in</ItButton>
        </template>
      </ItNavbar>
    </DemoExample>
    <DemoExample
      label="Sticky navbar"
      note="Scroll inside the preview to see the bar stay at the top"
      :code="stickyCode"
      fill
    >
      <div class="demo-sticky-frame" tabindex="0" aria-label="Sticky navbar scroll preview">
        <ItNavbar sticky label="Sticky demo navigation">
          <template #start>
            <a class="it-navbar-brand" href="#" @click.prevent>Acme</a>
          </template>
          <a class="it-nav-link" href="#" aria-current="page" @click.prevent>Home</a>
          <a class="it-nav-link" href="#" @click.prevent>Docs</a>
          <template #end>
            <ItButton variant="secondary" size="sm">Sign in</ItButton>
          </template>
        </ItNavbar>
        <div class="demo-sticky-lines">
          <p v-for="line in 8" :key="line">Line {{ line }} of scrolling content.</p>
        </div>
      </div>
    </DemoExample>
  </DemoBlock>
</template>

<style scoped>
.demo-sticky-frame {
  block-size: 12rem;
  inline-size: 100%;
  overflow-y: auto;
  border: var(--it-border-width) solid var(--it-border);
  border-radius: var(--it-radius);
  background-color: var(--it-bg);
  scrollbar-color: var(--it-border) transparent;
  scrollbar-width: thin;
}

.demo-sticky-frame:focus-visible {
  outline: var(--it-focus-width) solid var(--it-focus-ring);
  outline-offset: var(--it-focus-offset);
}

.demo-sticky-lines {
  display: flex;
  flex-direction: column;
  gap: var(--it-space-2);
  padding: var(--it-space-4);
}

.demo-sticky-lines p {
  margin: 0;
  color: var(--it-muted);
  font-size: var(--it-font-size-2);
}
</style>
