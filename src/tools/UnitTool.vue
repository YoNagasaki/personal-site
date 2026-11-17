<script setup>
import { computed, ref, watch } from 'vue'

const CATEGORIES = {
  length: {
    label: '长度',
    units: { 毫米: 0.001, 厘米: 0.01, 米: 1, 千米: 1000, 英寸: 0.0254, 英尺: 0.3048, 英里: 1609.344 }
  },
  mass: {
    label: '质量',
    units: { 克: 0.001, 千克: 1, 吨: 1000, 斤: 0.5, 磅: 0.45359237, 盎司: 0.028349523125 }
  },
  data: {
    label: '存储',
    units: { B: 1 / 1048576, KB: 1 / 1024, MB: 1, GB: 1024, TB: 1048576 }
  },
  temperature: {
    label: '温度',
    units: { 摄氏度: 1, 华氏度: 1, 开尔文: 1 }
  }
}

const category = ref('length')
const amount = ref(1)
const from = ref('米')
const to = ref('千米')

const unitNames = computed(() => Object.keys(CATEGORIES[category.value].units))

watch(category, () => {
  from.value = unitNames.value[0]
  to.value = unitNames.value[1]
})

function toCelsius(value, unit) {
  if (unit === '摄氏度') return value
  if (unit === '华氏度') return ((value - 32) * 5) / 9
  return value - 273.15
}

function fromCelsius(value, unit) {
  if (unit === '摄氏度') return value
  if (unit === '华氏度') return (value * 9) / 5 + 32
  return value + 273.15
}

const result = computed(() => {
  const value = Number(amount.value)
  if (!Number.isFinite(value)) return Number.NaN
  if (category.value === 'temperature') {
    return fromCelsius(toCelsius(value, from.value), to.value)
  }
  const units = CATEGORIES[category.value].units
  return (value * units[from.value]) / units[to.value]
})

const resultText = computed(() => {
  if (!Number.isFinite(result.value)) return '—'
  const absolute = Math.abs(result.value)
  if (absolute !== 0 && (absolute >= 1e9 || absolute < 1e-6)) {
    return result.value.toExponential(4)
  }
  return Number(result.value.toPrecision(8)).toLocaleString('zh-CN', {
    maximumFractionDigits: 6
  })
})

function swap() {
  const previous = from.value
  from.value = to.value
  to.value = previous
}
</script>

<template>
  <div class="tool-panel unit">
    <div class="seg category-tabs">
      <button
        v-for="(config, key) in CATEGORIES"
        :key="key"
        type="button"
        :class="{ 'is-active': category === key }"
        @click="category = key"
      >
        {{ config.label }}
      </button>
    </div>

    <div class="converter">
      <div class="field">
        <label for="unit-amount">数值</label>
        <input id="unit-amount" v-model="amount" class="input amount" type="number" step="any" />
      </div>

      <div class="field">
        <label for="unit-from">从</label>
        <select id="unit-from" v-model="from" class="select">
          <option v-for="unit in unitNames" :key="unit" :value="unit">{{ unit }}</option>
        </select>
      </div>

      <button class="swap-btn" type="button" aria-label="交换单位" @click="swap">⇄</button>

      <div class="field">
        <label for="unit-to">到</label>
        <select id="unit-to" v-model="to" class="select">
          <option v-for="unit in unitNames" :key="unit" :value="unit">{{ unit }}</option>
        </select>
      </div>
    </div>

    <div class="result">
      <span class="result-label">{{ amount || 0 }} {{ from }} =</span>
      <strong class="result-big">{{ resultText }}</strong>
      <span class="result-unit">{{ to }}</span>
    </div>

    <p class="hint">
      存储单位按 1024 进制换算（1 GB = 1024 MB）。温度换算会自动处理摄氏度、华氏度和开尔文之间的偏移量。
    </p>
  </div>
</template>

<style scoped>
.category-tabs {
  margin-bottom: 20px;
}

.converter {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto minmax(0, 1fr);
  gap: 12px;
  align-items: end;
}

.amount {
  font-family: var(--font-mono);
  font-size: 1.05rem;
}

.swap-btn {
  width: 42px;
  height: 42px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface-2);
  color: var(--text-soft);
  font-size: 1.15rem;
  line-height: 1;
}

.swap-btn:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.result {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
  margin-top: 22px;
  padding: 18px 20px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface-2);
}

.result-label {
  color: var(--text-mute);
  font-size: 0.86rem;
}

.result-big {
  font-family: var(--font-mono);
  font-size: clamp(1.5rem, 4vw, 2.2rem);
  letter-spacing: -0.02em;
  word-break: break-all;
}

.result-unit {
  color: var(--accent);
  font-weight: 700;
}

@media (max-width: 640px) {
  .converter {
    grid-template-columns: 1fr 1fr;
  }

  .swap-btn {
    grid-column: span 2;
    width: 100%;
  }
}
</style>
