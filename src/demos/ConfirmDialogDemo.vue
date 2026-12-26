<script setup lang="ts">
import { computed, ref } from 'vue'
import { ItButton } from '@infinitylib/infinity-theme-vue'
import { ItConfirmDialog } from '@/components/it'
import DemoBlock from '@/components/docs/DemoBlock.vue'
import DemoExample from '@/components/docs/DemoExample.vue'

const openDelete = ref(false)
const openPublish = ref(false)
const lastAction = ref<'confirmed' | 'cancelled' | null>(null)

const deleteNote = computed(() =>
  lastAction.value
    ? `Last action: ${lastAction.value}`
    : 'Danger button for irreversible actions',
)

const publishNote = computed(() =>
  lastAction.value
    ? `Last action: ${lastAction.value}`
    : 'Primary button for publishing or confirming',
)

function onConfirm() {
  lastAction.value = 'confirmed'
}

function onCancel() {
  lastAction.value = 'cancelled'
}

const deleteCode = `<ItConfirmDialog
  v-model="openDelete"
  title="Delete this item?"
  message="This action is permanent and cannot be undone."
  confirm-label="Delete"
  cancel-label="Cancel"
  @confirm="onConfirm"
  @cancel="onCancel"
/>`

const publishCode = `<ItConfirmDialog
  v-model="openPublish"
  variant="primary"
  title="Publish changes?"
  message="Your changes will be visible to everyone."
  confirm-label="Publish"
  cancel-label="Cancel"
  @confirm="onConfirm"
  @cancel="onCancel"
/>`
</script>

<template>
  <DemoBlock
    title="Confirmation"
    description="ItConfirmDialog builds a confirmation on top of ItDialog. It closes itself on confirm or cancel, emits the matching event and can show a loading state with pending or an error message while the action runs."
  >
    <DemoExample label="Delete confirmation" :note="deleteNote" :code="deleteCode">
      <ItButton variant="danger" @click="openDelete = true">Delete item</ItButton>
    </DemoExample>
    <DemoExample label="Publish confirmation" :note="publishNote" :code="publishCode">
      <ItButton @click="openPublish = true">Publish changes</ItButton>
    </DemoExample>
  </DemoBlock>

  <ItConfirmDialog
    v-model="openDelete"
    title="Delete this item?"
    message="This action is permanent and cannot be undone."
    confirm-label="Delete"
    cancel-label="Cancel"
    @confirm="onConfirm"
    @cancel="onCancel"
  />
  <ItConfirmDialog
    v-model="openPublish"
    variant="primary"
    title="Publish changes?"
    message="Your changes will be visible to everyone."
    confirm-label="Publish"
    cancel-label="Cancel"
    @confirm="onConfirm"
    @cancel="onCancel"
  />
</template>
