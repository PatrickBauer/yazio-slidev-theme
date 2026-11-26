<!--
  Live hand count: click an option for every raised hand, the bars grow. Synced between the
  presenter view and the main window, so you can count in either one.
  <HandCount id="q1" :options="['Yes', 'No', 'Not sure']" />
  Example of useSynced() (composables/useSynced.ts), copy it for your own interactive components.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { useSynced } from '../composables/useSynced'

const props = defineProps<{ id: string; options: string[] }>()
const counts = useSynced<number[]>(`hand-count:${props.id}`, props.options.map(() => 0))
const total = computed(() => counts.value.reduce((a, b) => a + b, 0))
const max = computed(() => Math.max(1, ...counts.value))
</script>

<template>
  <div class="hand-count">
    <div class="bars">
      <div v-for="(o, i) in options" :key="o" :class="{ win: total > 0 && counts[i] === max }" :style="{ '--p': counts[i] / max }">
        <button class="pill" @click="counts[i]++">{{ o }} <Ic name="right" /></button>
        <i />
        <b>{{ counts[i] }}</b>
      </div>
    </div>
    <div class="foot meta">
      {{ total }} hands
      <button class="pill" @click="counts = options.map(() => 0)"><Ic name="again" /> reset</button>
    </div>
  </div>
</template>

<style scoped>
.hand-count { --bars-label: 11rem; }
.hand-count button { cursor: pointer; justify-content: space-between; font-family: inherit; }
.hand-count button:active { transform: translateY(3px); box-shadow: 0 0 0 var(--yz-ink); }
.hand-count .bars i { transition: background 0.3s; }
.foot { display: flex; align-items: center; justify-content: space-between; margin-top: 1rem; }
.foot .pill { font-size: 0.75rem; padding: 0.15rem 0.6rem; }
</style>
