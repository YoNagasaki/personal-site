<script setup>
import { track } from '../composables/counters'
import { computed, watch, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { getTool } from '../tools/registry'
import profile from '../data/profile.json'

const route = useRoute()
const tool = computed(() => getTool(route.params.id))

let counted = false
watch(tool, () => { counted = false })
function countUse(event) {
  if (counted || !tool.value || !event.target.closest('button, input, textarea, select, canvas, [download]')) return
  counted = true
  track('tool:' + tool.value.id)
}

watchEffect(() => {
  if (tool.value) {
    document.title = `${tool.value.name} · 工具箱 · ${profile.name}`
  }
})
</script>

<template>
  <div class="wrap">
    <div class="tool-page">
      <RouterLink class="back-link" to="/tools">← 返回工具箱</RouterLink>

      <template v-if="tool">
        <header class="tool-head">
          <span class="tool-icon" :style="{ background: tool.accent }" aria-hidden="true">{{ tool.icon }}</span>
          <div>
            <h1>{{ tool.name }}</h1>
            <p>{{ tool.desc }}</p>
          </div>
        </header>

        <div @click.capture="countUse" @input.capture="countUse" @change.capture="countUse" @drop.capture="countUse">
          <component :is="tool.component" :key="tool.id" />
        </div>

        <p class="hint">
          使用统计只记录工具编号和随机访客标识，不包含文件和输入内容。
        </p>
      </template>

      <div v-else class="empty-state">
        <strong>没有找到这个工具</strong>
        <p>链接可能输错了，回工具箱看看有哪些。</p>
        <RouterLink class="btn btn-ghost btn-sm" to="/tools">返回工具箱</RouterLink>
      </div>
    </div>
  </div>
</template>
