<script setup lang="ts">
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const inlineCode = `<p>Run <code>npm pack --dry-run</code> and press <kbd>Enter</kbd>. Output: <samp>Build complete</samp>.</p>`

const preCode = `<pre><code>const theme = 'light'
setTheme(theme)</code></pre>`
</script>

<template>
  <DemoBlock
    title="Code and preformatted text"
    description="Inline code, keyboard keys and sample output share the monospace stack and surface tokens. A preformatted block adds a frame, padding, radius and overflow scrolling."
  >
    <DemoExample
      label="Inline code, key and output"
      note="code, kbd and samp inside a paragraph"
      :code="inlineCode"
      lang="html"
      fill
    >
      <p>
        Run <code>npm pack --dry-run</code> and press <kbd>Enter</kbd>. Output:
        <samp>Build complete</samp>.
      </p>
    </DemoExample>
    <DemoExample
      label="Preformatted block"
      note="Surface background, border and horizontal overflow"
      :code="preCode"
      lang="html"
      fill
    >
      <pre><code>const theme = 'light'
setTheme(theme)</code></pre>
    </DemoExample>
  </DemoBlock>
</template>
