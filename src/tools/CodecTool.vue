<script setup>
import { ref } from 'vue'

const MODES = [
  { id: 'base64', label: 'Base64' },
  { id: 'url', label: 'URL 编码' }
]

const mode = ref('base64')
const input = ref('')
const output = ref('')
const error = ref('')
const copied = ref(false)
let copyTimer = null

function encodeBase64(text) {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary)
}

function decodeBase64(text) {
  const binary = atob(text.replace(/\s+/g, ''))
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

function run(action) {
  error.value = ''
  output.value = ''
  try {
    if (mode.value === 'base64') {
      output.value = action === 'encode' ? encodeBase64(input.value) : decodeBase64(input.value)
    } else {
      output.value =
        action === 'encode' ? encodeURIComponent(input.value) : decodeURIComponent(input.value)
    }
  } catch (errorObject) {
    error.value =
      action === 'decode' ? '解码失败：内容不是合法的编码，或者已经被截断。' : '转换失败，请检查输入。'
  }
}

function swap() {
  const previousInput = input.value
  input.value = output.value
  output.value = previousInput
  error.value = ''
}

async function copy() {
  if (!output.value) return
  try {
    await navigator.clipboard.writeText(output.value)
  } catch (errorObject) {
    const helper = document.createElement('textarea')
    helper.value = output.value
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

function clearAll() {
  input.value = ''
  output.value = ''
  error.value = ''
}
</script>

<template>
  <div class="tool-panel codec">
    <div class="seg mode-tabs">
      <button
        v-for="item in MODES"
        :key="item.id"
        type="button"
        :class="{ 'is-active': mode === item.id }"
        @click="mode = item.id"
      >
        {{ item.label }}
      </button>
    </div>

    <div class="editor">
      <div class="field">
        <label for="codec-input">原始文本</label>
        <textarea
          id="codec-input"
          v-model="input"
          class="textarea"
          placeholder="在这里输入或粘贴文本，例如：你好，世界"
        ></textarea>
      </div>

      <div class="actions">
        <button class="btn btn-primary" type="button" @click="run('encode')">编码 ↓</button>
        <button class="btn btn-ghost" type="button" @click="run('decode')">解码 ↑</button>
        <button class="btn btn-ghost" type="button" @click="swap">交换</button>
        <button class="btn btn-ghost" type="button" @click="clearAll">清空</button>
      </div>

      <div class="field">
        <label for="codec-output">结果</label>
        <textarea
          id="codec-output"
          class="textarea"
          :value="output"
          readonly
          placeholder="结果会显示在这里"
        ></textarea>
      </div>
    </div>

    <p v-if="error" class="error">{{ error }}</p>
    <div class="tool-actions">
      <button class="btn btn-ghost btn-sm" type="button" :disabled="!output" @click="copy">
        {{ copied ? '已复制' : '复制结果' }}
      </button>
      <span class="hint inline">输入 {{ input.length }} 字符 / 输出 {{ output.length }} 字符</span>
    </div>

    <p class="hint">
      Base64 使用 UTF-8 编码，所以中文和 emoji 都能正常往返；URL 编码适合处理查询参数。
    </p>
  </div>
</template>

<style scoped>
.mode-tabs {
  margin-bottom: 18px;
}

.editor {
  display: grid;
  gap: 14px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.error {
  margin-top: 12px;
  color: var(--danger);
  font-size: 0.84rem;
}

.hint.inline {
  margin-top: 0;
}

.tool-actions {
  align-items: center;
}

.tool-actions .btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}
</style>
