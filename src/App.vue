<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watchEffect } from 'vue'
import { ItFooter, ItNavbar, ItSidebar, ItThemeToggle, type SidebarGroup } from '@/components/it'
import ComponentPage from '@/components/docs/ComponentPage.vue'
import CustomizationPage from '@/components/docs/CustomizationPage.vue'
import InstallationPage from '@/components/docs/InstallationPage.vue'
import LayoutsOverviewPage from '@/components/docs/LayoutsOverviewPage.vue'
import OverviewPage from '@/components/docs/OverviewPage.vue'
import { CATALOG, FAMILIES, LAYOUT_ENTRIES, type CatalogEntry } from '@/catalog'
import { CUSTOMIZATION_TOPICS, type CustomizationTopic } from '@/customization'

type Theme = 'light' | 'dark'
type Section = 'components' | 'layout' | 'customization'

const THEME_STORAGE_KEY = 'infinity-theme-mode'

function initialTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // Storage can be unavailable in private or restricted contexts.
  }

  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark'
  }

  return 'light'
}

const theme = ref<Theme>(initialTheme())

watchEffect(() => {
  const mode = theme.value
  document.documentElement.dataset.theme = mode

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode)
  } catch {
    // Keep the in-memory theme when storage is unavailable.
  }
})

