<script setup>
import { ref } from 'vue'
const emit = defineEmits(['score'])
const size = 13
const board = ref(Array(size*size).fill(0))
const last = ref(-1)
const end = ref('')
const directions = [[1,0],[0,1],[1,1],[1,-1]]
// 计算假设落子后四个方向的连续棋子数和开放端数。
function lines(i, side) {
  return directions.map(([dx,dy])=>{
    let count=1, open=0
    for (const sign of [-1,1]) {
      let x=i%size, y=Math.floor(i/size)
      while (true) {
        x+=dx*sign
        y+=dy*sign
        if (x<0 || y<0 || x>=size || y>=size) break
        const stone=board.value[y*size+x]
        if (stone!==side) {
          if (!stone) open++
          break
        }
        count++
      }
    }
    return {count,open}
  })
}
function rank(i, side) {
  return lines(i,side).reduce((sum,{count,open})=>sum+(count>=5 ? 1e7 : open*10**count),0)
}
function place(i,side) {
  board.value[i]=side
  last.value=i
  const won=lines(i,side).some(line=>line.count>=5)
  if (won || !board.value.includes(0)) {
    end.value = !won ? '平局' : side===1 ? '黑棋连五，你赢了！' : '白棋连五，电脑获胜'
    emit('score',won && side===1)
  }
}
function play(i) {
  if (end.value || board.value[i]) return
  place(i,1)
  if (end.value) return
  let best=-1, choice
  board.value.forEach((stone,n)=>{
    if (stone) return
    const weight=rank(n,2)*1.1+rank(n,1)
    if (weight>best) { best=weight; choice=n }
  })
  place(choice,2)
}
</script>
<template>
  <p class="rules">你执黑先行，电脑执白。横、竖或斜向连成五子即获胜。</p>
  <p class="status">{{ end || '轮到你了 · 黑棋' }}</p>
  <div class="board">
    <button v-for="(stone,i) in board" :key="i" :aria-label="`${i%size+1}列${Math.floor(i/size)+1}行`" @click="play(i)">
      <span v-if="stone" :class="{ white:stone===2, last:last===i }"></span>
    </button>
  </div>
</template>
<style scoped>
.board { grid-template:repeat(13,1fr)/repeat(13,1fr); background:#e6b77c; border-radius:12px; padding:5px; }
button { padding:0; border:none; display:grid; place-items:center; background:linear-gradient(#906636,#906636) center/100% 1px no-repeat,linear-gradient(#906636,#906636) center/1px 100% no-repeat; }
span { width:88%; aspect-ratio:1; border-radius:50%; background:radial-gradient(circle at 35% 25%,#535360,#10101a 65%); box-shadow:0 2px 3px #0004; display:grid; place-items:center; }
.white { background:radial-gradient(circle at 35% 25%,white,#edeaf0 70%,#aaa); }
.last::after { content:''; width:25%; aspect-ratio:1; border-radius:50%; background:#f64760; }
</style>
