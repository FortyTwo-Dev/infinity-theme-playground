<script setup lang="ts">
import { computed, ref } from 'vue'
import { ItErrorBanner } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const attempts = ref(0)

function retry() {
  attempts.value += 1
}

const retryNote = computed(() =>
  attempts.value ? `Retry emitted ${attempts.value} time(s)` : 'Each click emits retry once',
)

const retryCode = `<ItErrorBanner
  message="Unable to load data. Check your connection and try again."
  retry-label="Try again"
  @retry="retry"
/>`

const longCode = `<ItErrorBanner
  message="The report could not be generated because the selected period contains no completed sessions."
  retry-label="Try again"
/>`
</script>

<template>
  <DemoBlock
    title="Error banner"
    description="ItErrorBanner shows a short error message with a retry action. The retry event lets the parent repeat the failed request while the banner stays visible until the state changes."
  >
    <DemoExample label="Retry action" :note="retryNote" :code="retryCode" fill>
      <ItErrorBanner
        message="Unable to load data. Check your connection and try again."
        retry-label="Try again"
        @retry="retry"
      />
    </DemoExample>
    <DemoExample
      label="Long message"
      note="Text wraps while the button stays aligned"
      :code="longCode"
      fill
    >
      <ItErrorBanner
        message="The report could not be generated because the selected period contains no completed sessions. Choose another period and try again."
        retry-label="Try again"
      />
    </DemoExample>
  </DemoBlock>
</template>
