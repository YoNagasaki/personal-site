<script setup>
import { computed, onUnmounted, ref } from 'vue'
const emit = defineEmits(['score'])
const levels=ref([{x:25,width:50}])
const height=computed(()=>levels.value.length-1)
const top=computed(()=>levels.value.at(-1))
const phase=ref('ready')
const x=ref(0)
let frame, start
function move(now) {
  const range=100-top.value.width
  const distance=(now-start)*Math.min(.12,.047+height.value*.003)
  x.value=range-Math.abs(distance%(range*2)-range)
  frame=requestAnimationFrame(move)
}
function drop() {
  if (phase.value==='done') return
  if (phase.value==='ready') {
    start=performance.now()
    phase.value='play'
    move(start)
    return
  }
  const width=top.value.width-Math.abs(x.value-top.value.x)
  if (width<0.5) {
    phase.value='done'
    cancelAnimationFrame(frame)
    emit('score',height.value)
    return
  }
  levels.value.push(width>top.value.width-2 ? {...top.value} : {x:Math.max(x.value,top.value.x),width})
  x.value=0
  start=performance.now()
}
onUnmounted(()=>cancelAnimationFrame(frame))
</script>
<template>
  <p class="rules">点击或按空格堆叠楼层。只有重合的部分会留下，错过即结束。</p>
  <p class="status">{{ phase==='done' ? '本局结束' : '天空之塔' }} · {{ height }} 层</p>
  <button class="sky" @click="drop">
    <strong v-if="phase==='ready'">点击开始</strong>
    <span v-for="(level,i) in levels.slice(-9)" :key="i" :style="{left:level.x+'%',width:level.width+'%',bottom:i*8+'%',backgroundColor:`hsl(${(height+i)*22+215} 70% 68%)`}"></span>
    <span v-if="phase==='play'" :style="{left:x+'%',width:top.width+'%',bottom:Math.min(9,levels.length)*8+'%'}"></span>
  </button>
</template>
<style scoped>
.sky { display:block; width:100%; height:min(48dvh,390px); border:none; border-radius:18px; position:relative; color:#39316e; background:radial-gradient(circle at 76% 18%,#fff2ac 0 7%,transparent 7.5%),linear-gradient(#8cc7fa,#e6dafa 70%,#ffdcba); overflow:hidden; touch-action:manipulation; }
span { position:absolute; height:8%; border:2px solid #392966; border-radius:4px; background:repeating-linear-gradient(90deg,transparent 0 6px,#fff9 6px 13px,transparent 13px 18px) center/100% 45% no-repeat #fb728c; }
</style>
