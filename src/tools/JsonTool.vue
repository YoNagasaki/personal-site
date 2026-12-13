<script setup>
import { ref } from 'vue'
const source=ref(''), output=ref(''), error=ref(''), message=ref('')
function format(indent) {
  error.value=output.value=message.value=''
  try {
    if (source.value.length>2000000) throw new Error('请输入不超过 200 万字符的 JSON。')
    JSON.parse(source.value)
    // 仅重排字符串外的空白，不改变长整数、指数或转义字符。
    let depth=0, previous='', result=''
    const newline=()=>indent?'\n'+' '.repeat(depth*indent):''
    for (const [token] of source.value.matchAll(/"(?:\\.|[^"\\])*"|[^\s"{}\[\],:]+|[{}\[\],:]/g)) {
      if (token==='}' || token===']') {
        depth--
        if (previous!=='{' && previous!=='[') result+=newline()
      } else if (previous==='{' || previous==='[' || previous===',') result+=newline()
      result+=token===':' && indent?': ':token
      if (token==='{' || token==='[') depth++
      if (depth>256 || result.length>5000000) throw new Error('嵌套过深或输出过长，请缩小数据量。')
      previous=token
    }
    output.value=result
  } catch(e) { error.value=e.message }
}
async function copy() {
  try { await navigator.clipboard.writeText(output.value); message.value='已复制' }
  catch { message.value='请选中结果手动复制。' }
}
</script>
<template>
  <section class="tool-panel">
    <textarea v-model="source" class="textarea" rows="8" aria-label="JSON 输入" placeholder="粘贴 JSON…" @input="output=error=message=''" />
    <div class="tool-actions">
      <button class="btn btn-primary" @click="format(2)">格式化</button><button class="btn btn-ghost" @click="format(0)">压缩</button>
      <button v-if="output" class="btn btn-ghost" @click="copy">复制结果</button>
    </div>
    <p role="status">{{ message }}</p><p role="alert" v-if="error">{{ error }}</p>
    <textarea v-if="output" readonly class="textarea" rows="10" aria-label="JSON 输出" :value="output" />
  </section>
</template>
<style scoped>textarea { font-family:var(--font-mono); margin-top:12px; }</style>
