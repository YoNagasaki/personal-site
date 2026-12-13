<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({ portal: Boolean, arcade: Boolean })
const songs = [
  { id: 'natsugasumi', title: '夏霞', artist: 'あたらよ', cover: 'natsugasumi.jpg' },
  { id: 'enjoy-it', title: 'ENJOY IT！', artist: 'QU4RTZ', cover: 'enjoy-it.png' },
  { id: 'kazairo-letter', title: '風色Letter', artist: '水瀬いのり', cover: 'kazairo-letter.jpg' },
  { id: 'ishizue-no-hanakanmuri', title: '礎の花冠', artist: 'Roselia', cover: 'ishizue-no-hanakanmuri.jpg' }
]
const index = ref(0)
const song = computed(() => songs[index.value])
const audio = ref(null)
const playing = ref(false)
const loop = ref(false)
const elapsed = ref(0)
const duration = ref(0)
const failed = ref(false)
const listOpen = ref(false)
const listButton = ref(null)
const player = ref(null)
const compact = ref(null)
const smallScreen = window.matchMedia('(max-width: 600px), (max-height: 480px)')
const small = ref(smallScreen.matches)
const collapsed = computed(() => compact.value ?? (props.portal || props.arcade || small.value))
watch(() => props.arcade, () => { compact.value = null })
watch(collapsed, () => { listOpen.value = false })

function resize(event) {
  small.value = event.matches
  compact.value = null
}

function dismissList(event) {
  if (listOpen.value && !player.value.contains(event.target)) listOpen.value = false
}

function toggleSize() {
  compact.value = !collapsed.value
}

function closeList() {
  if (!listOpen.value) return
  listOpen.value = false
  listButton.value.focus()
}

function formatTime(seconds) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
}

async function play() {
  const track = audio.value
  failed.value = false
  if (track.error) track.load()
  try {
    await track.play()
  } catch (error) {
    if (error.name !== 'AbortError') failed.value = true
  }
}

async function selectSong(position) {
  closeList()
  const next = (position + songs.length) % songs.length
  if (next !== index.value) {
    index.value = next
    elapsed.value = duration.value = 0
    playing.value = false
    await nextTick() // 等待 audio 的 src 切换后再播放
  }
  play()
}

function seek(event) {
  elapsed.value = audio.value.currentTime = event.target.valueAsNumber
}

onMounted(() => {
  smallScreen.addEventListener('change', resize)
  document.addEventListener('pointerdown', dismissList)
})
onBeforeUnmount(() => {
  smallScreen.removeEventListener('change', resize)
  document.removeEventListener('pointerdown', dismissList)
  audio.value.pause()
})
</script>

<template>
  <section ref="player" class="mini-player" :class="{ playing, collapsed }" aria-label="音乐播放器"
    @keydown.esc="closeList">
    <audio
      ref="audio"
      :src="`/audio/${song.id}.mp3`"
      preload="metadata"
      :loop="loop"
      @durationchange="duration = Number.isFinite(audio.duration) ? audio.duration : 0"
      @timeupdate="elapsed = audio.currentTime"
      @playing="playing = true"
      @pause="playing = false"
      @ended="selectSong(index + 1)"
      @error="failed = true; playing = false"
    ></audio>

    <ol v-if="listOpen" id="music-list" aria-label="播放列表">
      <li v-for="(item, i) in songs" :key="item.id">
        <button type="button" :aria-current="index === i ? 'true' : undefined" @click="selectSong(i)">
          <img :src="`/images/${item.cover}`" alt="" width="30" height="30" />
          <strong lang="ja">{{ item.title }}</strong>
          <span lang="ja">{{ item.artist }}</span>
        </button>
      </li>
    </ol>
    <div class="now-playing">
      <button type="button" class="record" :aria-expanded="!collapsed" :aria-label="collapsed ? `展开播放器：${song.title}` : '收起播放器'"
        :title="collapsed ? `${song.title} · ${song.artist}（点击展开）` : '收起播放器'" @click="toggleSize">
        <img :src="`/images/${song.cover}`" alt="" />
      </button>
      <div v-show="!collapsed" class="track" aria-live="polite" lang="ja">
        <div class="title-row">
          <strong>{{ song.title }}</strong>
          <span class="equalizer" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
        <span>{{ song.artist }}</span>
      </div>
      <button v-show="!collapsed" type="button" aria-label="上一首" @click="selectSong(index - 1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h2.5v14H5zm14 0v14L8 12z" /></svg>
      </button>
      <button type="button" class="play" :aria-label="`${playing ? '暂停' : '播放'}${song.title}`" @click="audio.paused ? play() : audio.pause()">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path v-if="playing" d="M6 5h4v14H6zM14 5h4v14h-4z" />
          <path v-else d="M7 4.8a1 1 0 0 1 1.5-.86l12 7.2a1 1 0 0 1 0 1.72l-12 7.2A1 1 0 0 1 7 19.2Z" />
        </svg>
      </button>
      <button v-show="!collapsed" type="button" aria-label="下一首" @click="selectSong(index + 1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 5H19v14h-2.5zM5 5v14l11-7z" /></svg>
      </button>
    </div>
    <div v-show="!collapsed" class="tools">
      <span>{{ formatTime(elapsed) }}</span>
      <input
        type="range" min="0" :max="duration" step="any" :value="elapsed" :disabled="!duration"
        aria-label="播放进度" :aria-valuetext="`${formatTime(elapsed)} / ${formatTime(duration)}`"
        :style="{ '--progress': `${duration ? elapsed / duration * 100 : 0}%` }"
        @input="seek"
      />
      <span>{{ duration ? formatTime(duration) : '–:––' }}</span>
      <button type="button" class="loop" aria-label="单曲循环" :aria-pressed="loop"
        :title="loop ? '关闭单曲循环' : '开启单曲循环'" @click="loop = !loop">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11V9a4 4 0 0 1 4-4h13m-3-3 3 3-3 3M21 13v2a4 4 0 0 1-4 4H4m3-3-3 3 3 3" /></svg>
      </button>
      <button ref="listButton" type="button" aria-label="播放列表" title="播放列表" :aria-expanded="listOpen" aria-controls="music-list" @click="listOpen = !listOpen">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h9M4 18h9M17 11l5 4-5 4z" /></svg>
      </button>
      <button type="button" aria-label="最小化播放器" title="收起播放器" @click="toggleSize">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7" /></svg>
      </button>
    </div>
    <p v-if="failed" role="alert">播放失败，点击重试</p>
  </section>
