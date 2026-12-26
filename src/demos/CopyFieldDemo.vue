<script setup lang="ts">
import { ItCopyField } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const shareCode = `<ItCopyField
  value="https://example.com/share/abc123"
  copy-label="Copy"
  copied-label="Copied"
  error-label="Copy failed"
/>`

const longCode = `<ItCopyField
  value="https://example.com/share/7f3c9a1e5b2d4f6a8c0e1d3b5a7c9e2f4b6d8a0c"
  copy-label="Copy"
  copied-label="Copied"
  error-label="Copy failed"
/>`
</script>

<template>
  <DemoBlock
    title="Copy field"
    description="ItCopyField shows a monospace value next to a copy button. It writes to the clipboard, shows a confirmation for two seconds and reports an error when the Clipboard API is unavailable, for example on an insecure origin."
  >
    <DemoExample label="Share link" note="Try the copy button" :code="shareCode" fill>
      <ItCopyField
        value="https://example.com/share/abc123"
        copy-label="Copy"
        copied-label="Copied"
        error-label="Copy failed"
      />
    </DemoExample>
    <DemoExample
      label="Long value"
      note="The value wraps instead of pushing the button out"
      :code="longCode"
      fill
    >
      <ItCopyField
        value="https://example.com/share/7f3c9a1e5b2d4f6a8c0e1d3b5a7c9e2f4b6d8a0c"
        copy-label="Copy"
        copied-label="Copied"
        error-label="Copy failed"
      />
    </DemoExample>
  </DemoBlock>
</template>
