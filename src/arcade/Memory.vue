<script setup>
import { onUnmounted, ref } from 'vue'
const emit = defineEmits(['score'])
const symbols = ['🎸','🎧','🎺','🎹','🥁','🎤','🎷','🎻']
const cards = [...symbols, ...symbols]
for (let i = cards.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1))
  ;[cards[i], cards[j]] = [cards[j], cards[i]]
}
const shown = ref([])
const matched = ref([])
const seconds = ref(0)
const turns = ref(0)
let start, timer
function flip(index) {
  if (shown.value.length === 2 || shown.value.includes(index) || matched.value.includes(index)) return
  if (!start) start = performance.now()
  shown.value.push(index)
  if (shown.value.length !== 2) return
  turns.value++
  if (cards[shown.value[0]] !== cards[index]) {
    timer = setTimeout(() => { shown.value = [] }, 750)
    return
  }
  matched.value.push(...shown.value)
  shown.value = []
  if (matched.value.length === cards.length) {
    seconds.value = Math.ceil((performance.now() - start) / 100) / 10
    emit('score', seconds.value)
  }
}
onUnmounted(() => clearTimeout(timer))
</script>
<template>
  <p class="rules">每次翻两张，找出全部 8 对乐器。翻开第一张开始计时。</p>
  <p class="status">{{ seconds ? `全部配对！用时 ${seconds} 秒` : `已配对 ${matched.length / 2} / 8 · ${turns} 次尝试` }}</p>
  <div class="board">
    <button v-for="(card,i) in cards" :key="i" :class="{ paired: matched.includes(i), open: shown.includes(i) }" @click="flip(i)">
      {{ matched.includes(i) || shown.includes(i) ? card : '✦' }}
    </button>
  </div>
</template>
<style scoped>
.board { grid-template-columns:repeat(4,1fr); gap:7px; }
button { border:0; border-radius:14px; font-size:clamp(20px,6vmin,36px); color:white; background:linear-gradient(140deg,#867ada,#5945bd); }
.open { background:#ffdbac; }
.paired { background:#bbecde; }
</style>
