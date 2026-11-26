<script setup lang="ts">
/*
  Inline SVG icons for arrows and button glyphs. Text glyphs like ← ▶ ↻ sit off-center in
  Yazio Sans/Noto, so buttons and diagrams use these instead. Size follows font-size (1em).
*/
defineProps<{ name: 'left' | 'right' | 'down' | 'play' | 'again' | 'stop' }>()
</script>

<template>
  <svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <template v-if="name === 'left'"><path d="M19 12H5" /><path d="M11 6l-6 6 6 6" /></template>
    <template v-else-if="name === 'right'"><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></template>
    <template v-else-if="name === 'down'"><path d="M12 5v14" /><path d="M6 13l6 6 6-6" /></template>
    <path v-else-if="name === 'play'" d="M7 4.5v15l12-7.5z" fill="currentColor" stroke-width="1.5" />
    <template v-else-if="name === 'again'"><path d="M20 11a8 8 0 1 0-2.3 6.3" /><path d="M20 4v7h-7" /></template>
    <rect v-else-if="name === 'stop'" x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" stroke="none" />
  </svg>
</template>

<style scoped>
.ic {
  display: inline-block;
  width: 1em;
  height: 1em;
  vertical-align: -0.14em;
  flex: none;
}
</style>
