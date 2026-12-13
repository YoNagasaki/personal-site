<script setup>
import { onBeforeUnmount, ref, watch } from 'vue'
import QRCode from 'qrcode'

const input = ref('')
const size = ref(384)
const output = ref('')
const error = ref('')
const busy = ref(false)
let request = 0

watch([input, size], () => {
  request++
  output.value = ''
  error.value = ''
  busy.value = false
}, { flush: 'sync' })

async function generate() {
  if (!input.value.trim() || busy.value) return
  const current = ++request
  busy.value = true
  output.value = ''
  error.value = ''

  try {
    const url = await QRCode.toDataURL(input.value, {
      width: size.value,
      margin: 4,
      errorCorrectionLevel: 'M',
      color: { dark: '#000000', light: '#ffffff' }
    })
    if (current === request) output.value = url
  } catch {
    if (current === request) error.value = '无法生成二维码，请缩短输入内容后再试。'
  } finally {
    if (current === request) busy.value = false
  }
}

onBeforeUnmount(() => { request++ })
</script>

<template>
  <form class="tool-panel qr-panel" @submit.prevent="generate">
    <div class="qr-layout">
      <div class="qr-editor">
        <div class="field">
          <label for="qr-content">网址或文本</label>
          <textarea id="qr-content" v-model="input" class="textarea" maxlength="1000" placeholder="例如：https://example.com" />
        </div>
        <div class="field">
          <label for="qr-size">下载尺寸</label>
          <select id="qr-size" v-model.number="size" class="select">
            <option :value="256">256 × 256 px</option>
            <option :value="384">384 × 384 px</option>
            <option :value="768">768 × 768 px</option>
          </select>
        </div>
        <div class="tool-actions">
          <button class="btn btn-primary" type="submit" :disabled="!input.trim() || busy">
            {{ busy ? '正在生成…' : '生成二维码' }}
          </button>
          <a v-if="output" class="btn btn-ghost" :href="output" download="qrcode.png">下载 PNG</a>
        </div>
        <p v-if="error" class="error" role="alert">{{ error }}</p>
        <p class="hint">支持中文和链接。内容越短，二维码通常越容易扫描。</p>
      </div>
      <div class="qr-preview" aria-live="polite">
        <img v-if="output" :src="output" alt="生成的二维码" />
        <span v-else>生成后在这里预览</span>
      </div>
    </div>
  </form>
</template>

<style scoped>
.qr-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(165px, 0.66fr);
  align-items: start;
  gap: clamp(16px, 4vw, 28px);
}

.qr-editor .field + .field {
  margin-top: 14px;
}

.qr-preview {
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  width: min(100%, 280px);
  justify-self: center;
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  background: var(--surface-2);
  color: var(--text-mute);
  font-size: 0.86rem;
}

.qr-preview img {
  display: block;
  width: 100%;
  image-rendering: pixelated;
}

.error {
  margin-top: 12px;
  color: var(--danger);
}

.btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
  transform: none;
}

@media (max-width: 560px) {
  .qr-layout {
    grid-template-columns: 1fr;
  }
}
</style>
