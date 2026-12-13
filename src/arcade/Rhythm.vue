<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const emit = defineEmits(['score'])
const keys = ['D','F','J','K']
const colors = ['#ff96bc','#93eaff','#ffdd84','#bba4ff']
const melody = [0,1,2,1,3,2,1,0,2,1,2,3,2,0,1,0]
const notes = Array.from({length:48}, (_,i)=>({ lane:melody[i%16], time:1.6+i*.5, done:false }))
const phase=ref('ready')
const visible=ref([])
const score=ref(0)
const combo=ref(0)
const feedback=ref('准备好了吗？')
let ctx, frame, origin, player
function tone(freq,time,duration,volume,type) {
  const oscillator=ctx.createOscillator()
  const gain=ctx.createGain()
  oscillator.type=type
  oscillator.frequency.value=freq
  gain.gain.setValueAtTime(0,time)
  gain.gain.linearRampToValueAtTime(volume,time+.012)
  gain.gain.exponentialRampToValueAtTime(.0001,time+duration)
  oscillator.connect(gain).connect(ctx.destination)
  oscillator.start(time)
  oscillator.stop(time+duration)
}
function silence() {
  cancelAnimationFrame(frame)
  ctx?.close()
  ctx=null
  player?.play().catch(()=>{})
  player=null
}
async function start() {
  if (phase.value!=='ready') return
  phase.value='starting'
  try {
    ctx=new AudioContext()
    await ctx.resume()
    if (!ctx) return
    const audio=document.querySelector('.mini-player audio')
    if (audio && !audio.paused) { player=audio; audio.pause() }
    origin=ctx.currentTime+.1
    notes.forEach(({lane,time},i)=>{
      const t=origin+time
      const bass=[130.81,110,87.31,98][Math.floor(i/4)%4]
      tone([329.63,392,440,523.25][lane],t,.45,.14,'triangle')
      tone(bass,t,.42,.1,'sine')
      tone(bass*2,t+.25,.18,.045,'triangle')
      tone(i%2 ? 880 : 65,t,.1,.06,'sine')
    })
    phase.value='play'
    feedback.value='跟上节拍！'
    draw()
  } catch {
    silence()
    phase.value='ready'
    feedback.value='无法播放，请检查浏览器音频设置。'
  }
}
function draw() {
  const now=ctx.currentTime-origin
  for (const note of notes) {
    if (!note.done && now-note.time>.18) {
      note.done=true
      combo.value=0
      feedback.value='MISS'
    }
  }
  visible.value=notes.filter(n=>!n.done && n.time-now<1.45).map(n=>({...n,y:83+(now-n.time)*58}))
  if (now>notes.at(-1).time+.55) {
    phase.value='done'
    feedback.value=`演奏结束 · ${score.value} 分`
    emit('score',score.value)
    silence()
  } else frame=requestAnimationFrame(draw)
}
function hit(lane) {
  if (phase.value!=='play') return
  const now=ctx.currentTime-origin
  const note=notes.find(n=>!n.done && n.lane===lane && Math.abs(n.time-now)<=.18)
  if (!note) { combo.value=0; feedback.value='MISS'; return }
  note.done=true
  const perfect=Math.abs(note.time-now)<.085
  feedback.value=perfect?'PERFECT':'GOOD'
  score.value+=perfect?100:60
  combo.value++
}
function keydown(event) {
  const lane=keys.indexOf(event.key.toUpperCase())
  if (lane>=0 && !event.repeat && !event.ctrlKey && !event.metaKey) hit(lane)
}
onMounted(()=>window.addEventListener('keydown',keydown))
onUnmounted(()=>{ window.removeEventListener('keydown',keydown); silence() })
</script>
<template>
  <p class="rules">音符到达白线时，按 D F J K 或点击对应轨道。</p>
  <p class="status">{{ score }} 分 · {{ combo }} 连击</p>
  <div class="stage">
    <button v-for="(key,i) in keys" :key="key" :style="{'--ink':colors[i]}" @pointerdown.prevent="hit(i)">{{ key }}</button>
    <i v-for="n in visible" :key="n.time" :style="{left:`${n.lane*25+2}%`,top:n.y+'%',background:colors[n.lane]}"></i>
    <div class="message">{{ feedback }}<button v-if="phase==='ready'" class="btn btn-primary" @click="start">开始演奏</button></div>
  </div>
</template>
<style scoped>
.stage { position:relative; height:min(54dvh,430px); display:flex; border-radius:16px; background:#201c42; overflow:hidden; touch-action:none; user-select:none; }
.stage>button { width:25%; padding:0 0 4%; display:flex; align-items:flex-end; justify-content:center; color:var(--ink); font:bold 1.3rem var(--font-mono); border:1px solid #ffffff20; background:linear-gradient(transparent 50%,color-mix(in srgb,var(--ink) 22%,transparent)); }
.stage>button:active { background:#ffffff44; }
.stage::after { content:''; position:absolute; top:83%; width:100%; height:2px; background:white; pointer-events:none; }
i { width:21%; height:13px; border-radius:6px; position:absolute; transform:translateY(-50%); pointer-events:none; }
.message { position:absolute; top:32%; width:100%; display:grid; gap:18px; justify-items:center; pointer-events:none; color:white; text-shadow:0 2px 6px #201c42; font-weight:800; }
.message button { pointer-events:auto; }
</style>
