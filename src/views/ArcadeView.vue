<script setup>
import { computed, nextTick, ref } from 'vue'
import { track } from '../composables/counters'
import GameIcon from '../arcade/GameIcon.vue'
import Rhythm from '../arcade/Rhythm.vue'
import Planet from '../arcade/Planet.vue'
import Mine from '../arcade/Mine.vue'
import Tower from '../arcade/Tower.vue'
import Reaction from '../arcade/Reaction.vue'
import Five from '../arcade/Five.vue'
import Memory from '../arcade/Memory.vue'
import stage from '../arcade/stage.svg'

const games = [
  { id: 'planet', title: '合成星球', category: '休闲', color: '#a8e7fb', unit: '分', component: Planet },
  { id: 'mine', title: '扫雷', category: '益智', color: '#cec2ff', unit: '秒', timed: true, component: Mine },
  { id: 'tower', title: '天空之塔', category: '挑战', color: '#ffccc8', unit: '层', component: Tower },
  { id: 'reaction', title: '反应挑战', category: '挑战', color: '#ffe39d', unit: 'ms', timed: true, component: Reaction },
  { id: 'five', title: '五子棋', category: '益智', color: '#b8e9db', component: Five },
  { id: 'memory', title: '记忆翻牌', category: '休闲', color: '#ffc5df', unit: '秒', timed: true, component: Memory },
  { id: 'rhythm', title: '节奏舞台', category: '音乐', color: '#c6baff', unit: '分', component: Rhythm }
]
const categories = ['全部游戏', '休闲', '益智', '音乐', '挑战']
const selected = ref(categories[0])
const visible = computed(() => games.filter(game => selected.value === categories[0] ? game.id !== 'rhythm' : game.category === selected.value))
const dialog = ref(null)
const current = ref(null)
const active = computed(() => games.find(game => game.id === current.value))
const round = ref(0)
const finished = ref(false)
const key = 'arcade:records:v1'
const records = ref({})
const temporary = ref(false)
try { records.value = JSON.parse(localStorage.getItem(key)) || {} } catch { temporary.value = true }

function score(game) {
  const entry = records.value[game.id]
  if (game.id === 'five') return entry ? `胜率 ${Math.round(entry.wins / entry.total * 100)}% · ${entry.total} 局` : '胜率 —'
  return `${game.timed ? '最快' : '最高'} ${entry == null ? '—' : entry + ' ' + game.unit}`
}

function save(value) {
  if (finished.value || !active.value) return
  finished.value = true
  const { id, timed } = active.value
  const old = records.value[id]
  if (id === 'five') {
    records.value[id] = { wins: (old?.wins || 0) + Number(value), total: (old?.total || 0) + 1 }
  } else if (old == null || (timed ? value < old : value > old)) {
    records.value[id] = value
  }
  try { localStorage.setItem(key, JSON.stringify(records.value)) } catch { temporary.value = true }
}

function restart() {
  if (active.value) track('game:' + active.value.id)
  round.value++
  finished.value = false
}
async function open(id) {
  current.value = id
  restart()
  await nextTick()
  if (!dialog.value.open) dialog.value.showModal()
}
</script>

