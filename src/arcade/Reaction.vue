<script setup>
import { onUnmounted, ref } from 'vue'
const emit = defineEmits(['score'])
const phase = ref('ready')
const result = ref(0)
let timer, start
function tap() {
  if (phase.value === 'wait') {
    clearTimeout(timer)
    phase.value = 'early'
  } else if (phase.value === 'go') {
    result.value = Math.round(performance.now() - start)
    phase.value = 'done'
    emit('score', result.value)
  } else if (phase.value !== 'done') {
    phase.value = 'wait'
    timer = setTimeout(() => {
      start = performance.now()
      phase.value = 'go'
    }, 1400 + Math.random() * 3000)
  }
}
onUnmounted(() => clearTimeout(timer))
</script>
<template>
  <p class="rules">点击开始，等色块变绿后立即按下。也可以使用空格键。</p>
  <button class="pad" :class="phase" @pointerdown.prevent="tap" @keydown.space.prevent="!$event.repeat && tap()" @click="!$event.detail && tap()">
    {{ { ready:'点击开始', wait:'等待变绿…', early:'太早了！点击重试', go:'现在点！', done:`${result} ms` }[phase] }}
  </button>
</template>
<style scoped>
.pad { width:100%; height:36dvh; border:none; border-radius:20px; background:#594dc3; font-size:1.6rem; font-weight:800; color:white; touch-action:manipulation; }
.wait,.early { background:#ba355c; }
.go { background:#078556; }
</style>
