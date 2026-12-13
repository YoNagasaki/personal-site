<script setup>
import { computed, ref } from 'vue'
import { counters } from '../composables/counters'
import { tools } from '../tools/registry'
const range = ref(1)
const period = computed(() => counters.value?.[range.value])
const names = { planet:'合成星球', mine:'扫雷', tower:'天空之塔', reaction:'反应挑战', five:'五子棋', memory:'记忆翻牌', rhythm:'节奏舞台' }
for (const tool of tools) names[tool.id] = tool.name
</script>
<template>
  <aside class="visits" aria-label="访问统计">
    <div class="line"><strong>✦ 访问统计</strong><div>
      <button v-for="[days,label] in [[1,'今日'],[7,'近7天'],[30,'近30天'],[0,'全部']]" :key="days" :aria-pressed="range===days" @click="range=days">{{ label }}</button>
    </div></div>
    <div class="metrics">
      <span>访问量<b>{{ period?.pv ?? '—' }}</b></span><span>访客数<b>{{ period?.uv ?? '—' }}</b></span>
      <span title="近 5 分钟有活动的浏览器数"><i></i> 当前在线<b>{{ counters?.online ?? '—' }}</b></span>
    </div>
    <details><summary>工具使用排行 · 游戏游玩排行</summary>
      <div class="ranks"><div v-for="kind in ['tool','game']" :key="kind">
        <strong>{{ kind==='tool'?'工具使用':'游戏游玩' }}</strong>
        <p v-for="[id,n] in period?.[kind]" :key="id" class="line"><span>{{ names[id] }}</span>{{ n }} 次</p>
        <p v-if="!period?.[kind]?.length">{{ period?'暂无记录':'统计暂不可用' }}</p>
      </div></div>
      <p>访客按浏览器估算，在线指近 5 分钟活跃。统计不含文件和输入内容。</p>
    </details>
  </aside>
</template>
<style scoped>
.visits { margin-top:22px; max-width:425px; background:var(--surface); border:1px solid var(--border); border-radius:18px; padding:14px 16px; font-size:.79rem; color:var(--text-soft); text-align:left; }
.line,.metrics,.ranks { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; }
strong { color:var(--text); }
button { background:none; padding:5px 7px; border:0; border-radius:8px; font-size:.75rem; }
[aria-pressed=true] { background:var(--accent-soft); color:var(--accent); font-weight:700; }
.metrics { margin:12px 0; text-align:center; }
.metrics span { flex:1; }
.metrics span+span { border-left:1px solid var(--border); }
b { display:block; font:750 1.2rem var(--font-mono); color:var(--text); }
i { display:inline-block; width:7px; height:7px; border-radius:50%; background:var(--ok); }
summary { cursor:pointer; color:var(--accent); border-top:1px solid var(--border); padding-top:8px; }
.ranks { align-items:start; margin:10px 0; gap:16px; }
.ranks div { flex:1; }
.ranks span { max-width:68%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
@media(max-width:900px){.visits{margin-inline:auto}}
</style>
