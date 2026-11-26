<!--
  Arrow for .flow charts: <FlowArrow label="yes" /> points right, <FlowArrow down label="no" /> points down.
  Put it in its own grid cell between two .flow-node / .flow-end / .flow-out boxes.
-->
<script setup lang="ts">
defineProps<{ label?: string; down?: boolean }>()
</script>

<template>
  <div :class="down ? 'flow-down' : 'flow-arrow'">
    <span v-if="label">{{ label }}</span>
    <i />
    <svg v-if="down" viewBox="0 0 12 10"><path d="M0 0L12 0L6 10z" /></svg>
    <svg v-else viewBox="0 0 10 12"><path d="M0 0L10 6L0 12z" /></svg>
  </div>
</template>

<style scoped>
.flow-arrow { position: relative; display: flex; align-items: center; padding: 0 0.2rem 0 0.3rem; }
.flow-arrow i { flex: 1; height: 3px; background: var(--yz-ink); margin-right: -1px; }
.flow-arrow svg { flex: none; width: 0.6rem; height: 0.8rem; fill: var(--yz-ink); }
.flow-arrow span { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -1.6rem); }
.flow-down { position: relative; display: flex; flex-direction: column; align-items: center; padding: 0.5rem 0 0.1rem; }
.flow-down i { flex: 1; width: 3px; background: var(--yz-ink); margin-bottom: -1px; }
.flow-down svg { flex: none; width: 0.8rem; height: 0.6rem; fill: var(--yz-ink); }
.flow-down span { position: absolute; left: calc(50% + 0.6rem); top: 50%; transform: translateY(-50%); }
span { background: var(--yz-cream); font-size: 0.7rem; font-weight: 800; text-transform: uppercase; padding: 0 0.2rem; white-space: nowrap; }
</style>
