<script setup>
import { ref } from 'vue'
const emit = defineEmits(['score'])
const cells = ref(Array.from({ length:81 }, () => ({ mine:false, open:false, flag:false, count:0 })))
const mode = ref(false)
const end = ref('')
const flags = ref(0)
let start
function near(i) {
  return [-10,-9,-8,-1,1,8,9,10].map(n => n+i).filter(j => j>=0 && j<81 && Math.abs(i%9-j%9)<=1)
}
function place(first) {
  const safe = [first,...near(first)]
  const pool = cells.value.map((_,i)=>i).filter(i=>!safe.includes(i))
  for (let n=0;n<10;n++) {
    const [index] = pool.splice(Math.floor(Math.random()*pool.length),1)
    cells.value[index].mine = true
    for (const i of near(index)) cells.value[i].count++
  }
  start = performance.now()
}
function reveal(i) {
  const cell = cells.value[i]
  if (cell.open || cell.flag) return
  cell.open = true
  if (cell.count === 0) near(i).forEach(reveal)
}
function play(i, flag) {
  const cell = cells.value[i]
  if (end.value || cell.open) return
  if (flag) {
    if (!cell.flag && flags.value === 10) return
    cell.flag = !cell.flag
    flags.value += cell.flag ? 1 : -1
    return
  }
  if (cell.flag) return
  if (!start) place(i)
  if (cell.mine) {
    end.value = '踩到雷了！'
    cells.value.forEach(c=>{ if(c.mine) c.open = true })
    return
  }
  reveal(i)
  if (cells.value.every(c=>c.mine || c.open)) {
    const time = Math.ceil((performance.now()-start)/100)/10
    end.value = `排雷成功！用时 ${time} 秒`
    emit('score',time)
  }
}
</script>
<template>
  <p class="rules">翻开所有安全格。右键标记，手机可切换插旗模式。</p>
  <div class="status">{{ end || `🚩 ${flags} / 10` }} <button class="btn btn-ghost btn-sm" :aria-pressed="mode" @click="mode=!mode">{{ mode ? '正在插旗 · 切换翻开' : '切换插旗' }}</button></div>
  <div class="board">
    <button v-for="(c,i) in cells" :key="i" :class="{ open:c.open }" :aria-label="`第 ${i+1} 格`" @click="play(i,mode)" @contextmenu.prevent="play(i,true)">
      {{ c.open ? (c.mine ? '💣' : c.count || '') : (c.flag ? '🚩' : '') }}
    </button>
  </div>
</template>
<style scoped>
.status { display:flex; align-items:center; justify-content:space-between; }
.board { grid-template:repeat(9,1fr)/repeat(9,1fr); gap:3px; }
.board button { border:none; padding:0; min-width:0; font-size:clamp(11px,3vmin,18px); border-radius:5px; background:#998ee1; color:var(--accent); font-weight:800; }
.board .open { background:var(--accent-soft); }
</style>