function parseRoute(): string {
  const hash = window.location.hash.replace(/^#\/?/, '')
  if (hash === '' || hash === 'components' || hash === 'components/') return 'components-overview'
  if (hash === 'installation' || hash === 'components/installation') return 'installation'
  if (hash === 'layouts' || hash === 'layouts/') return 'layouts-overview'
  if (hash === 'customization' || hash === 'customization/') return 'customization-overview'

  const componentMatch = /^components\/([\w-]+)$/.exec(hash)
  if (componentMatch) {
    const entry = CATALOG.find((item) => item.id === componentMatch[1])
    return entry && entry.source === 'lib' ? entry.id : 'components-overview'
  }

  const layoutMatch = /^layouts\/([\w-]+)$/.exec(hash)
  if (layoutMatch) {
    const entry = CATALOG.find((item) => item.id === layoutMatch[1])
    return entry && entry.source === 'app' ? entry.id : 'layouts-overview'
  }

  const customizationMatch = /^customization\/([\w-]+)$/.exec(hash)
  if (customizationMatch) {
    const topic = CUSTOMIZATION_TOPICS.find((item) => item.id === customizationMatch[1])
    return topic ? `customization-${topic.id}` : 'customization-overview'
  }

  return 'components-overview'
}

const pageId = ref(parseRoute())
const sidebarOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
const mainContent = ref<HTMLElement | null>(null)

const activeEntry = computed<CatalogEntry | null>(
  () => CATALOG.find((entry) => entry.id === pageId.value) ?? null,
)

const section = computed<Section>(() => {
  if (pageId.value.startsWith('customization')) return 'customization'
  if (pageId.value === 'layouts-overview' || activeEntry.value?.source === 'app') return 'layout'
  return 'components'
})

const customizationTopic = computed<CustomizationTopic>(() => {
  const id = pageId.value.replace(/^customization-/, '')
  return (
    CUSTOMIZATION_TOPICS.find((topic) => topic.id === id) ??
    CUSTOMIZATION_TOPICS[0] ?? {
      id: 'overview',
      label: 'Overview',
      title: 'Customization',
      summary: '',
      sections: [],
    }
  )
})

const activeId = computed(() => {
  if (activeEntry.value) return activeEntry.value.id
  if (pageId.value === 'installation') return 'installation'
  if (pageId.value === 'layouts-overview') return 'layouts-overview'
  if (pageId.value === 'customization-overview') return 'customization-overview'
  if (section.value === 'customization') return pageId.value
  return 'components-overview'
})

const componentGroups = computed<SidebarGroup[]>(() => [
  {
    title: 'Getting started',
    items: [
      { id: 'components-overview', label: 'Overview', href: '#/components/' },
      { id: 'installation', label: 'Installation', href: '#/components/installation' },
    ],
  },
  ...FAMILIES.map((family) => ({
    title: family.label,
    items: CATALOG.filter(
      (entry) => entry.source === 'lib' && entry.family === family.id,
    ).map((entry) => ({
      id: entry.id,
      label: entry.name,
      href: `#/components/${entry.id}`,
    })),
  })).filter((group) => group.items.length > 0),
])

const layoutGroups: SidebarGroup[] = [
  {
    title: 'Layout',
    items: [
      { id: 'layouts-overview', label: 'Overview', href: '#/layouts/' },
      ...LAYOUT_ENTRIES.map((entry) => ({
        id: entry.id,
        label: entry.name,
        href: `#/layouts/${entry.id}`,
      })),
    ],
  },
]

const customizationGroups: SidebarGroup[] = [
  {
    title: 'Customization',
    items: CUSTOMIZATION_TOPICS.map((topic) => ({
      id: `customization-${topic.id}`,
      label: topic.label,
      href: topic.id === 'overview' ? '#/customization/' : `#/customization/${topic.id}`,
    })),
  },
]

const sidebarGroups = computed<SidebarGroup[]>(() => {
  if (section.value === 'layout') return layoutGroups
  if (section.value === 'customization') return customizationGroups
  return componentGroups.value
})

const sidebarLabel = computed(() => {
  if (section.value === 'layout') return 'Infinity Theme Layout'
  if (section.value === 'customization') return 'Customization'
  return 'Components'
})

function syncRoute() {
  pageId.value = parseRoute()
  window.scrollTo(0, 0)
}

function closeSidebar() {
  if (!sidebarOpen.value) return
  sidebarOpen.value = false
  menuButton.value?.focus()
}

function onSelect() {
  sidebarOpen.value = false
}

function skipToContent() {
  mainContent.value?.focus()
}

onMounted(() => window.addEventListener('hashchange', syncRoute))
onUnmounted(() => window.removeEventListener('hashchange', syncRoute))
</script>

<template>
  <a class="docs-skip-link" href="#docs-content" @click.prevent="skipToContent">
    Skip to content
  </a>

  <ItNavbar sticky label="Site navigation" class="docs-navbar">
    <template #start>
      <button
        ref="menuButton"
        type="button"
        class="docs-menu-button"
        aria-controls="docs-sidebar"
        :aria-expanded="sidebarOpen"
        aria-label="Open navigation"
        @click="sidebarOpen = !sidebarOpen"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <a class="docs-brand" href="#/components/" @click="sidebarOpen = false">
        <span class="docs-brand-mark" aria-hidden="true">∞</span>
        <span>Infinity Theme</span>
        <span class="it-badge it-badge-neutral it-badge-sm">docs</span>
      </a>
    </template>

    <a
      class="it-nav-link"
      href="#/components/"
      :aria-current="section === 'components' ? 'page' : undefined"
    >
      Components
    </a>
    <a
      class="it-nav-link"
      href="#/layouts/"
      :aria-current="section === 'layout' ? 'page' : undefined"
    >
      Layout
    </a>
    <a
      class="it-nav-link"
      href="#/customization/"
      :aria-current="section === 'customization' ? 'page' : undefined"
    >
      Customization
    </a>

    <template #end>
      <ItThemeToggle v-model="theme" />
    </template>
  </ItNavbar>

  <div class="docs-shell">
    <ItSidebar
      id="docs-sidebar"
      drawer
      :label="sidebarLabel"
      close-label="Close navigation"
      :groups="sidebarGroups"
      :active="activeId"
      :open="sidebarOpen"
      @select="onSelect"
      @close="closeSidebar"
    />

    <main id="docs-content" ref="mainContent" class="docs-main" tabindex="-1">
      <InstallationPage v-if="activeId === 'installation'" />
      <LayoutsOverviewPage v-else-if="activeId === 'layouts-overview'" />
      <CustomizationPage v-else-if="section === 'customization'" :topic="customizationTopic" />
      <ComponentPage v-else-if="activeEntry" :entry="activeEntry" />
      <OverviewPage v-else />

      <ItFooter label="Site links">
        <template #credit>Infinity Theme Playground</template>
        <a class="it-link-accent it-small" href="#/components/">Components</a>
        <a class="it-link-accent it-small" href="#/components/installation">Installation</a>
        <a class="it-link-accent it-small" href="#/layouts/">Layout</a>
        <a class="it-link-accent it-small" href="#/customization/">Customization</a>
      </ItFooter>
    </main>
  </div>
</template>
