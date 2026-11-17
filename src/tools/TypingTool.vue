<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'

const PASSAGES = [
  '计算机科学是一门关于计算与信息的学科。它研究算法如何一步步解决问题，也研究数据如何被存储、传输和理解。写代码只是其中很小的一部分，更重要的是先把问题说清楚。',
  '第一次运行自己的程序时，屏幕上只输出了一行 hello world，但那种感觉很奇妙：原来我可以让机器按照我的想法做事。后来才知道，真正难的是让它在别人的电脑上也正常工作。',
  '学习新技术最有效的方式，大概是做一个自己真的想用的东西。哪怕只是一个待办清单、一个番茄钟，从想法到能访问的网址，中间要踩的坑远比教程里多。'
]

const DURATION = 60
const target = ref(pickPassage())
const typed = ref('')
const startedAt = ref(null)
const elapsed = ref(0)
const left = ref(DURATION)
const finished = ref(false)
const inputRef = ref(null)

let timer = null
let finishAt = 0

function pickPassage() {
  return PASSAGES[Math.floor(Math.random() * PASSAGES.length)]
}

const targetChars = computed(() => Array.from(target.value))
const typedChars = computed(() => Array.from(typed.value))

const cells = computed(() =>
  targetChars.value.map((char, index) => {
    let state = ''
    if (index < typedChars.value.length) {
      state = typedChars.value[index] === char ? 'ok' : 'bad'
    } else if (index === typedChars.value.length) {
      state = 'current'
    }
    return { char, state }
  })
)

const correct = computed(() =>
  targetChars.value.reduce(
    (sum, char, index) => sum + (typedChars.value[index] === char ? 1 : 0),
    0
  )
)

const accuracy = computed(() =>
  typedChars.value.length ? Math.round((correct.value / typedChars.value.length) * 100) : 100
)

const cpm = computed(() =>
  elapsed.value > 0 ? Math.round(correct.value / (elapsed.value / 60)) : 0
)

const elapsedText = computed(() => Math.round(elapsed.value))

function updateElapsed() {
  if (startedAt.value) {
    elapsed.value = Math.min(DURATION, (Date.now() - startedAt.value) / 1000)
  }
}

function tick() {
  left.value = Math.max(0, Math.ceil((finishAt - Date.now()) / 1000))
  updateElapsed()
  if (left.value <= 0) finish()
}

function onInput(event) {
  if (finished.value) return
  typed.value = event.target.value
  if (!startedAt.value && typed.value.length) {
    startedAt.value = Date.now()
    finishAt = startedAt.value + DURATION * 1000
    timer = setInterval(tick, 200)
  }
  updateElapsed()
  if (typedChars.value.length >= targetChars.value.length) finish()
}

function finish() {
  clearInterval(timer)
  timer = null
  updateElapsed()
  finished.value = true
}

function restart() {
  clearInterval(timer)
  timer = null
  target.value = pickPassage()
  typed.value = ''
  startedAt.value = null
  elapsed.value = 0
  left.value = DURATION
  finished.value = false
  nextTick(() => inputRef.value?.focus())
}

onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="tool-panel typing">
    <div class="stats-row">
      <div>
        <span>剩余时间</span>
        <strong class="mono">{{ finished ? 0 : left }}s</strong>
      </div>
      <div>
        <span>速度</span>
        <strong class="mono">{{ cpm }} <small>字/分</small></strong>
      </div>
      <div>
        <span>正确率</span>
        <strong class="mono">{{ accuracy }}%</strong>
      </div>
    </div>

    <p class="passage" aria-label="跟打文本">
      <span v-for="(cell, index) in cells" :key="index" :class="cell.state">{{ cell.char }}</span>
    </p>

    <textarea
      ref="inputRef"
      class="textarea typing-input"
      :value="typed"
      :disabled="finished"
      placeholder="点击这里开始输入，计时会自动开始…"
      aria-label="打字输入区"
      @input="onInput"
      @paste.prevent
    ></textarea>

    <div v-if="finished" class="result-card">
      <div>
        <strong class="mono">{{ cpm }}</strong>
        <span>字 / 分钟</span>
      </div>
      <p>
        正确率 {{ accuracy }}% · 打对 {{ correct }} 字 · 用时 {{ elapsedText }} 秒
      </p>
      <button class="btn btn-primary" type="button" @click="restart">再来一次</button>
    </div>

    <p v-else class="hint">
      60 秒倒计时，输入第一个字时开始计时。粘贴被禁用，尽量一次打对。
    </p>
  </div>
</template>

<style scoped>
.stats-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 18px;
}

.stats-row > div {
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface-2);
}

.stats-row span {
  display: block;
  color: var(--text-mute);
  font-size: 0.76rem;
}

.stats-row strong {
  font-size: clamp(1.2rem, 3vw, 1.5rem);
  letter-spacing: -0.02em;
}

.stats-row small {
  color: var(--text-mute);
  font-size: 0.7rem;
  font-weight: 500;
}

.passage {
  padding: 16px 18px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface-2);
  color: var(--text-mute);
  font-size: 1rem;
  line-height: 2;
  letter-spacing: 0.02em;
}

.passage .ok {
  color: var(--ok);
}

.passage .bad {
  color: var(--danger);
  text-decoration: underline;
  text-decoration-style: wavy;
  text-underline-offset: 4px;
}

.passage .current {
  border-radius: 4px;
  background: var(--accent-soft);
  color: var(--accent);
  box-shadow: inset 0 -2px 0 var(--accent);
}

.typing-input {
  margin-top: 14px;
  min-height: 110px;
}

.typing-input:disabled {
  opacity: 0.6;
}

.result-card {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 16px;
  padding: 18px 20px;
  border: 1px solid color-mix(in srgb, var(--accent) 32%, var(--border));
  border-radius: var(--radius);
  background: var(--accent-soft);
}

.result-card strong {
  font-size: 2rem;
  color: var(--accent);
}

.result-card div span {
  margin-left: 6px;
  color: var(--text-soft);
  font-size: 0.82rem;
}

.result-card p {
  color: var(--text-soft);
  font-size: 0.84rem;
}
</style>
