<script setup lang="ts">
import { ItBadge } from '@infinitylib/infinity-theme-vue'
import { ItCard, ItCardBody, ItCardTitle } from '@/components/it'
</script>

<template>
  <article class="docs-overview">
    <header class="docs-page-header">
      <p class="docs-breadcrumb">Getting started / Overview</p>
      <div class="docs-title-row">
        <h1 class="it-h2">Infinity Theme</h1>
        <ItBadge variant="primary" size="sm">Playground</ItBadge>
      </div>
      <p class="it-lead docs-summary">
        Infinity Theme is a CSS-first design token and component theme, paired with Vue wrappers
        that map props and v-model to it-* classes. This playground is the local documentation
        and test bench for both packages: browse every component, try its states and copy the
        highlighted Vue snippet that produces each example.
      </p>
    </header>

    <section class="docs-section">
      <h2 class="it-h4">What you can do here</h2>
      <ul class="docs-list">
        <li>
          <strong>Pick a section in the header.</strong> Components holds the Elements family for
          bare HTML styles alongside the atomic library components, Layout holds the candidates
          for Infinity Theme Layout and Customization explains tokens, typography, cascade layers
          and skins. Each section has its own sidebar.
        </li>
        <li>
          <strong>Try real states.</strong> Every example is interactive: toggle a checkbox, open
          a dialog, move a slider or remove a badge. Each example keeps its Vue code visible below
          the preview strip.
        </li>
        <li>
          <strong>Check both colour modes.</strong> The icon in the header switches between light
          and dark. Tokens, status colours and syntax colours follow the active mode.
        </li>
        <li>
          <strong>Add components without waiting for a release.</strong> Library components and
          app components live in the same playground under separate sections, so a new component
          can be built, documented and tested here first.
        </li>
      </ul>
    </section>

    <section class="docs-section">
      <h2 class="it-h4">Two layers of components</h2>
      <div class="docs-cards">
        <ItCard border>
          <ItCardBody>
            <ItCardTitle as="h3" size="sm">
              Library components
              <ItBadge variant="primary" size="sm">Lib</ItBadge>
            </ItCardTitle>
            <p>
              Imported from <code>@infinitylib/infinity-theme-vue</code> and styled by
              <code>@infinitylib/infinity-theme</code>, which also ships the bare HTML element
              styles listed under Elements. They form the published API of the theme, and their
              sources are read directly from <code>../infinitylib</code>, so edits appear live with
              no build or publish step.
            </p>
          </ItCardBody>
        </ItCard>

        <ItCard border>
          <ItCardBody>
            <ItCardTitle as="h3" size="sm">
              App components
              <ItBadge variant="neutral" soft size="sm">App</ItBadge>
            </ItCardTitle>
            <p>
              Defined in <code>src/components/it</code> and styled in
              <code>src/styles/it</code> with the same <code>it-*</code> tokens and cascade layers.
              They work immediately, without waiting for a release of the packages, are grouped
              in the Layout section at <code>#/layouts/</code>, and can be promoted to the
              library once their API is settled.
            </p>
          </ItCardBody>
        </ItCard>
      </div>
    </section>

    <section class="docs-section">
      <h2 class="it-h4">How a component page is organised</h2>
      <p class="docs-prose-text">
        A page opens with the component name, its summary and a badge showing whether it comes
        from the library (<strong>Lib</strong>) or from the app (<strong>App</strong>). The
        examples below are grouped by purpose. Each group has a short explanation, then one
        stacked example per possibility: a label with a useful note, a preview zone that
        contains only the component, and the matching highlighted Vue code underneath.
      </p>
    </section>

    <section class="docs-section">
      <h2 class="it-h4">Adding a component locally</h2>
      <ol class="docs-step-list">
        <li>
          Create the stylesheet in <code>src/styles/it/</code> using the <code>--it-*</code> tokens
          and import it from <code>src/styles/it/index.css</code>.
        </li>
        <li>
          Add the wrapper in <code>src/components/it/</code> and export it from
          <code>src/components/it/index.ts</code>.
        </li>
        <li>
          Write its demo in <code>src/demos/</code> and add one entry to
          <code>src/catalog.ts</code> with <code>source: 'app'</code>. Append its id to
          <code>LAYOUT_ORDER</code> so it appears in the Layout sidebar and is served under
          <code>#/layouts/&lt;id&gt;</code>.
        </li>
        <li>
          Run <code>bun run build</code> here. When the component is ready for the core packages,
          move it and switch its <code>source</code> to <code>lib</code>; it then appears under
          Components at <code>#/components/&lt;id&gt;</code>.
        </li>
      </ol>
      <p class="docs-prose-text">
        The <a href="#/components/installation">Installation</a> page covers the commands and the
        local resolution setup in detail.
      </p>
    </section>
  </article>
</template>
