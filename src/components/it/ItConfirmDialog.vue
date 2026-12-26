<script setup lang="ts">
import { useId } from 'vue'
import { ItButton } from '@infinitylib/infinity-theme-vue'
import ItDialog from './ItDialog.vue'

interface Props {
  title?: string
  message?: string
  confirmLabel?: string
  cancelLabel?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  pending?: boolean
  persistent?: boolean
  error?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Confirm',
  message: undefined,
  confirmLabel: 'Confirm',
  cancelLabel: 'Cancel',
  variant: 'danger',
  pending: false,
  persistent: false,
  error: undefined,
})

const emit = defineEmits<{ confirm: []; cancel: [] }>()
const open = defineModel<boolean>({ default: false })
const titleId = useId()

function cancel() {
  if (props.pending) return
  open.value = false
  emit('cancel')
}

function confirm() {
  if (props.pending) return
  open.value = false
  emit('confirm')
}

/** Escape or a forced close lands here; only an open dialog is a cancel. */
function handleClose() {
  if (!open.value) return
  cancel()
}
</script>

<template>
  <ItDialog
    :open="open"
    :persistent="props.persistent || props.pending"
    :labelled-by="titleId"
    @close="handleClose"
  >
    <h2 v-if="props.title" :id="titleId" class="it-h3">{{ props.title }}</h2>
    <p v-if="props.message">{{ props.message }}</p>
    <slot />
    <p v-if="props.error" class="it-field-error" role="alert">{{ props.error }}</p>
    <div class="it-dialog-actions">
      <ItButton variant="ghost" :disabled="props.pending" @click="cancel">
        {{ props.cancelLabel }}
      </ItButton>
      <ItButton :variant="props.variant" :loading="props.pending" @click="confirm">
        {{ props.confirmLabel }}
      </ItButton>
    </div>
  </ItDialog>
</template>
