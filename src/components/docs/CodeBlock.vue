<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import { highlightCode } from '@/lib/highlight'

const props = withDefaults(defineProps<{ code: string; lang?: string }>(), { lang: 'vue' })

const highlighted = ref<string | null>(null)
let request = 0

async function highlight() {
  const current = ++request
  const result = await highlightCode(props.code, props.lang)
  if (current !== request) return
  highlighted.value = result
}

watch(() => [props.code, props.lang], highlight, { immediate: true })

onBeforeUnmount(() => {
  request += 1
})
</script>

<template>
  <pre class="code-block" :data-lang="props.lang"><code v-if="highlighted" v-html="highlighted" /><code v-else>{{ props.code }}</code></pre>
</template>
