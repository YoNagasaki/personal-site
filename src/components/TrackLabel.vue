<script setup>
import { computed } from 'vue'
import BandDecor from './BandDecor.vue'

const props = defineProps({ label: { type: String, required: true } })
const tracks = {
  'ABOUT ME': ['01', '私について', 'bass'],
  ANIME: ['02', 'アニメ記録', 'pick'],
  GAMES: ['03', 'ゲーム記録', 'drum'],
  TOOLKIT: ['04', 'ツールボックス', 'keys'],
  STACK: ['05', '技術スタック', 'bass'],
  'BEHIND THE SITE': ['06', 'このサイトについて', 'pick']
}
const track = computed(() => tracks[props.label])
</script>

<template>
  <p v-if="track" class="track-label">
    <BandDecor :kind="track[2]" class="instrument" />
    <span>TR. {{ track[0] }} &nbsp; {{ label }}</span>
    <span lang="ja">{{ track[1] }}</span>
  </p>
  <p v-else class="eyebrow">{{ label }}</p>
</template>

<style scoped>
.track-label {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 9px;
  width: fit-content;
  padding: 4px 13px 4px 7px;
  border-radius: 8px 16px 16px 8px;
  background: var(--surface);
  color: var(--accent);
  font: 750 0.72rem/1.4 var(--font-mono);
  letter-spacing: 0.08em;
}
.instrument { width: 25px; height: 25px; color: var(--rose); }
[lang='ja'] { font: 600 0.72rem var(--font-jp); color: var(--text-soft); }
@media (max-width: 480px) {
  .track-label { font-size: 0.65rem; letter-spacing: 0.02em; gap: 5px; }
}
</style>
