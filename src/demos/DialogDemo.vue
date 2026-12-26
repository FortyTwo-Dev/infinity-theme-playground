<script setup lang="ts">
import { ref } from 'vue'
import { ItButton } from '@infinitylib/infinity-theme-vue'
import { ItDialog } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

type Position = 'top' | 'middle' | 'bottom'

const open = ref(false)
const position = ref<Position>('middle')
const persistent = ref(false)

function openDialog(at: Position, keepOpen = false) {
  position.value = at
  persistent.value = keepOpen
  open.value = true
}

const middleCode = `<ItDialog
  :open="open"
  position="middle"
  labelled-by="dialog-title"
  @close="open = false"
>
  <h2 id="dialog-title" class="it-h3">Dialog title</h2>
  <p>Dialog content goes here.</p>
  <div class="it-dialog-actions">
    <ItButton variant="secondary" @click="open = false">Close</ItButton>
  </div>
</ItDialog>`

const topCode = `<ItDialog
  :open="open"
  position="top"
  labelled-by="dialog-title"
  @close="open = false"
>
  <h2 id="dialog-title" class="it-h3">Dialog title</h2>
  <p>Dialog content goes here.</p>
  <div class="it-dialog-actions">
    <ItButton variant="secondary" @click="open = false">Close</ItButton>
  </div>
</ItDialog>`

const persistentCode = `<ItDialog
  :open="open"
  position="middle"
  persistent
  labelled-by="dialog-title"
  @close="open = false"
>
  <h2 id="dialog-title" class="it-h3">Dialog title</h2>
  <p>Escape does not dismiss this dialog.</p>
  <div class="it-dialog-actions">
    <ItButton variant="secondary" @click="open = false">Close</ItButton>
  </div>
</ItDialog>`
</script>

<template>
  <DemoBlock
    title="Native dialog"
    description="ItDialog wraps the native dialog element: showModal provides modality, focus containment and Escape handling without extra script. Control visibility with open and react to the close event. The labelledBy prop points at the element that names the dialog."
  >
    <DemoExample
      label="Middle position"
      note="Centred in the viewport, the default placement"
      :code="middleCode"
    >
      <ItButton @click="openDialog('middle')">Open dialog</ItButton>
    </DemoExample>
    <DemoExample
      label="Top position"
      note="Placed near the top of the viewport for long content"
      :code="topCode"
    >
      <ItButton @click="openDialog('top')">Open dialog</ItButton>
    </DemoExample>
    <DemoExample
      label="Persistent"
      note="Escape does not dismiss it; an action inside has to close it"
      :code="persistentCode"
    >
      <ItButton @click="openDialog('middle', true)">Open persistent dialog</ItButton>
    </DemoExample>
  </DemoBlock>

  <ItDialog
    :open="open"
    :position="position"
    :persistent="persistent"
    labelled-by="demo-dialog-title"
    @close="open = false"
  >
    <h2 id="demo-dialog-title" class="it-h3">Dialog title</h2>
    <p>Dialog content goes here, with an action to close the dialog.</p>
    <div class="it-dialog-actions">
      <ItButton variant="secondary" @click="open = false">Close</ItButton>
    </div>
  </ItDialog>
</template>
