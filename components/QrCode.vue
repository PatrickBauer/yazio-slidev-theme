<!--
  QR code with a caption, e.g. for a survey, a repo or a "join here" link.
  <QrCode url="https://example.com" title="Scan me" sub="or open example.com" />
  sub="url" shows the URL without https://. Add :bare="true" for just the code, no card.
-->
<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import QRCode from 'qrcode'

const props = withDefaults(defineProps<{ url: string; title?: string; sub?: string; bare?: boolean }>(), { title: '', sub: 'url', bare: false })
const svg = ref('')
async function render() {
  svg.value = await QRCode.toString(props.url, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#141414', light: '#00000000' } })
}
onMounted(render)
watch(() => props.url, render)
const short = () => props.url.replace(/^https?:\/\//, '').replace(/\/$/, '')
</script>

<template>
  <div class="qr-card" :class="{ bare }">
    <div class="qr" v-html="svg" />
    <div v-if="!bare && (title || sub)" class="tx">
      <b v-if="title">{{ title }}</b>
      <span v-if="sub">{{ sub === 'url' ? short() : sub }}</span>
    </div>
  </div>
</template>

<style scoped>
.qr-card { display: inline-flex; align-items: center; gap: 0.9rem; background: #fff; border: 2px solid var(--yz-ink); border-radius: 14px; padding: 0.6rem 1rem 0.6rem 0.6rem; box-shadow: 0 4px 0 var(--yz-ink); }
.qr-card.bare { background: none; border: 0; box-shadow: none; padding: 0; }
.qr { width: var(--qr-size, 5.5rem); height: var(--qr-size, 5.5rem); }
.qr :deep(svg) { width: 100%; height: 100%; display: block; }
.tx { display: flex; flex-direction: column; line-height: 1.3; }
.tx b { font-size: 1.05rem; font-weight: 800; }
.tx span { font-size: 0.8rem; color: var(--yz-muted); font-weight: 600; }
</style>
