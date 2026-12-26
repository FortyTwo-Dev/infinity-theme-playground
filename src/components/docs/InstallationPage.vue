<script setup lang="ts">
import CodeBlock from './CodeBlock.vue'

const startCode = `cd infinity-theme-playground
bun install
bun run dev`

const treeCode = `projects/
  infinityapp/
    infinity-theme-playground/
  infinitylib/
    infinity-theme/
    infinity-theme-vue/`

const installCode = `bun add @infinitylib/infinity-theme @infinitylib/infinity-theme-vue`

const setupCode = `import { createApp } from 'vue'
import '@infinitylib/infinity-theme'
import './styles/app.css'
import App from './App.vue'

createApp(App).mount('#app')`

const htmlCode = `<html class="it-theme" data-theme="light">`

const accentCode = `:root {
  --it-accent: #ffdf00;
  --it-accent-fg: #000000;
}`

const usageCode = `<script setup lang="ts">
import { ref } from 'vue'
import { ItButton, ItField, ItInput } from '@infinitylib/infinity-theme-vue'

const email = ref('')
<\/script>

<template>
  <ItField label="Email" html-for="email" hint="We never share your address.">
    <ItInput id="email" v-model="email" type="email" />
  </ItField>
  <ItButton :disabled="!email">Continue</ItButton>
</template>`
</script>

<template>
  <article class="docs-page">
    <header class="docs-page-header">
      <p class="docs-breadcrumb">Getting started / Installation</p>
      <h1 class="it-h2">Installation</h1>
      <p class="it-lead docs-summary">
        Run the playground locally, or install the two packages in your own Vue application.
        The playground needs no build step for the libraries: it reads their sources directly.
      </p>
    </header>

    <section class="docs-section">
      <h2 class="it-h4">Requirements</h2>
      <ul class="docs-list">
        <li><strong>Bun 1.4 or newer</strong> to install dependencies and run the Vite scripts.</li>
        <li>
          <strong>The two packages in <code>../infinitylib</code></strong>, next to the
          <code>infinityapp</code> folder:
        </li>
      </ul>
      <div class="docs-code"><CodeBlock :code="treeCode" lang="text" /></div>
      <p class="docs-prose-text">
        The stylesheet package <code>infinity-theme</code> ships its CSS source as is. The wrapper
        package <code>infinity-theme-vue</code> is read from <code>src/index.ts</code>, so its Vue
        files are compiled by the playground's Vite server.
      </p>
    </section>

    <section class="docs-section">
      <h2 class="it-h4">Run the playground</h2>
      <div class="docs-code"><CodeBlock :code="startCode" lang="bash" /></div>
      <p class="docs-prose-text">
        Vite prints a local address, usually <code>http://localhost:5173</code>. Open it in a
        browser; the page reloads when you edit a demo or a library source file.
      </p>
      <div class="docs-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Command</th>
              <th>What it does</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>bun run dev</code></td>
              <td>Starts the development server with hot reload from the library sources.</td>
            </tr>
            <tr>
              <td><code>bun run build</code></td>
              <td>Runs the type check and builds the static site into <code>dist/</code>.</td>
            </tr>
            <tr>
              <td><code>bun run preview</code></td>
              <td>Serves the production build locally.</td>
            </tr>
            <tr>
              <td><code>bun run type-check</code></td>
              <td>Runs <code>vue-tsc</code> over the app, the demos and the library wrappers.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="docs-section">
      <h2 class="it-h4">How the local resolution works</h2>
      <p class="docs-prose-text">
        <code>vite.config.ts</code> and <code>tsconfig.json</code> alias the two package names to
        the library sources instead of <code>node_modules</code>:
      </p>
      <ul class="docs-list">
        <li>
          <code>@infinitylib/infinity-theme</code> points at
          <code>../infinitylib/infinity-theme/src/css/index.css</code>.
        </li>
        <li>
          <code>@infinitylib/infinity-theme-vue</code> points at
          <code>../infinitylib/infinity-theme-vue/src/index.ts</code>, which exports every
          wrapper.
        </li>
      </ul>
      <p class="docs-prose-text">
        As a result, editing a CSS file or a Vue wrapper in <code>infinitylib</code> updates the
        page immediately, and a newly exported wrapper can be imported in a demo without
        rebuilding or publishing anything. If you move the playground folder, update the relative
        paths in both configuration files. Vite also needs access to the parent folder, which is
        configured through <code>server.fs.allow</code>.
      </p>
    </section>

    <section class="docs-section">
      <h2 class="it-h4">Use the packages in an application</h2>
      <p class="docs-prose-text">
        In a regular project, install both packages with Bun. Vue 3.5 or newer is a peer
        dependency of the wrappers.
      </p>
      <div class="docs-code"><CodeBlock :code="installCode" lang="bash" /></div>
      <p class="docs-prose-text">
        Import the theme stylesheet before your own stylesheet so your overrides come later in
        the cascade. Then scope the page with <code>it-theme</code> and pick a mode on the
        <code>html</code> element.
      </p>
      <div class="docs-code"><CodeBlock :code="setupCode" lang="typescript" /></div>
      <div class="docs-code"><CodeBlock :code="htmlCode" lang="html" /></div>
      <p class="docs-prose-text">
        The accent is not a library decision: the default is a neutral placeholder. Bind your
        brand colours once in your own CSS. A plain <code>:root</code> block wins by source order
        because it is loaded after the package.
      </p>
      <div class="docs-code"><CodeBlock :code="accentCode" lang="css" /></div>
      <p class="docs-prose-text">
        You can then import the Vue wrappers and map props and <code>v-model</code> directly to
        the theme classes:
      </p>
      <div class="docs-code"><CodeBlock :code="usageCode" lang="vue" /></div>
      <p class="docs-prose-text">
        When Tailwind CSS is part of the project, declare the full cascade order once before
        importing Tailwind:
      </p>
      <div class="docs-code">
        <CodeBlock
          code="@layer theme, base, it.tokens, it.base, it.variants, components, utilities, it.overrides;"
          lang="css"
        />
      </div>
    </section>

    <section class="docs-section">
      <h2 class="it-h4">Add a local component</h2>
      <p class="docs-prose-text">
        Components that are not in the library yet live in the app layer:
        <code>src/components/it/</code> for the Vue wrappers, <code>src/styles/it/</code> for
        their CSS, <code>src/demos/</code> for the examples and <code>src/catalog.ts</code> for
        the sidebar entry. A new catalog entry with <code>source: 'app'</code> is enough to make
        the component appear in the sidebar and get its own page. Run
        <code>bun run build</code> to verify the types before sharing it.
      </p>
      <p class="docs-prose-text">
        Continue with the <a href="#/components/button">Button</a> page to see how the examples
        and code blocks are displayed.
      </p>
    </section>
  </article>
</template>
