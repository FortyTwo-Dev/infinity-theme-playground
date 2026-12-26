<script setup lang="ts">
import { computed, ref } from 'vue'
import { ItFileDropzone } from '@infinitylib/infinity-theme-vue'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const singleFiles = ref<File[]>([])
const multiFiles = ref<File[]>([])

const singleNote = computed(() =>
  singleFiles.value.length
    ? `Selected: ${singleFiles.value.map((file) => file.name).join(', ')}`
    : 'Drop or choose a JSON or CSV file',
)

const multiNote = computed(() =>
  multiFiles.value.length
    ? `${multiFiles.value.length} selected: ${multiFiles.value.map((file) => file.name).join(', ')}`
    : 'Drop or choose several images or PDFs',
)

const singleCode = `<ItFileDropzone
  v-model="singleFiles"
  label="Upload a report"
  title="Drop a report here or click to browse"
  hint="JSON or CSV files"
  accept=".json,.csv"
/>`

const multipleCode = `<ItFileDropzone
  v-model="multiFiles"
  label="Upload attachments"
  title="Drop images or PDFs"
  hint="Several files allowed"
  accept=".png,.jpg,.pdf"
  multiple
/>`

const invalidCode = `<ItFileDropzone
  label="Upload a signed PDF"
  title="Drop a signed PDF"
  hint="Invalid state uses the danger border"
  accept=".pdf"
  invalid
/>`

const disabledCode = `<ItFileDropzone
  label="Upload disabled"
  title="Uploads are disabled"
  hint="This account cannot send files"
  disabled
/>`
</script>

<template>
  <DemoBlock
    title="File dropzone"
    description="ItFileDropzone wraps a visually hidden native file input in a dropzone. Click anywhere on the zone or press Enter on the focused input to open the picker; drop files onto the zone to select them. The File[] selection is bound with v-model, while the change event still carries the same array. It reuses the input family tokens and accepts accept, multiple, invalid and disabled."
  >
    <DemoExample
      label="Single file"
      :note="singleNote"
      :code="singleCode"
      fill
    >
      <div class="demo-form">
        <ItFileDropzone
          v-model="singleFiles"
          label="Upload a report"
          title="Drop a report here or click to browse"
          hint="JSON or CSV files"
          accept=".json,.csv"
        />
      </div>
    </DemoExample>
    <DemoExample
      label="Multiple files"
      :note="multiNote"
      :code="multipleCode"
      fill
    >
      <div class="demo-form">
        <ItFileDropzone
          v-model="multiFiles"
          label="Upload attachments"
          title="Drop images or PDFs"
          hint="Several files allowed"
          accept=".png,.jpg,.pdf"
          multiple
        />
      </div>
    </DemoExample>
    <DemoExample
      label="Invalid"
      note="Switches the dashed border to the danger token"
      :code="invalidCode"
      fill
    >
      <div class="demo-form">
        <ItFileDropzone
          label="Upload a signed PDF"
          title="Drop a signed PDF"
          hint="Invalid state uses the danger border"
          accept=".pdf"
          invalid
        />
      </div>
    </DemoExample>
    <DemoExample
      label="Disabled"
      note="The zone and the hidden picker are locked"
      :code="disabledCode"
      fill
    >
      <div class="demo-form">
        <ItFileDropzone
          label="Upload disabled"
          title="Uploads are disabled"
          hint="This account cannot send files"
          disabled
        />
      </div>
    </DemoExample>
  </DemoBlock>
</template>
