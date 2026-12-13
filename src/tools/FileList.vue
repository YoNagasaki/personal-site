<script setup>
import { ref } from 'vue'
defineProps({ multiple:Boolean, accept:String, busy:Boolean })
const files = defineModel({required:true})
const error = ref('')
function select(event) {
  const list = Array.from(event.target.files)
  event.target.value=''
  if (!list.length) return
  error.value=''
  if (list.length>30 || list.reduce((n,f)=>n+f.size,0)>80*1024**2) {
    error.value='最多 30 个文件，合计不超过 80 MB。'
    return
  }
  files.value=list
}
function move(i,step) {
  const next = files.value.slice()
  next.splice(i+step,0,...next.splice(i,1))
  files.value=next
}
</script>
<template>
  <label class="field">{{ multiple?'选择一个或多个文件（重新选择会替换列表）':'选择文件' }}
    <input type="file" :multiple="multiple" class="input" :accept="accept" :disabled="busy" @change="select" />
  </label>
  <p v-if="error" role="alert">{{ error }}</p>
  <ol><li v-for="(file,i) in files" :key="i"><span>{{ i+1 }}. {{ file.name }}</span>
    <template v-if="multiple">
      <button aria-label="上移" :disabled="busy || !i" @click="move(i,-1)">↑</button>
      <button aria-label="下移" :disabled="busy || i===files.length-1" @click="move(i,1)">↓</button>
    </template>
    <button aria-label="移除" :disabled="busy" @click="files=files.filter((_,n)=>i!==n)">×</button>
  </li></ol>
</template>
<style scoped>
li { display:flex; align-items:center; gap:6px; margin:8px 0; font-size:.88rem; }
span { flex:1; overflow-wrap:anywhere; }
button { width:34px; height:34px; background:var(--surface-2); border:1px solid var(--border); border-radius:10px; }
</style>