</template>

<style scoped>
.mini-player {
  width: 100%;
  padding: 12px 12px 6px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 18%, var(--border));
  border-radius: var(--radius);
  background: linear-gradient(112deg, #ff91b821, transparent 50%, #788bff1c), var(--surface);
  backdrop-filter: blur(20px) saturate(135%);
  box-shadow: 0 10px 34px #221d532b, inset 0 1px 0 #ffffff3d;
  line-height: 1.4;
  pointer-events: auto;
}
.collapsed { width: auto; padding: 5px 9px 5px 5px; border-radius: 32px; }
.now-playing, .title-row, .tools { display: flex; align-items: center; gap: 4px; }
.track { min-width: 0; flex: 1; margin-left: 8px; }
.title-row { gap: 8px; font-size: 1rem; }
.title-row strong { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.track > span, li span { font-size: 0.8rem; color: var(--text-soft); }
.tools { margin-top: 4px; color: var(--text-soft); font: 0.72rem var(--font-mono); }
.tools span { margin: 0 4px; }
.tools svg { width: 17px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
button {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--text-soft);
  transition: transform 0.18s, background-color 0.18s;
}
button:hover, button[aria-pressed='true'], .tools button[aria-expanded='true'], button[aria-current] {
  background: var(--accent-soft);
  color: var(--accent);
}
button:active { transform: scale(0.95); }
.now-playing svg { width: 21px; fill: currentColor; }
button.play {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #7474ef 12%, #ab60ce 65%, #ed80ac);
  color: white;
  box-shadow: 0 5px 14px #8850c63d;
}
.play:hover { transform: scale(1.05); }
.collapsed .play { width: 34px; height: 34px; margin-left: 3px; }
button.record {
  width: 56px;
  height: 56px;
  background: repeating-radial-gradient(circle, transparent 0 2px, #ffffff19 3px),
    conic-gradient(from 20deg, #181624, #605871 12%, #181624 24% 50%, #605871 62%, #181624 74%);
  box-shadow: 0 3px 8px #251d4340;
}
.collapsed .record { width: 44px; height: 44px; }
.record img {
  width: 66%;
  aspect-ratio: 1;
  border-radius: 50%;
  animation: spin 18s linear infinite paused;
}
ol {
  max-height: clamp(54px, 100dvh - 260px, 200px);
  overflow-y: auto;
  overscroll-behavior: contain;
  border-bottom: 1px solid var(--border);
  padding-bottom: 8px;
  margin-bottom: 10px;
}
li button {
  width: 100%;
  height: 44px;
  padding: 0 10px;
  display: flex;
  gap: 10px;
  border-radius: 12px;
  font-size: 0.88rem;
}
li img { border-radius: 8px; }
li span { margin-left: auto; }
.equalizer { display: flex; align-items: center; gap: 2px; color: var(--accent-2); }
.equalizer i {
  width: 3px;
  height: 8px;
  background: currentColor;
  border-radius: 4px;
  animation: beat 0.65s ease-in-out infinite alternate paused;
}
.equalizer i:nth-child(2) { height: 16px; animation-duration: 0.4s; }
.equalizer i:nth-child(3) { height: 11px; animation-duration: 0.5s; }
.equalizer i:nth-child(4) { height: 6px; animation-duration: 0.32s; }
.playing .record img, .playing .equalizer i { animation-play-state: running; }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes beat { to { transform: scaleY(0.3); } }
input {
  display: block;
  appearance: none;
  min-width: 0;
  flex: 1;
  height: 22px;
  cursor: pointer;
  background: linear-gradient(to right, var(--accent), var(--stage-pink)) left center / var(--progress) 4px no-repeat,
    linear-gradient(var(--border), var(--border)) center / 100% 4px no-repeat;
}
input::-webkit-slider-thumb {
  appearance: none;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--accent-2);
}
input::-moz-range-thumb { background: var(--accent-2); border: none; }
[role='alert'] { color: var(--danger); font-size: 0.76rem; text-align: center; }
@media (max-width: 365px) {
  .mini-player:not(.collapsed) { padding-inline: 8px; }
  .title-row .equalizer { display: none; }
  .now-playing, .tools { gap: 1px; }
  .track { margin-left: 5px; }
  button.record { width: 44px; height: 44px; }
  .title-row { font-size: 0.88rem; }
}
@media (prefers-reduced-motion: reduce) {
  .record img, .equalizer i { animation: none; }
  button { transition: none; }
}
</style>
