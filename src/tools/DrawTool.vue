<script setup>
import { computed, ref, onUnmounted } from 'vue'
const raw=ref('米饭\n面条\n饺子\n汉堡\n火锅\n烧烤')
const list=computed(()=>raw.value.split('\n').map(x=>x.trim()).filter(Boolean))
const valid=computed(()=>list.value.length>=2 && list.value.length<=16)
const step=computed(()=>360/list.value.length)
const fill=computed(()=>list.value.map((_,i)=>`hsl(${245+i*360/list.value.length} 80% 83%) ${i*step.value}deg ${(i+1)*step.value}deg`).join(','))
const result=ref(''), busy=ref(false), degrees=ref(0), animated=ref(false)
let timer
function draw(spin) {
  if (!valid.value || busy.value) return
  const i=Math.floor(Math.random()*list.value.length)
  animated.value=spin && !matchMedia('(prefers-reduced-motion: reduce)').matches
  const target=360-(i+.5)*step.value
  degrees.value+=1440+(target-degrees.value%360+360)%360
  busy.value=true; result.value=''
  timer=setTimeout(()=>{ busy.value=false;result.value=list.value[i] },animated.value?2600:0)
}
onUnmounted(()=>clearTimeout(timer))
</script>
<template>
  <section class="tool-panel draw">
    <div>
      <label class="field">每行一个选项（2–16 项）<textarea v-model="raw" rows="9" class="textarea" :disabled="busy" @input="result=''" /></label>
      <div class="tool-actions"><button class="btn btn-primary" :disabled="busy||!valid" @click="draw(true)">转动转盘</button><button class="btn btn-ghost" :disabled="busy||!valid" @click="draw(false)">直接抽签</button></div>
      <p role="status">{{ busy?'转动中…':result?'抽中：'+result:valid?'':'请输入 2–16 个选项' }}</p>
    </div>
    <div v-if="valid" class="wheel" aria-hidden="true">
      <div :class="{animated}" :style="{background:`conic-gradient(${fill})`,transform:`rotate(${degrees}deg)`}">
        <span v-for="(name,i) in list" :key="i" :style="{transform:`rotate(${(i+.5)*step-90}deg)`}">{{ name }}</span>
      </div>
    </div>
  </section>
</template>
<style scoped>
.draw { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr)); align-items:center; gap:30px; }
.wheel { width:min(100%,330px); margin:auto; position:relative; }
.wheel::before { content:'▼'; position:absolute; z-index:1; top:-24px; left:50%; transform:translateX(-50%); font-size:32px; color:var(--accent); }
.wheel>div { aspect-ratio:1; border-radius:50%; color:#211b45; border:6px solid var(--surface); box-shadow:var(--shadow); }
.animated { transition:transform 2.6s cubic-bezier(.16,.58,.12,1); }
span { position:absolute; top:calc(50% - 10px); left:50%; line-height:20px; width:47%; padding-left:15%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; transform-origin:left center; font-size:.82rem; font-weight:700; }
p { overflow-wrap:anywhere; margin-top:12px; color:var(--accent); font-weight:bold; }
</style>
