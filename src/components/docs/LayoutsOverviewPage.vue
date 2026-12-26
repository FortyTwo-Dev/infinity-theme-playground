<script setup lang="ts">
import { ItBadge } from '@infinitylib/infinity-theme-vue'
import { familyLabel, LAYOUT_ENTRIES } from '@/catalog'
</script>

<template>
  <article class="docs-overview">
    <header class="docs-page-header">
      <p class="docs-breadcrumb">Infinity Theme Layout / Overview</p>
      <div class="docs-title-row">
        <h1 class="it-h2">Infinity Theme Layout</h1>
        <ItBadge variant="neutral" soft size="sm">App</ItBadge>
      </div>
      <p class="it-lead docs-summary">
        The composition layer of Infinity Theme. Its components assemble the atomic primitives of
        <code>@infinitylib/infinity-theme-vue</code> into more complex and precise pieces: error
        banners, cards, accordions, dialogs, navigation shells, notification regions and layout
        primitives.
      </p>
      <p class="docs-component-name">
        <span>Future package</span>
        <code>@infinitylib/infinity-theme-layout</code>
        <span>incubated in src/components/it</span>
      </p>
    </header>

    <section class="docs-section">
      <h2 class="it-h4">Principles</h2>
      <ul class="docs-list">
        <li>
          <strong>Compose, do not duplicate.</strong> A layout component reuses primitives such as
          <code>ItAlert</code>, <code>ItButton</code> and <code>ItDialog</code>; it owns only its
          structure, spacing and micro-layout.
        </li>
        <li>
          <strong>Theme tokens only.</strong> No brand colour, no brand typeface and no new brand
          token. Classes stay in <code>it-*</code> so markup survives a later promotion.
        </li>
        <li>
          <strong>One way dependency.</strong> The layout package will depend on the atomic theme
          packages; the core theme and its Vue wrappers never depend on layout.
        </li>
        <li>
          <strong>Separate stylesheet.</strong> Layout CSS ships on its own, imported after the
          theme stylesheet, in the existing <code>it.*</code> cascade layers.
        </li>
      </ul>
    </section>

    <section class="docs-section">
      <h2 class="it-h4">Candidates</h2>
      <p class="docs-prose-text">
        These components currently live in the app layer and are presented on their own routes
        under <code>#/layouts/</code>. Each card opens its preview and code. When the layout
        package exists, they move there and their source switches to the package.
      </p>
      <div class="docs-cards">
        <a
          v-for="entry in LAYOUT_ENTRIES"
          :key="entry.id"
          class="docs-candidate"
          :href="`#/layouts/${entry.id}`"
        >
          <span class="docs-candidate-head">
            <span class="docs-candidate-name">{{ entry.name }}</span>
            <span class="it-badge it-badge-neutral it-badge-soft it-badge-sm">
              {{ familyLabel(entry.family) }}
            </span>
          </span>
          <span class="docs-candidate-summary">{{ entry.summary }}</span>
          <code class="docs-candidate-tag">{{ entry.tag }}</code>
        </a>
      </div>
    </section>
  </article>
</template>
