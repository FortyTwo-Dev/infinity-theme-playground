<script setup lang="ts">
import { ref } from 'vue'
import { ItField, ItRange } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const volume = ref(40)
const fixed = ref(70)

const volumeCode = `<ItField label="Volume" html-for="volume" :hint="\`Value: \${volume}\`">
  <ItRange id="volume" v-model="volume" :min="0" :max="100" :step="5" />
</ItField>`

const disabledCode = `<ItField label="Fixed value" html-for="fixed" hint="Value: 70">
  <ItRange id="fixed" v-model="fixed" disabled />
</ItField>`
</script>

<template>
  <DemoBlock
    title="Range slider"
    description="ItRange binds a number with v-model and forwards min, max and step to the native slider. The track, the filled portion and the thumb follow the --it-range-* knobs, radius and accent tokens, and the wrapper exposes the current ratio as --it-range-progress. Put the current value in a field hint when the exact number matters."
  >
    <DemoExample
      label="Volume"
      note="Step of 5 between 0 and 100"
      :code="volumeCode"
      fill
    >
      <div class="demo-form">
        <ItField label="Volume" html-for="demo-range-volume" :hint="`Value: ${volume}`">
          <ItRange id="demo-range-volume" v-model="volume" :min="0" :max="100" :step="5" />
        </ItField>
      </div>
    </DemoExample>
    <DemoExample
      label="Disabled"
      note="Shows a fixed value that cannot be moved"
      :code="disabledCode"
      fill
    >
      <div class="demo-form">
        <ItField label="Fixed value" html-for="demo-range-disabled" hint="Value: 70">
          <ItRange id="demo-range-disabled" v-model="fixed" disabled />
        </ItField>
      </div>
    </DemoExample>
  </DemoBlock>
</template>
