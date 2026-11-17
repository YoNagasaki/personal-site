<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'

const SETS = {
  upper: 'ABCDEFGHJKLMNPQRSTUVWXYZ',
  lower: 'abcdefghijkmnopqrstuvwxyz',
  digits: '23456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?'
}
const LABELS = {
  upper: '大写字母',
  lower: '小写字母',
  digits: '数字',
  symbols: '符号'
}

const length = ref(16)
const options = reactive({ upper: true, lower: true, digits: true, symbols: true })
const password = ref('')
const copied = ref(false)
let copyTimer = null

function randomInt(max) {
  const array = new Uint32Array(1)
  const limit = Math.floor(0xffffffff / max) * max
  let value = 0
  do {
    crypto.getRandomValues(array)
    value = array[0]
  } while (value >= limit)
  return value % max
}

function generate() {
  const selected = Object.keys(SETS).filter((key) => options[key])
  if (!selected.length) {
    password.value = ''
    return
  }
  const pool = selected.map((key) => SETS[key]).join('')
  const chars = selected.map((key) => SETS[key][randomInt(SETS[key].length)])
  while (chars.length < length.value) {
    chars.push(pool[randomInt(pool.length)])
  }
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1)
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }
  password.value = chars.join('')
}

const entropy = computed(() => {
  const selected = Object.keys(SETS).filter((key) => options[key])
  const poolSize = selected.reduce((sum, key) => sum + SETS[key].length, 0)
  return poolSize ? Math.round(Math.log2(poolSize) * length.value) : 0
})

const strength = computed(() => {
  if (!password.value) return { label: '未生成', level: 0 }
  const value = entropy.value
  if (value < 50) return { label: '弱', level: 1 }
  if (value < 75) return { label: '中', level: 2 }
  if (value < 100) return { label: '强', level: 3 }
  return { label: '很强', level: 4 }
})

async function copy() {
  if (!password.value) return
  try {
    await navigator.clipboard.writeText(password.value)
  } catch (error) {
    const helper = document.createElement('textarea')
    helper.value = password.value
    document.body.appendChild(helper)
    helper.select()
    document.execCommand('copy')
    helper.remove()
  }
  copied.value = true
  clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => {
    copied.value = false
  }, 1600)
}

onMounted(generate)

watch(
  [length, () => [options.upper, options.lower, options.digits, options.symbols].join()],
  generate
)
</script>

<template>
  <div class="tool-panel password">
    <div class="output">
      <code class="password-text">{{ password || '请至少选择一种字符类型' }}</code>
      <div class="output-actions">
        <button class="btn btn-primary btn-sm" type="button" @click="copy">
          {{ copied ? '已复制' : '复制' }}
        </button>
        <button class="btn btn-ghost btn-sm" type="button" @click="generate">重新生成</button>
      </div>
    </div>

    <div class="strength">
      <div class="bars" aria-hidden="true">
        <span v-for="index in 4" :key="index" :class="{ 'is-on': index <= strength.level }"></span>
      </div>
      <span>{{ strength.label }} · 约 {{ entropy }} bit 熵</span>
    </div>

    <div class="field length-field">
      <label for="password-length">长度：<strong>{{ length }}</strong> 位</label>
      <input id="password-length" v-model.number="length" type="range" min="8" max="40" step="1" />
    </div>

    <div class="options">
      <label v-for="key in Object.keys(SETS)" :key="key" class="check">
        <input v-model="options[key]" type="checkbox" />
        {{ LABELS[key] }}
      </label>
    </div>

    <p class="hint">
      已排除容易混淆的字符（0/O、1/l/I）。生成过程完全在本地，密码不会离开这台设备。
    </p>
  </div>
</template>

<style scoped>
.output {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 16px 18px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface-2);
}

.password-text {
  flex: 1;
  min-width: 220px;
  font-family: var(--font-mono);
  font-size: clamp(1rem, 2.4vw, 1.3rem);
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1.5;
  word-break: break-all;
}

.output-actions {
  display: flex;
  gap: 8px;
}

.strength {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin: 16px 0 4px;
  color: var(--text-mute);
  font-size: 0.8rem;
}

.bars {
  display: flex;
  gap: 4px;
}

.bars span {
  width: 34px;
  height: 5px;
  border-radius: 999px;
  background: var(--surface-2);
}

.bars span.is-on {
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
}

.length-field {
  margin-top: 18px;
}

.length-field strong {
  color: var(--accent);
}

.options {
  display: flex;
  flex-wrap: wrap;
  gap: 14px 22px;
  margin-top: 18px;
}
</style>