<template>
  <section class="wrap arcade">
    <header><h1><span>✦ ARCADE</span> 游乐场</h1><p>偶尔也要停下来，玩点有意思的。</p></header>
    <div class="stage">
      <img :src="stage" alt="" />
      <div class="intro">
        <div class="kicker"><i></i> FEATURED GAME</div>
        <h2>RHYTHM <em>STAGE</em></h2>
        <p>跟随音乐，敲击属于你的节奏。</p>
        <div class="actions">
          <button @click="open('rhythm')">▶&ensp;开始游戏</button>
          <button @click="open('records')">查看纪录</button>
        </div>
      </div>
    </div>
    <nav class="tabs" aria-label="游戏分类">
      <button v-for="cat in categories" :key="cat" :aria-pressed="selected === cat" @click="selected = cat">{{ cat }}</button>
    </nav>
    <div class="games">
      <button v-for="game in visible" :key="game.id" class="card card-hover game" :style="{ '--tile': game.color }" @click="open(game.id)">
        <span class="art"><GameIcon :id="game.id" /></span>
        <span class="copy"><strong>{{ game.title }}</strong><small>{{ score(game) }}</small><b>开始游戏&ensp;→</b></span>
      </button>
    </div>
    <dialog ref="dialog" aria-labelledby="game-title" @close="current = null" @click.self="dialog.close()">
      <div class="window" v-if="current">
        <div class="bar">
          <h2 id="game-title">{{ active?.title || '游戏纪录' }}</h2>
          <button class="close" aria-label="关闭" @click="dialog.close()">×</button>
        </div>
        <template v-if="active">
          <component :is="active.component" :key="round" @score="save" />
          <div class="bar bottom"><small>{{ score(active) }}</small><button class="btn btn-ghost btn-sm" @click="restart">{{ finished ? '再玩一局' : '重新开始' }}</button></div>
        </template>
        <template v-else>
          <button v-for="game in [...games].reverse()" :key="game.id" class="row" @click="open(game.id)">
            <GameIcon :id="game.id" />{{ game.title }}<small>{{ score(game) }}</small> →
          </button>
          <p v-if="!temporary" class="hint">纪录保存在当前浏览器。点击游戏名称即可开始。</p>
        </template>
        <p v-if="temporary" class="hint">浏览器存储不可用，成绩仅在本页有效。</p>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.arcade { padding-block: 40px 64px; }
