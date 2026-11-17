<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'

const WORK = 25 * 60
const BREAK = 5 * 60
const RADIUS = 108
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const mode = ref('work')
const remaining = ref(WORK)
const running = ref(false)
const rounds = ref(loadRounds())

let timer = null
let endAt = 0

function loadRounds() {
  try {
    return Number(localStorage.getItem('pomodoro-rounds')) || 0
  } catch (error) {
    return 0
  }
}

function saveRounds() {
  try {
    localStorage.setItem('pomodoro-rounds', String(rounds.value))
  } catch (error) {
    // 忽略隐私模式下的写入失败
  }
}

const duration = computed(() => (mode.value === 'work' ? WORK : BREAK))

const timeText = computed(() => {
  const minutes = Math.floor(remaining.value / 60)
  const seconds = remaining.value % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
})

const progress = computed(() => 1 - remaining.value / duration.value)
const dashArray = computed(() => `${CIRCUMFERENCE * progress.value} ${CIRCUMFERENCE}`)

function tick() {
  remaining.value = Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
  if (remaining.value <= 0) finish()
}

function start() {
  if (running.value) return
  running.value = true
  endAt = Date.now() + remaining.value * 1000
  timer = setInterval(tick, 200)
}

function pause() {
  running.value = false
  clearInterval(timer)
  timer = null
}

function reset() {
  pause()
  remaining.value = duration.value
}

function finish() {
  pause()
  playBeep()
  if (mode.value === 'work') {
    rounds.value += 1
    saveRounds()
  }
  mode.value = mode.value === 'work' ? 'break' : 'work'
  remaining.value = duration.value
}

function setMode(next) {
  if (next === mode.value) return
  pause()
  mode.value = next
  remaining.value = duration.value
}

function playBeep() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return
    const context = new AudioContextClass()
    const now = context.currentTime
    ;[0, 0.2, 0.4].forEach((offset) => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.value = 880
      gain.gain.setValueAtTime(0.0001, now + offset)
      gain.gain.exponentialRampToValueAtTime(0.18, now + offset + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.16)
      oscillator.connect(gain).connect(context.destination)
      oscillator.start(now + offset)
      oscillator.stop(now + offset + 0.18)
    })
    window.setTimeout(() => context.close(), 1200)
  } catch (error) {
    // 浏览器不允许自动播放声音时静默失败
  }
}

onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="tool-panel pomodoro">
    <div class="seg mode-tabs">
      <button type="button" :class="{ 'is-active': mode === 'work' }" @click="setMode('work')">
        专注 25 分钟
      </button>
      <button type="button" :class="{ 'is-active': mode === 'break' }" @click="setMode('break')">
        休息 5 分钟
      </button>
    </div>

    <div class="ring">
      <svg viewBox="0 0 260 260" aria-hidden="true">
        <circle class="ring-track" cx="130" cy="130" :r="RADIUS" />
        <circle class="ring-bar" cx="130" cy="130" :r="RADIUS" :stroke-dasharray="dashArray" />
      </svg>
      <div class="ring-label">
        <strong class="mono">{{ timeText }}</strong>
        <span>{{ mode === 'work' ? '保持专注' : '起来走走' }}</span>
      </div>
    </div>

    <div class="tool-actions center">
      <button class="btn btn-primary" type="button" @click="running ? pause() : start()">
        {{ running ? '暂停' : remaining === duration ? '开始专注' : '继续' }}
      </button>
      <button class="btn btn-ghost" type="button" @click="reset">重置</button>
    </div>

    <p class="rounds">今天已经完成 <strong>{{ rounds }}</strong> 个番茄钟</p>
    <p class="hint center">完成数保存在本机浏览器里。一个番茄钟结束后会自动切到休息，并响一声提示。</p>
  </div>
</template>

<style scoped>
.pomodoro {
  text-align: center;
}

.mode-tabs {
  margin-inline: auto;
}

.ring {
  position: relative;
  width: min(260px, 72vw);
  margin: 26px auto;
}

.ring svg {
  width: 100%;
  height: auto;
  transform: rotate(-90deg);
}

.ring-track,
.ring-bar {
  fill: none;
  stroke-width: 12;
  stroke-linecap: round;
}

.ring-track {
  stroke: var(--surface-2);
}

.ring-bar {
  stroke: var(--accent);
  transition: stroke-dasharray 0.2s linear;
}

.ring-label {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  gap: 4px;
}

.ring-label strong {
  font-size: clamp(2.3rem, 8vw, 3.1rem);
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}

.ring-label span {
  color: var(--text-mute);
  font-size: 0.82rem;
}

.center {
  justify-content: center;
}

.rounds {
  margin-top: 20px;
  color: var(--text-soft);
  font-size: 0.9rem;
}

.rounds strong {
  color: var(--accent);
  font-size: 1.1rem;
}

.hint.center {
  text-align: center;
}
</style>
