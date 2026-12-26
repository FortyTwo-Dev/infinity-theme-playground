<script setup lang="ts">
import { ItMeter } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const basicCode = `<ItMeter label="Storage used" :value="62" />`

const thresholdsCode = `<ItMeter
  label="Disk usage"
  :value="78"
  :min="0"
  :max="100"
  :low="25"
  :high="75"
  :optimum="90"
/>`

const rangeCode = `<ItMeter label="Average rating" :value="3" :min="0" :max="5" />`
</script>

<template>
  <DemoBlock
    title="Native meter"
    description="ItMeter wraps the native meter element and maps value, min, max, low, high and optimum to its attributes. The track, radius and status colours follow the meter contract and --it-radius. Always pass a label so assistive technology can name the gauge."
  >
    <DemoExample
      label="Default range"
      note="Value 62 over the default 0 to 100 range"
      :code="basicCode"
      fill
    >
      <ItMeter label="Storage used" :value="62" />
    </DemoExample>
    <DemoExample
      label="Thresholds"
      note="low, high and optimum let the browser colour the gauge by range"
      :code="thresholdsCode"
      fill
    >
      <ItMeter
        label="Disk usage"
        :value="78"
        :min="0"
        :max="100"
        :low="25"
        :high="75"
        :optimum="90"
      />
    </DemoExample>
    <DemoExample
      label="Custom range"
      note="min and max define a 0 to 5 scale"
      :code="rangeCode"
      fill
    >
      <ItMeter label="Average rating" :value="3" :min="0" :max="5" />
    </DemoExample>
  </DemoBlock>
</template>