header { display:flex; align-items:baseline; gap:20px; margin-bottom:22px; text-shadow:0 1px 10px var(--bg); }
h1 { display:flex; gap:14px; align-items:center; font-size:2rem; }
h1 span,.tabs { background:var(--surface); backdrop-filter:blur(15px); border:1px solid var(--border); box-shadow:var(--shadow-sm); }
h1 span { font:800 .85rem var(--font-mono); letter-spacing:.08em; color:var(--accent); padding:7px 12px; border-radius:10px; }
header p { font-size:.94rem; font-weight:550; text-shadow:0 0 4px var(--bg),0 0 12px var(--bg); }
.stage { position:relative; isolation:isolate; overflow:hidden; border-radius:26px; color:white; background:radial-gradient(ellipse at 85% 130%,#fc89b9,transparent 50%),linear-gradient(115deg,#211d50,#5143a9 56%,#8b6ced); box-shadow:var(--shadow); }
.stage::before { content:''; position:absolute; inset:0; background:radial-gradient(#fff4 1px,transparent 1.5px) 0 0/13px 13px; mask-image:linear-gradient(100deg,transparent 30%,black); z-index:-2; }
.stage img { position:absolute; right:1%; top:50%; transform:translateY(-50%); width:51%; z-index:-1; }
.intro { padding:32px 4.5%; }
.kicker { display:flex; align-items:center; gap:9px; font:700 .75rem var(--font-mono); letter-spacing:.16em; color:#dedaff; }
.kicker i { width:8px; height:8px; background:#ff9bbe; border-radius:50%; box-shadow:0 0 12px #ff83b9; }
.stage h2 { font:italic 1000 clamp(30px,4.7vw,59px)/1.1 Arial,sans-serif; letter-spacing:-.055em; margin:10px 0 6px; }
em { color:#ffb2d4; }
.stage p { color:#f6f3ff; font-size:.97rem; }
.actions { display:flex; gap:12px; margin-top:22px; }
.actions button,.tabs button,.close,.game,.row { border:0; }
.actions button { border-radius:14px; padding:12px 23px; font-weight:750; font-size:.92rem; background:#fff; color:#332c70; }
.actions button+button { background:#ffffff15; color:white; border:1px solid #ffffff65; }
.actions button:hover { transform:translateY(-2px); background:#ffdbec; color:#332c70; }
.tabs { display:flex; width:fit-content; max-width:100%; padding:5px; border-radius:17px; margin:26px 0 18px; }
.tabs button { padding:9px 22px; border-radius:12px; font-size:.92rem; color:var(--text-soft); font-weight:650; background:none; }
.tabs button:hover { color:var(--accent); }
.tabs [aria-pressed=true] { color:white!important; background:#6155cc; }
.games { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:18px; }
.game { padding:22px; display:flex; gap:22px; text-align:left; align-items:center; border-radius:22px; background:color-mix(in srgb,var(--surface) 90%,var(--bg)); border:1px solid var(--border); }
.art { flex:none; width:35%; max-width:112px; aspect-ratio:1; display:grid; place-items:center; border-radius:22%; background:linear-gradient(145deg,color-mix(in srgb,var(--tile),white 48%),var(--tile)); }
.art svg { width:82%; transition:transform .25s; }
.game:hover svg { transform:rotate(-8deg) scale(1.08); }
.copy { display:grid; gap:4px; }
strong { font-size:1.22rem; }
small { color:var(--text-soft); font-size:.86rem; font-variant-numeric:tabular-nums; }
b { color:var(--accent); margin-top:9px; font-size:.9rem; }
dialog { margin:auto; width:min(480px,94vw); max-width:none; max-height:94dvh; background:var(--bg); color:var(--text); border:none; padding:0; border-radius:24px; overscroll-behavior:contain; }
dialog::backdrop { background:#100c2aba; backdrop-filter:blur(6px); }
:global(body:has(dialog[open])) { overflow:hidden; }
.window { padding:20px; text-align:center; }
.bar,.row { display:flex; align-items:center; gap:10px; justify-content:space-between; }
.bar h2 { font-size:1.24rem; }
.close { background:var(--surface-2); font-size:1.5rem; border-radius:50%; width:36px; height:36px; }
.bottom { margin-top:16px; }
.row { width:100%; background:none; border-bottom:1px solid var(--border); padding:9px 0; font-weight:650; }
.row:hover,.close:hover { color:var(--accent); }
.row svg { width:34px; }
.row small { margin-left:auto; }
.window :deep(.rules) { font-size:.88rem; margin:12px 0; color:var(--text-soft); }
.window :deep(.status) { color:var(--accent); font-weight:700; margin-block:12px; }
.window :deep(.board) { width:min(100%,52dvh); margin:auto; aspect-ratio:1; display:grid; touch-action:manipulation; user-select:none; }
@media(max-width:950px) {
  .game { gap:14px; padding:16px; }
  .games { gap:12px; }
  .stage img { width:54%; right:-4%; }
}
@media(max-width:760px) {
  .games { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .tabs button { padding:9px 14px; }
  header { flex-direction:column; gap:6px; }
  .arcade { padding-top:26px; }
  .stage img { width:58%; right:-8%; }
}
@media(max-width:560px) {
  h1 { font-size:1.7rem; }
  .stage img { width:228px; right:-45px; top:58px; }
  .stage h2 { max-width:50%; font-size:clamp(26px,7.6vw,40px); }
  .intro { padding:20px; }
  .stage p { font-size:.85rem; }
  .kicker { font-size:.6rem; }
  .actions { margin-top:14px; }
  .actions button { padding:10px 15px; }
  .tabs { width:100%; margin:18px 0 12px; }
  .tabs button { flex:auto; padding:9px 0; font-size:.83rem; }
  .game { flex-direction:column; text-align:center; gap:10px; padding:16px 4px; }
  .art { width:68px; }
  strong { font-size:1.07rem; }
  b { margin-top:4px; }
  .window { padding:14px; }
}
@media(max-width:355px) {
  h1 span { font-size:.65rem; padding:6px; }
  h1 { font-size:1.4rem; gap:6px; }
  .stage img { width:190px; top:60px; right:-38px; }
  .actions button { padding:10px 12px; }
}
</style>
