<!--
  Video that plays from the start whenever its slide becomes the current one, and pauses when you leave.
  A plain `autoplay` doesn't work in Slidev: slides next to the current one are mounted in advance,
  so the video would start (or already be over) before you get there.
  Muted, so the browser allows playback without a click.
-->
<script setup lang="ts">
import { ref } from 'vue'
import { onSlideEnter, onSlideLeave } from '@slidev/client'

defineProps<{ src: string }>()
const video = ref<HTMLVideoElement>()

onSlideEnter(() => {
  const v = video.value
  if (!v) return
  v.currentTime = 0
  v.play().catch(() => {})
})
onSlideLeave(() => video.value?.pause())
</script>

<template>
  <video ref="video" class="slide-video" :src="src" controls muted playsinline preload="auto" />
</template>

<style scoped>
.slide-video { display: block; width: 100%; max-height: 24rem; border-radius: 14px; background: #000; }
</style>
