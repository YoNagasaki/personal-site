<script setup>
import { ref } from 'vue'
const emit = defineEmits(['score'])
const colors = ['#b6eaff','#99e7c8','#ffcf7d','#fc9bb7','#baa3fc','#84a8ff']
const random = () => 1 + Math.floor(Math.random()*3)
const cells = ref(Array.from({ length:25 },random))
const moves = ref(25)
const score = ref(0)
const hint = ref('')
function neighbors(i) {
  return [i-5,i+5,i-1,i+1].filter(n=>n>=0 && n<25 && Math.abs(n%5-i%5)<=1)
}
function merge(i) {
  if (!moves.value) return
  const board = cells.value
  const group = new Set([i])
  for (const j of group) {
    for (const n of neighbors(j)) if (board[n]===board[i]) group.add(n)
  }
  if (group.size<2) { hint.value = '请选择有相同邻居的星球'; return }
  const points = 2 ** board[i] * group.size
  score.value += points
  hint.value = `${group.size} 颗合成 · +${points}`
  for (const j of group) board[j] = j===i ? board[j]+1 : random()
  moves.value--
  if (!board.some((v,j)=>neighbors(j).some(n=>board[n]===v))) moves.value=0
  if (!moves.value) emit('score',score.value)
}
</script>
<template>
  <p class="rules">点击相邻同级星球，将上下左右连成一片的星球合成高一级。共 25 步。</p>
  <div class="status">{{ moves ? `剩余 ${moves} 步` : '本局结束' }} · {{ score }} 分</div>
  <div class="board">
    <button v-for="(level,i) in cells" :key="i" :style="{backgroundColor:colors[(level-1)%colors.length]}" @click="merge(i)">{{ level }}</button>
  </div>
  <p class="hint" role="status">{{ hint }}</p>
</template>
<style scoped>
.board { grid-template:repeat(5,1fr)/repeat(5,1fr); gap:5px; padding:10px; border-radius:20px; background:#242048; }
button { position:relative; border-radius:50%; border:0; font:bold clamp(16px,4vmin,28px) var(--font-mono); color:#241e4a; background-image:radial-gradient(circle at 30% 22%,#fffc 0 4%,transparent 8%),linear-gradient(155deg,transparent 68%,#33247733 69%); }
button:hover { transform:scale(1.07); }
</style>
