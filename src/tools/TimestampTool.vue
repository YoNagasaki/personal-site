<script setup>
import { ref } from 'vue'
const stamp=ref(''), local=ref(''), unit=ref(1000), error=ref('')
const zone=Intl.DateTimeFormat().resolvedOptions().timeZone
function fromStamp() {
  const date=new Date(Number(stamp.value)*unit.value)
  if (!/^-?\d+$/.test(stamp.value.trim()) || !(date.getFullYear()>=1 && date.getFullYear()<=9999)) {
    error.value='请输入有效的整数时间戳，年份范围 1–9999。'; local.value=''; return
  }
  local.value=new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,23)
  error.value=''
}
function fromLocal() {
  const ms=Date.parse(local.value)
  if (!Number.isFinite(ms)) { error.value='请选择有效的时间。'; return }
  stamp.value=String(Math.floor(ms/unit.value))
  fromStamp()
}
function now() { stamp.value=String(Math.floor(Date.now()/unit.value)); fromStamp() }
now()
</script>
<template>
  <section class="tool-panel">
    <label class="field">Unix 时间戳<input class="input" v-model="stamp" @keydown.enter="fromStamp" /></label>
    <div class="tool-actions"><select class="select" v-model="unit" aria-label="单位" @change="fromLocal"><option :value="1000">秒</option><option :value="1">毫秒</option></select>
      <button class="btn btn-primary" @click="fromStamp">转为日期 ↓</button><button class="btn btn-ghost" @click="now">当前时间</button></div>
    <label class="field">本地时间 · {{ zone }}<input type="datetime-local" class="input" step="0.001" v-model="local" /></label>
    <button class="btn btn-primary" @click="fromLocal">转为时间戳 ↑</button>
    <p v-if="error" role="alert">{{ error }}</p>
  </section>
</template>
<style scoped>.field { margin-block:16px; } .select { width:auto; }</style>
